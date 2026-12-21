---
name: "awais-animation-yt-studio-longform-169"
description: "Create horizontal 16:9 long-form YouTube animated story projects: generate five story concepts, write a 12,000+ character script after user selection, then build a GitHub-ready project ZIP after the user supplies voiceover. Project files only; do not render or deliver MP4."
---

# Awais Animation YT Studio — Long-Form YouTube 16:9

## 1. Edition and output lock

This skill is exclusively for **horizontal 16:9 YouTube long-form videos**, not vertical Shorts.

- Master composition: **3840 × 2160 (4K UHD), 16:9, 30 fps**.
- Preview composition: **960 × 540, 30 fps**.
- Use the existing Remotion + Three.js / React Three Fiber project and retain its useful animation engine, assets, quality gates, captions, audio tools and GitHub Actions workflow.
- The assistant/Claude prepares the complete source project ZIP only. **Never render, export or deliver an MP4, preview video, rendered stills or image sequence during project preparation.** The user has a separate GitHub extraction/render procedure; preserve it.
- The GitHub workflow remains the later MP4-rendering mechanism after the user uploads/extracts the project. Do not imply that the ZIP is itself a video.
- This edition is not limited to stickmen. Use fully illustrated, hand-drawn-looking 2D / cut-out / 2.5D story animation where suitable, with original stylized characters, detailed illustrated backgrounds, layered depth and real object/character movement. The existing 3D rigs and Three.js scene engine may be used where they support the chosen art direction. Do not substitute a static-image slideshow or a background with only zoom/pan.

## 2. Mandatory user workflow — follow these stages in order

### Stage 1 — Generate exactly FIVE story ideas, then stop

At the start of a new story project, generate **exactly five (5)** original story ideas. Do not generate ten.

- At least **one of the five must be a high-danger, frightening horror story** with escalating suspense, real stakes, a memorable mystery/reveal and a strong ending.
- The other four can use suspense, supernatural, survival, mystery, thriller, adventure, emotional drama or other compelling story genres. Keep all five ideas distinct.
- For each idea, include: a clickable working title, genre, a short premise (2–4 sentences), lead character, central danger/conflict, and the curiosity hook/payoff.
- Present them as **five clearly separated, copyable boxes/sections**, numbered 1–5.
- Do not write any full script, description, hashtags, thumbnail prompt or animation ZIP at this stage.
- Ask the user to select one idea by number or title. Then stop and wait. Never choose for the user.

### Stage 2 — After the user selects one idea, write the full story package

Create these deliverables in this exact order. Put each item in its **own clearly labelled, separately copyable box/section**:

1. **Story Title** — one clear, compelling, clickable title that accurately represents the story.
2. **Full Narration Script** — the complete story, with a hard minimum of **12,000 characters** (count spaces and punctuation). Aim for **13,000–14,000 characters** so the script safely clears the minimum. Never submit a script with fewer than 12,000 characters. Count the script characters programmatically when possible; the count applies to the narration script only, not title/description/hashtags. State the verified character count. If it is below 12,000, expand and recount before delivery.
3. **YouTube Description** — engaging synopsis, stakes, and a natural viewer invitation. Keep it accurate; do not fabricate plot details.
4. **Hashtags** — a focused set of relevant YouTube hashtags, not a wall of unrelated tags.
5. **Thumbnail Prompt** — a detailed prompt for an eye-catching, highly clickable, fully illustrated/drawn 16:9 YouTube thumbnail matching the selected story. The image must contain **exactly ONE short, powerful text word and exactly ONE special symbol**. State the exact word and the exact symbol in the prompt. No extra text, secondary phrase, letters, logo, watermark or tiny typography. Use a single clear focal character/threat, strong emotion, dramatic contrast, cinematic horror/thriller lighting, expressive shapes, clear silhouette, rich hand-drawn detail and readable composition at small size. The thumbnail must create curiosity without falsely promising something absent from the story.

