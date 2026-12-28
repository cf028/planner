# How it works

The planner is a static site: HTML, CSS and plain JavaScript, with no build step and no server.

```mermaid
flowchart LR
  A[start.js<br>setup form] -->|new plan| B[host.js<br>storage and sync]
  B <--> C[(This browser)]
  B <-.->|optional| D[(Your private repo)]
  B <--> E[index.html + extras.js<br>pages]
  E --> F[island.js<br>3D island]
  B -.->|optional, your key| G[Claude API]
```

| File | What it does |
|---|---|
| `index.html` | Layout, styles, the Today and Island pages, shared code |
| `start.js` | Welcome screen, setup form, plan builder and sample island |
| `host.js` | Saving, sync, backups, Claude and Site settings |
| `extras.js` | Body, Kitchen, School and Plan pages |
| `island.js` | The voxel island, drawn with three.js |
| `gym.json`, `coach.mp3` | The three gym sessions and the coach's voice |
| `mammoth.js`, `vendor/` | Third-party libraries and fonts |

## The data

A plan is a set of small documents, each with a path. A backup is all of them in one file:

```json
{ "v": 1, "docs": { "weeks/2027-01-04": {}, "state/settings": {}, "checkins/2027-01": {} } }
```

| Path | Holds |
|---|---|
| `weeks/<Monday>` | Theme, weekly outcomes, and each day's tasks |
| `state/settings` | Start date, day off, goals for steps and water, which pages are on |
| `state/goals`, `state/courses`, `state/deadlines` | Goals, classes, dated work and grades |
| `state/meals`, `state/lifts`, `state/cards`, `state/study`, `state/game` | Menus, gym log, study questions and crates |
| `checkins/<month>` | Steps, water, meals, sleep and notes by day |
| `desk/<id>` | Feedback from the school desk |

A task looks like `{ "t": "title", "a": "study", "m": 60, "must": true, "done": false }`. Removed tasks are marked `gone`, not deleted.

## Sync

Each change is saved in the browser first and added to a queue. A few seconds later the queue is applied to the newest `planner.json` in the private repo. If another device saved in between, GitHub refuses the write, so the planner reads the file again, reapplies the queue and retries. When two devices change the same field, the last one to sync wins.

## Design choices

- **Main quests are capped at three a day**, not counting one-time setup tasks, so a day looks doable.
- **Every fifth week is lighter.**
- **No streaks.** Missing a day costs nothing, and there are steps for getting back on track.
- **Study questions are spaced.** A right answer comes back after 1, 3, 7, 16 and then 35 days. A wrong one comes back tomorrow.
- **Meal portions** use the Mifflin-St Jeor estimate plus an allowance for steps and training. They aim to keep an adult's weight steady. They are never set below 1,700 calories a day at setup, and the app shows portions, not calories.

## Security

- Tokens and API keys stay in the browser's local storage and are sent only to GitHub or Anthropic. Anyone who can use that browser profile could read them, so don't add them on a shared computer.
- A content security policy limits network requests to this site, `api.github.com` and `api.anthropic.com`.
- Anything a person types or Claude writes is escaped before it is shown.
