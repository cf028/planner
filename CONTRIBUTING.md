# Contributing

## Report a problem

[Open an issue](https://github.com/cf028/planner/issues/new) with what you did, what you expected, what happened, and your browser. **Issues are public. Don't attach your backup, a token or an API key.**

## Run it on your computer

```sh
git clone https://github.com/cf028/planner.git
cd planner
python3 -m http.server 8000
```

Open http://localhost:8000. Opening `index.html` directly won't load the gym sessions, so use the server.

## Host your own copy

1. Fork this repo.
2. In your fork, open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
3. Your copy appears at `https://<your GitHub name>.github.io/planner/`.

## Make a change

1. Make a branch and keep the change small.
2. Try the sample island, a new plan and a restored backup, on a wide screen and a phone-sized one.
3. Open a pull request that says what changed and why.

Please keep these in place:

- No personal data in the repo. `.gitignore` blocks `planner.json` and `planner-backup*.json`.
- No servers, trackers or required accounts.
- No streaks, guilt or weight-loss plans.
- Escape anything a person or Claude wrote before showing it.
