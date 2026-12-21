#!/usr/bin/env python3
"""Conservatively shorten long silent gaps in a supplied voiceover.

Only silence runs >= --min-silence are shortened. A small --keep amount is
retained at each detected pause. Run this BEFORE loudness prep and word timing.
The cleaned file becomes the master audio for transcription, captions and video.
"""
import argparse, os, re, subprocess, sys


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('source')
    ap.add_argument('destination')
    ap.add_argument('--threshold', default='-38dB', help='silence threshold; default -38dB')
    ap.add_argument('--min-silence', type=float, default=0.45, help='only shorten pauses at least this long; default 0.45s')
    ap.add_argument('--keep', type=float, default=0.12, help='silence retained around each shortened gap; default 0.12s')
    ap.add_argument('--disable', action='store_true', help='copy source unchanged')
    args = ap.parse_args()
    if not os.path.isfile(args.source):
        raise SystemExit(f'Missing input audio: {args.source}')
    os.makedirs(os.path.dirname(os.path.abspath(args.destination)), exist_ok=True)
    if args.disable:
        subprocess.check_call(['ffmpeg','-v','error','-y','-i',args.source,'-c:a','pcm_s16le',args.destination])
        print('Pause cleanup disabled; source copied without intentional silence removal.')
        return
    if args.min_silence <= args.keep or args.keep < 0:
        raise SystemExit('--min-silence must be greater than --keep, and --keep cannot be negative')
    filt = (f"silenceremove=start_periods=0:stop_periods=-1:"
            f"stop_duration={args.min_silence}:stop_threshold={args.threshold}:"
            f"stop_silence={args.keep}:detection=rms")
    subprocess.check_call(['ffmpeg','-v','error','-y','-i',args.source,'-af',filt,'-ar','48000','-c:a','pcm_s16le',args.destination])
    def duration(p):
        return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],text=True).strip())
    before, after = duration(args.source), duration(args.destination)
    if after > before + 0.05:
        raise SystemExit('Unexpected output duration increase; reject cleaned audio')
    print(f'Conservative pause cleanup: {before:.3f}s -> {after:.3f}s (removed {before-after:.3f}s).')
    print('Listen to the cleaned audio before building the timeline; if speech or natural breaths were clipped, disable cleanup or lower the threshold.')

if __name__ == '__main__':
    main()
