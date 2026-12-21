# Build a long-form YouTube 16:9 animated story project

Read `SKILL.md` and the relevant references before acting. This project follows a staged user workflow:

1. First generate **exactly five** original story ideas. At least one must be a dangerous, suspenseful horror story. Present five separate idea boxes and wait for the user to select one.
2. After selection, write a title, a complete narration script of at least **12,000 characters** (target 13,000–14,000; count and verify the script only), a YouTube description, hashtags and a separate thumbnail prompt. The opening paragraph must be a powerful shocking hook. Thumbnail text: exactly one short word plus exactly one special symbol, no other writing.
3. Wait for the user to record and provide the voiceover. Check it against the selected script and preserve the recording as the master audio.
4. Only after voiceover is provided, build the full story animation project and return one GitHub-ready ZIP. **Do not render an MP4, preview video, stills or frame sequence.** The user follows their separate extraction and GitHub render process.

## Required technical configuration
- Horizontal YouTube: **3840×2160, 16:9, 30 fps**.
- Preview: 960×540, 30 fps.
- Ensure `code/src/Root.tsx` uses those exact dimensions and `code/src/engine/camera/camera.ts` has `ASPECT = 16 / 9`.
- Ensure `.github/workflows/render-video.yml` renders `_3840x2160.mp4` and verifies width 3840, height 2160, 30/1 fps.
- Keep the existing Remotion + Three.js engine, GitHub workflow, quality gates, voiceover/caption tools and useful assets.
- Build illustrated, genuinely animated 2D / 2.5D scenes with rich backgrounds, moving characters and props, camera movement and meaningful visual beats approximately every 1–2 seconds. Do not make it stickman-only and do not use static-photo slideshows.
- Use the actual voiceover duration to derive frame count at 30 fps: `ceil(duration_seconds * 30)`. Do not raise FPS just to increase the count.

## ZIP contents and verification
- Include the complete repository, `.github/`, `code/`, story source folder, user voiceover, transcript, word timings, captions, assets, workflow, README and setup guide.
- Story folder: `code/src/videos/<video_id>/`.
- Confirm `AUDIO.voice` points to an included audio file.
- Run code/import/path/type/quality checks only when available. Do not invoke rendering commands.
- Return `Awais_<video_id>_YouTube_16x9_GitHub_Project.zip` and report the checks actually run. Never claim an MP4 was generated.

## This build: 03_night_mail
Story "The Train That Would Not Let Us Off". 2D inked cut-out film on a canvas (`Film.tsx`, `shots.ts`, `draw/`),
timed to the supplied voiceover (940.617 s = 28,219 frames at 30 fps).
