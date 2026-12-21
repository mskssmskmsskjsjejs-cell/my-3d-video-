# Awais Animation Studio — Long-Form YouTube 16:9 GitHub Project

**Project ZIP only:** this package prepares the editable animation project. The assistant must not render or deliver an MP4. The user extracts the ZIP and follows the included GitHub rendering procedure.

## Workflow
1. Give the skill ZIP to Claude. It first returns exactly five story ideas, including at least one high-danger horror concept.
2. Select one idea. Claude then writes a title, a 12,000+ character narration script (target 13,000–14,000, character-count verified), YouTube description, hashtags and a separate thumbnail prompt.
3. Record the narration and give the voiceover audio to Claude.
4. Claude builds the complete illustrated animation source project and returns one GitHub-ready ZIP. It does not render the MP4.
5. Extract the ZIP and upload the repository contents to GitHub. Keep `.github/workflows/render-video.yml` at repository root. Run the included **Render YouTube video** workflow using the exact `video_id`.
6. Download the MP4 artifact from the completed GitHub Actions run.

## Video specification
- Horizontal YouTube long-form: **16:9, 3840×2160 (4K UHD), 30 fps**.
- Preview composition: 960×540, 30 fps.
- Actual frame count is calculated from the supplied voiceover duration at 30 fps. Long audio naturally creates more frames.
- Scenes should use genuine illustrated 2D / 2.5D character, prop, environment and camera animation. Stickman-only scenes are not required.

Do not upload API keys or private credentials. GitHub Actions minutes, runner time and artifact storage are limited by the user's GitHub plan and repository settings.
