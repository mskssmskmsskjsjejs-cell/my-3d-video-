# GitHub setup guide - 03_night_mail (3840x2160, 30 fps, 15:40)

This ZIP is the editable project. It does not contain an MP4; GitHub Actions makes it.

## Upload
1. Extract the ZIP. The extracted contents are the repository: `.github` and `code` sit at the same level.
2. Create a repository and upload everything. The website upload accepts 100 files at a time, so upload in two or
   three batches (or use GitHub Desktop). Check that `.github/workflows/render-video.yml` is there: it is a hidden
   folder, and some file managers skip it.

## Render
1. Actions tab -> **Render YouTube video** -> **Run workflow**.
2. `video_id` = `03_night_mail` -> Run.
3. The run does: checks + one-frame test -> 16 parts rendered in parallel -> parts joined and audio added.
4. Download the artifact `03_night_mail_3840x2160` (a ZIP with the MP4 inside). It is kept for 7 days.

## Public or private repository
- Public: Actions minutes on standard runners are free, but anyone can see your script and voice.
- Private on a free account: 2,000 minutes per month and small artifact storage. A 15:40 4K video can exceed both.

## If something fails
- A part fails: use **Re-run failed jobs**; finished parts are kept for 1 day.
- A check fails: open the log of the `prepare` job and send it to your assistant.
- Render time depends on GitHub's runners and is not guaranteed.
