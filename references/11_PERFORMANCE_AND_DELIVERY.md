# Performance, preflight and delivery — 16:9 long-form

## Fixed output settings
- Final: **3840×2160, 16:9, 30 fps**.
- Preview: **960×540, 16:9, 30 fps**.
- Story runtime comes from the supplied voiceover; do not impose a fixed duration.
- Total frames: `ceil(audio_duration_seconds * 30)`.

## Efficient animation
- Create rich story-relevant backgrounds, characters, props and environmental details, but reuse rigs, geometry, materials, textures, sets and helpers.
- Use instancing for repeated details and background characters. Avoid unnecessarily dense transparency, duplicate meshes, extreme polygon counts, excessive shadow-casting lights or costly post-processing.
- Prefer the Lite lighting preset for the GitHub software-WebGL render route. Use Full only after a justified comparison.
- Target meaningful visual changes approximately every 1–2 seconds. This does not require a new environment or new 3D model for every beat.
- Long-form 4K rendering can be resource intensive. Do not promise a fixed render duration or unlimited GitHub capacity.

## Code-only preparation checks
- Verify all story imports, relative paths, required textures, fonts, audio and SFX paths.
- Verify the story folder is `code/src/videos/<video_id>/` and the `AUDIO.voice` path exists.
- Run TypeScript/type checks and story quality gates only when dependencies and runtime are available.
- During assistant project preparation, do not render previews, stills, frames, image sequences or MP4s.

## GitHub render reliability
- On GitHub-hosted Ubuntu, use `--gl=swangle --concurrency=1` for the software-WebGL route.
- Run the one-frame smoke test with the same backend before the full render. If it fails, stop and report the log; do not cycle randomly through renderer flags.
- Software-WebGL rendering can be slow. Optimize repeated assets, lights, shadows, transparency and post-processing while keeping the requested 3840×2160 resolution.

## Delivery
- Return one complete repository ZIP with `.github/workflows/render-video.yml` at repository root, source, user voiceover, assets, transcript, word timings, captions, instructions and build/check report.
- Do not include a rendered MP4 or claim it was rendered. The user extracts and uploads the project to GitHub for their separate render step.
- State exactly which checks ran and which could not run.
