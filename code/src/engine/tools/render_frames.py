#!/usr/bin/env python3
"""Resumable, bounded Remotion image-sequence renderer.

Usage: python3 render_frames.py <bundle> <frames_dir> <first_frame> <last_frame> [chunk_size]

- Renders only missing frames and preserves completed frames.
- Default chunk size is 60 frames; lower to 20–30 if the host call limit is tight.
- One Remotion process at a time. Use concurrency=1 by default for stable WebGL.
- At most 3 attempts per failed chunk (initial attempt + 2 retries), then exits nonzero.
- Set RENDER_CONCURRENCY only after benchmarking a multi-core environment.
"""
import sys, os, re, subprocess, time, shutil

if len(sys.argv) < 5:
    raise SystemExit("usage: render_frames.py <bundle> <frames_dir> <first_frame> <last_frame> [chunk_size]")

bundle, out_dir = sys.argv[1], sys.argv[2]
first, last = int(sys.argv[3]), int(sys.argv[4])
chunk_size = int(sys.argv[5]) if len(sys.argv) > 5 else int(os.environ.get("RENDER_CHUNK_SIZE", "60"))
chunk_size = max(1, min(chunk_size, 120))
max_attempts = 3
concurrency = max(1, int(os.environ.get("RENDER_CONCURRENCY", "1")))
if first < 0 or last < first:
    raise SystemExit("invalid frame range")

os.makedirs(out_dir, exist_ok=True)

def completed_frames():
    found = set()
    for name in os.listdir(out_dir):
        match = re.fullmatch(r"element-0*(\d+)\.jpeg", name)
        if match:
            path = os.path.join(out_dir, name)
            try:
                if os.path.getsize(path) > 1000:
                    found.add(int(match.group(1)))
            except OSError:
                pass
    return found

browser = os.environ.get("BROWSER_EXECUTABLE")
if not browser:
    for candidate in ("/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"):
        if os.path.isfile(candidate) and os.access(candidate, os.X_OK):
            browser = candidate
            break

started = time.monotonic()
all_frames = last - first + 1
attempted_frames = 0

while True:
    have = completed_frames()
    missing = [frame for frame in range(first, last + 1) if frame not in have]
    if not missing:
        elapsed = time.monotonic() - started
        print(f"COMPLETE frames={all_frames} elapsed={elapsed:.1f}s output={out_dir}", flush=True)
        break

    start = missing[0]
    end = start
    while end + 1 <= last and end + 1 - start < chunk_size and (end + 1) not in have:
        end += 1

    command = [
        "npx", "remotion", "render", bundle, "Video", out_dir,
        "--sequence", "--image-format=jpeg", "--jpeg-quality=92",
        f"--concurrency={concurrency}", "--gl=swangle",
        f"--frames={start}-{end}", "--timeout=600000", "--log=error"
    ]
    if browser:
        command.append(f"--browser-executable={browser}")

    success = False
    for attempt in range(1, max_attempts + 1):
        attempt_started = time.monotonic()
        print(f"START frames={start}-{end} attempt={attempt}/{max_attempts} concurrency={concurrency}", flush=True)
        try:
            result = subprocess.run(command, capture_output=True, text=True, timeout=620)
            duration = time.monotonic() - attempt_started
            tail = (result.stderr or result.stdout or "").strip()[-1200:]
            print(f"END frames={start}-{end} rc={result.returncode} elapsed={duration:.1f}s", flush=True)
            if result.returncode == 0:
                success = True
                break
            print(tail or "Renderer returned a non-zero exit code.", flush=True)
        except subprocess.TimeoutExpired as exc:
            print(f"TIMEOUT frames={start}-{end}; completed files are preserved.", flush=True)
            detail = exc.stderr or exc.stdout
            if detail:
                print(str(detail)[-1200:], flush=True)
        except Exception as exc:
            print(f"ERROR frames={start}-{end}: {type(exc).__name__}: {exc}", flush=True)
        if attempt < max_attempts:
            time.sleep(2 * attempt)

    if not success:
        have_now = completed_frames()
        missing_now = [f for f in range(start, end + 1) if f not in have_now]
        print(f"STOPPED: chunk {start}-{end} failed after {max_attempts} attempts. Missing in this chunk: {missing_now[:30]}; total completed in requested range: {sum(1 for f in have_now if first <= f <= last)}/{all_frames}. Progress is preserved; fix the cause and rerun the same command.", flush=True)
        raise SystemExit(2)

    attempted_frames += (end - start + 1)
    have_now = completed_frames()
    completed = sum(1 for f in have_now if first <= f <= last)
    elapsed = max(0.001, time.monotonic() - started)
    rate = completed / elapsed
    remaining = max(0, all_frames - completed)
    eta = remaining / rate if rate else 0
    print(f"PROGRESS {completed}/{all_frames} ({completed/all_frames:.1%}); measured ETA {eta/60:.1f} min", flush=True)
