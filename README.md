# Island planner

A 26-week planner that plays like a game. Finished tasks lay bricks on a 3D island. It also has a gym coach, a kitchen, a school desk and a study game.

This repo is public and holds only the app. **No personal data belongs here.** Your plan lives in your browser and, if you want it on every device, in a separate private repo.

## Put it online

1. Open **Settings > Pages** in this repo.
2. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
3. After a minute or two the site is at `https://<your GitHub name>.github.io/planner/`.

## Open your plan

Drop `planner-backup.json` on the first screen. That browser remembers it.

## Use it on every device

1. Make a **private** repo called `planner-data`.
2. Make a fine-grained GitHub token for that repo only, with Contents set to read and write.
3. On the site, open **Site settings** at the bottom, paste the token and connect. Do the same on your phone.

The site refuses to sync to a public repo. The token stays in the browser you type it into.

## Claude on the site

The school desk, study questions and screenshot reader need a Claude API key, added in **Site settings**. API use is billed separately from a Claude subscription. Everything else works without it.

## Files

| File | What it does |
|---|---|
| `index.html` | Page, Today view and shared code |
| `extras.js` | Body, Kitchen, School, Plan |
| `island.js` | 3D island |
| `host.js` | Storage, sync, Claude and settings for this site |
| `gym.json`, `coach.mp3` | Workouts and coach voice |
| `vendor/` | Third-party libraries |
