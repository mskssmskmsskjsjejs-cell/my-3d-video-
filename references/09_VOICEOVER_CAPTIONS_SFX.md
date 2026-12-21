# Voiceover → word timings → captions → sound effects

The user's voiceover is the master clock for the final animation. The approved script is the writing reference; the supplied recording controls the actual runtime, shot timing, captions and audio playback.

## Voiceover preservation
- Keep the original supplied voiceover unchanged as a project asset.
- Do not time-stretch, speed up, pitch-shift, cut, rewrite, reorder or remove pauses unless the user explicitly authorizes that exact cleanup.
- Gain-only loudness adjustment is allowed when needed. Preserve the original file even when a processed gain-adjusted copy is made.
- Compare the full transcript with the approved script before building. Report material differences and ask whether to adapt visuals to the recording or wait for a corrected recording.
- Use the exact audio master that will play in the project to generate all word timestamps.

## Transcription and subtitles
- Transcribe the complete audio with word-level timestamps. Manually review low-confidence names, places, numbers and unusual words against the recording.
- Captions must contain exactly the words spoken, in the same order. Never translate, summarize, paraphrase or silently correct the speaker.
- Caption language follows the voice: English audio → English captions; Hindi/Hinglish audio → Roman Hindi captions unless the user requests Devanagari or another language/script.
- Display captions in short readable groups (normally 1–3 words), with high contrast, an outline/shadow, safe margins and consistent placement. For 16:9, avoid covering faces, clues or action and do not position captions too close to the extreme left/right edges.
- Include all spoken words, including words during fast speech. Avoid dropping words to make captions visually simpler.
- Select a small number of genuinely important spoken keywords for separate emphasis only when they improve comprehension. Do not add unrelated hype words.
- Run checks for complete word coverage, order, timing, readability and safe margins.

## Sound design
- Keep narration clearly dominant over music and effects.
- Use subtle, story-appropriate ambience/music when the user has supplied or authorized suitable assets.
- Add SFX only for actions or events that are visible or clearly established in the scene. Synchronize each cue to the exact action frame.
- Use the existing SFX library and mixing helper. Avoid dense, repetitive whooshes or loud effects that mask narration.

## Duration and frames
- The final voiceover determines the composition duration.
- At 30 fps, calculate total frames as `ceil(audio_duration_seconds * 30)`.
- A longer recording naturally produces more frames. Do not increase FPS or duplicate frames to inflate the count.
