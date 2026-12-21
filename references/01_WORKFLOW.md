# Long-form animated story workflow

## 1. Story development
- First generate exactly five distinct ideas. At least one is a high-danger horror concept.
- Wait for the user to select one idea. Do not write the full script before selection.
- After selection, write the title, a full narration script of at least 12,000 characters (target 13,000–14,000 and verify the count), description, hashtags and a separate thumbnail prompt.
- The first script paragraph must be an immediate, shocking curiosity hook. The story must have a complete long-form arc and satisfying reveal/payoff.

## 2. Voiceover handoff
- Wait for the user's recorded narration. Compare the recording with the approved script and report material differences.
- Preserve the voiceover as supplied. Do not trim, speed up, pitch-shift or rewrite it without explicit permission.
- Transcribe the exact audio file used in the project. Derive word timings, subtitles and scene timing from that same file.

## 3. Direct the animation
- Plan shots across the complete recording, including every important action, clue, character reaction, environment reveal and transition.
- Build horizontal 16:9 scenes. Re-block the camera and staging for widescreen; do not stretch or crop a portrait layout.
- Prefer original illustrated 2D / 2.5D cartoon storytelling with layered characters, expressive poses, detailed environments and real object movement. The supplied 3D engine can support depth and cinematic camera movement; stickmen are optional.
- Aim for a meaningful new visual beat about every 1–2 seconds on average. Reuse assets and avoid random clutter or unnecessary unique environments.

## 4. Build and hand off the ZIP
- Create the story under `code/src/videos/<video_id>/` and include the voiceover, transcript, timings, captions, storyboard, timeline, stage, takes, set, look, SFX and all referenced assets.
- The composition must be 3840×2160, 16:9, 30 fps; preview is 960×540.
- Run code/path/type/quality checks only. Do not render video, preview, still frames or an image sequence.
- Return one complete GitHub-ready repository ZIP with `.github/workflows/render-video.yml` at repository root and mobile-friendly setup instructions.
- User extracts and uploads the ZIP to GitHub, then runs the included workflow to render the MP4.