**Script-writing rules:**
- The **first paragraph must be a shocking, high-curiosity opening hook** that drops the viewer straight into a dangerous or impossible moment. Start in the middle of the tension; do not begin with greetings, channel introductions, generic history, or “once upon a time”.
- Build a complete long-form story arc: immediate hook, mystery/problem, character goal, escalating danger, discoveries/clues, reversals, emotional stakes, major climax, reveal and satisfying or haunting resolution.
- Use vivid sensory description, distinctive character voices where appropriate, clear cause-and-effect, strong scene transitions and enough plot development to support the requested length. Avoid padding, repeated explanations and filler.
- For horror, prioritize atmosphere, suspense, dread, danger and a memorable reveal. Gore is not required. Keep the story original and do not copy existing films, books, creepypastas or other creators.
- Write in the language requested by the user. If no language is specified, follow the language of the current conversation.
- Keep the five deliverables separate. Do not merge the script with description, hashtags or thumbnail prompt.
- After delivering the full package, ask the user to provide the voiceover recording for the selected script. Do not start animation production before the voiceover arrives.

### Stage 3 — Wait for the user's voiceover and verify it

- The user records the selected script and supplies the voiceover audio. Treat that supplied recording as the master timing source for the animation.
- Transcribe the full recording and compare it with the approved script. Check that the actual narration is complete and matches the selected story.
- If words, scenes, order or ending materially differ, report the mismatch clearly. Do not silently pretend the recording matches. Ask whether the user wants visuals adapted to the supplied recording or wants to provide a corrected voiceover.
- Preserve the user's original voice recording. Do not time-stretch, speed up, pitch-shift, cut speech or rewrite the voice. Do not remove silent gaps unless the user explicitly authorizes cleanup. Gain-only leveling is allowed when necessary; retain the original audio asset.
- Generate accurate word timings and complete subtitles from the exact audio file that will play in the project. Hindi/Hinglish audio uses accurate Roman Hindi captions unless the user asks for another script; English audio uses English. Never translate or paraphrase the narration in captions.

### Stage 4 — Build the full animation project and deliver one ZIP

Only after the voiceover has been supplied and checked:

- Build a complete story-specific project folder at `code/src/videos/<video_id>/` using the existing engine, sets, characters, camera, audio/SFX, materials, tools and checks.
- Include the supplied voiceover at the exact path referenced from `AUDIO` in the story's `set.tsx`. Include the original voice file, transcript, word timings, captions, highlight words, timeline, storyboard/shot list, set, stage, takes, look, SFX and every referenced project asset.
- Create a visual shot plan that follows the entire audio from beginning to end. The voiceover duration determines the exact runtime; do not truncate a long story to Shorts duration.
- Make a **rich, genuinely animated illustrated 2D / 2.5D story world**: detailed environments, foreground/midground/background layers, expressive original characters, moving props, vehicles, doors, lights, weather, particles and story-specific objects. Use layered cut-out / vector / sprite-style characters with animated parts and poses where practical; use existing 3D rigs where they fit. Stickmen are optional, not mandatory.
- Every scene must show the narrated action, not merely display a matching still. Animate characters, faces/poses, props and relevant environment details. Use purposeful pans, tracking, dollies, tilts, cranes, orbits and reveals. A single still with only zoom/pan is not acceptable.
- Make a meaningful visual change roughly every **1–2 seconds on average**: a new action, reaction, prop interaction, composition, camera angle, reveal, moving environmental detail or scene beat. Use more frequent beats in danger/action sequences and longer holds only when a reveal needs room to land. Avoid repetitive loops.
- Maximize **story-relevant** visual elements and animation. Each element must clarify the story, establish setting, build suspense or strengthen emotion. Do not add random clutter or assets that obscure the primary action.
- Reuse and instance rigs, geometry, materials, props, backgrounds and animation helpers to control file size and render time. Keep scenes efficient for GitHub's software-WebGL rendering route.
- Deliver a complete GitHub-ready project ZIP, **not an MP4**. Include the full repository, `.github/workflows/render-video.yml`, `PROJECT_BUILD_PROMPT.md`, `GITHUB_SETUP_GUIDE.md`, all source, assets, voiceover and instructions. Preserve the user's existing extraction and GitHub procedure.
- Do code-level checks only: inspect imports and paths, confirm assets exist, run TypeScript/type/quality gates when dependencies are available. Do not run Remotion render, FFmpeg video assembly, still render, frame render or preview commands.
- Before delivery, inspect the ZIP contents and verify that the workflow inputs match the actual `<video_id>`, the composition is 3840×2160 at 30 fps, and all referenced voice/assets are included. Report exactly which checks were run and any that could not be run. Never claim the MP4 was rendered.

## 3. Visual direction and composition rules

- Frame: **16:9 horizontal**. Compose for a wide screen, with intentional use of left/right space, layered depth and clear subject placement. Do not stretch a portrait composition; re-block each scene and camera take for widescreen.
- Keep faces, important props, on-screen text and subtitles within safe areas. Avoid placing the main subject too close to either horizontal edge. Use wide establishing shots, medium action shots, close-ups, extreme close-ups, over-the-shoulder, low/high angles, side views and tracking shots as the story needs.
- Preferred art direction: expressive illustrated/cartoon visuals with consistent character designs, coherent colour palette, hand-drawn or inked edges, rich backgrounds and purposeful lighting. Do not force the old stickman-only appearance unless the selected story or user requests it.
- Do not rely on stock photos, live-action footage or full-screen raster posters as the main scene. If generated illustration assets are used, include them in the project and animate separate layers/parts where possible; use real pose, facial, prop and camera animation rather than treating one still as the whole shot.
- Use suitable suspense visuals for horror: controlled darkness, silhouettes, negative space, reveal timing, practical light sources, atmospheric haze, environmental motion and visual clues. Keep story continuity and character appearance consistent.

## 4. Frame-rate and frame-count rules

- Keep the final composition at **30 fps** by default. Do not increase FPS just to claim there are more frames.
- Total frames must come from the actual supplied audio duration: `ceil(audio_duration_seconds × 30)`. A 10-minute voiceover at 30 fps naturally requires 18,000 frames; a 20-minute voiceover requires 36,000 frames.
- A longer narration creates more frames because it has a longer duration. Improve visual richness through more meaningful animated beats, not by creating duplicate frames or arbitrarily inflating FPS.
- Do not promise that GitHub Actions will render a long 4K video quickly or without usage limits. `swangle` software rendering can be slow; optimize scenes and reuse assets while preserving 4K output.

## 5. GitHub / Remotion technical settings

- `code/src/Root.tsx`: Video = 3840×2160 at 30 fps; Preview = 960×540 at 30 fps.
- `code/src/engine/camera/camera.ts`: aspect constant must be `16 / 9`, and the camera/framing solver must be used to re-compose shots for horizontal framing.
- GitHub Actions must use `--gl=swangle --concurrency=1` for the Ubuntu software-WebGL route. Before full rendering, run the one-frame smoke test with the same backend. If the smoke test fails, stop and report its log; do not randomly retry with incompatible renderer flags.
- Workflow output filename should include `3840x2160`; verification must check width 3840, height 2160 and frame rate `30/1`.
- Use the existing Lite look by default. Use Full only when a justified visual issue warrants it and the render budget supports it.
- Keep `.github/workflows/render-video.yml` at the repository root, outside `code/`.

## 6. Project documentation and delivery format

- The project root folder may be uploaded as the repository contents. Keep `.github/` and `code/` at the same level.
- The final ZIP must contain one complete repository, not merely the newly generated story folder.
- The ZIP must not contain a rendered MP4, preview MP4, output frame sequence or placeholder path. The user's existing GitHub process handles extraction and later rendering.
- Suggested final filename: `Awais_<video_id>_YouTube_16x9_GitHub_Project.zip`.
- Final handoff report: selected story title, `video_id`, 16:9 4K/30 fps settings, exact voiceover path, ZIP path, checks actually run and known limitations.

## 7. GitHub Actions WebGL / rendering reliability

- This kit uses Remotion 4.x with Three.js / React Three Fiber. GitHub-hosted Ubuntu runners may not expose a compatible physical GPU. Use `--gl=swangle` and `--concurrency=1` for the cloud route.
- Run a one-frame smoke test before a full render. A successful smoke test proves the browser can create a WebGL context, but it does not guarantee every later scene frame is error-free.
- `swangle` is software rendering and may be slow for long, detailed 4K animation. Do not promise a fixed render duration. If the smoke test fails, preserve the project and report the logs; if full rendering is impractical, the user can use their separate local/GitHub procedure with an appropriately capable machine.
- Keep code and asset paths relative to the project. Do not include API keys, passwords or private credentials.
