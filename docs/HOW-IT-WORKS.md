# How it works

The planner is a static site: HTML, CSS and plain JavaScript, with no build step and no server.

```mermaid
flowchart LR
  A[start.js<br>setup form] -->|new plan| B[host.js<br>storage and sync]
  B <--> C[(This browser)]
  B <-.->|optional| D[(Your private repo)]
  B <--> E[index.html and page files]
  E --> F[core.js<br>planning rules]
  E --> I[island.js<br>3D island]
  D <-.-> H[connect/run.js<br>GitHub Action]
  H --> F
  J[Muse or another assistant] <-.-> D
```

| File | What it does |
|---|---|
| `core.js` | The rules, with no screen code: daily schedule, study planning, workouts, food words |
| `voice.js` | Turns plain sentences into changes, and writes the spoken summary |
| `index.html` | Layout, styles, the Today and Island pages, shared code |
| `start.js` | Welcome screen, setup form, plan builder, new stretches and the sample island |
| `host.js` | Saving, sync, backups, Claude and Site settings |
| `time.js`, `calendar.js` | Plan page, calendar files and Google Calendar |
| `train.js` | Body page, body map and the coach |
| `food.js` | Kitchen |
| `purse.js`, `money.js` | Money rules, and the Money page |
| `extras.js` | School page and the steps and water trackers |
| `help.js`, `talk.js`, `shop.js` | Getting back on track, hands-free mode, paint shop |
| `focus.js`, `music.js` | Focus sessions and the music player |
| `extension/` | The browser extension that blocks other sites |
| `android/` | The Android timer app, built by GitHub Actions |
| `body.js` | The weight box, and the optional box for a body goal |
| `skin.js` | Skincare ideas and the routine |
| `coach.js` | The weekly check: pace, plateaus, body fat, recovery and how someone feels |
| `teeth.js` | The oral health routine and brushing guide |
| `move.js` | Movement breaks |
| `guide.js` | Supplement ideas by goal, and the safety check |
| `recap.js`, `pals.js`, `apps.js` | Weekly recap, friends' islands, applications |
| `fix.js` | Autocorrect for typed entries |
| `poses.js` | Start and end poses for the moving exercise pictures |
| `island.js` | The voxel island, drawn with three.js |
| `connect/run.js` | The optional helper that runs in your private repo |
| `config.js` | An optional Google client ID |
| `music/` | Four beats, generated from code for this planner |
| `coach.mp3`, `coach2.mp3` | The coach's voice. The `.json` files say where each line starts |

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
| `state/schedule`, `state/events` | Weekly commitments, preferences and one-time events |
| `state/train`, `state/supps` | Training choices and supplements |
| `state/purse`, `money/<month>` | Budgets, bills, goals and accounts, and what was spent |
| `checkins/<month>` | Steps, water, meals, supplements, sleep and notes by day |
| `desk/<id>` | Feedback from the school desk |

A task looks like `{ "t": "title", "a": "study", "m": 60, "must": true, "done": false }`. Removed tasks are marked `gone`, not deleted.

## Sync

Each change is saved in the browser first and added to a queue. A few seconds later the queue is applied to the newest `planner.json` in the private repo. If another device saved in between, GitHub refuses the write, so the planner reads the file again, reapplies the queue and retries. When two devices change the same field, the last one to sync wins.

## Design choices

- **Main quests are capped at three a day** at setup, so a day looks doable. Dated study work can add more.
- **Every fifth week is lighter.**
- **No streaks.** Missing a day costs nothing.
- **Study questions are spaced.** A right answer comes back after 1, 3, 7, 16 and then 35 days. A wrong one comes back tomorrow.
- **Meal portions** use the Mifflin-St Jeor estimate plus an allowance for steps and training. They aim to keep an adult's weight steady. They are never set below 1,700 calories a day at setup, and the app shows portions, not calories. With **Get toned**, an adult can choose portions about a tenth smaller. With **Lose fat**, it is about 15% at most. Neither goes below 1,700 calories. Smaller portions last up to 12 weeks, pause in lighter weeks, and stop at the goal weight. They are for adults only, from a BMI of 25 for fat loss and 23 for toning, and the lowest goal weight is a BMI of 21.
- **Protein depends on the goal.** The base is 1.5 g per kilogram of body weight (1.7 with a sport). Building muscle raises it to about 1.6, toning to about 1.65, and losing fat to about 1.8. Above a BMI of 30 only a quarter of the extra weight counts, since body fat needs little protein. Portions are solved for calories and protein together: losing fat holds calories tightest, building muscle holds protein tightest. Bean and lentil dishes get a second protein, because beans reach the calories before the protein.
- **The daily target comes first, and every recipe is sized to it.** Each meal gets a share of the day: lunch and dinner the most, snacks the least. Breakfasts and snacks resize too, with a side like yogurt when they fall short. In a test of 325 random menus, diets and meal counts, 98% of days came within 5% of the calorie target and 99% reached at least 95% of the protein. Protein can run over when the target is low, because grains add some.
- **Portions follow activity.** A new step goal or a different workout week resizes them straight away.
- **Fat loss has a pace, and the pace has limits.** Someone's goal weight and end date set the pace, or an imported plan can name one. It never goes above 2 lb a week, the top of the range the [CDC](https://www.cdc.gov/healthyweight/losing_weight/) suggests. It also never goes above what body fat can supply, using about 65 to 80% of the [limit Alpert measured](https://pubmed.ncbi.nlm.nih.gov/15615615/), or above 1.25% of body weight. So it eases as someone gets leaner. In [a trial of athletes](https://www.pubmed.gov/21558571/), losing 0.7% a week was better for muscle and strength than 1.4%.
- **The weekly check** (`coach.js`) uses three weeks of averages. Too fast, falling lifts or shrinking muscle raises portions. Too slow looks at weigh-ins, steps and sleep first, then trims portions a little, down to a floor. At the floor it suggests walking, measuring, or a steady week.
- **What matters most** is a choice. Some muscle loss is normal in a deficit. "Slimmer shape" accepts more of it, runs closer to the fat limit, and leans lifting toward shoulders, upper back and glutes. "Keep all my muscle" does the opposite.
- **It stops** at the goal weight, the end date, or the lean end of healthy body fat: 21% for women and 14% for men, the bottom of the American Council on Exercise fitness range. Home scales can be off by several points.
- **Lifting follows recovery.** Rising lifts with good sleep add a set to the big lifts. Poor sleep, low energy or falling lifts take one away.
- **Feeling bad wins.** Dizziness or a missed period pauses fat loss and points to a doctor, because both can be signs of eating too little for the training.
- **Portions follow the weight average.** If someone logs their weight and the average moves by five pounds or more, portions move with it, in either direction.
- **One big day changes nothing.** Logged extras never shrink later portions. Cutting back to make up for a day tends to lead to more of them.
- **Age comes first.** It is stored with the date it was given and never rounded up. Teen cut-offs use the 95th percentile from the CDC 2000 growth charts, read one year ahead so mistakes fall on the safe side.
- **A plan can change while it runs.** Each generated task is tagged with the part it came from. Adding or removing a part replaces only its unfinished tasks from today on.

## The research behind it

These are general findings, turned into simple rules. They are not medical advice.

| Rule in the planner | Based on |
|---|---|
| Each muscle has a weekly target in sets. Helper muscles count for half | [Pelland and others](https://sportrxiv.org/index.php/server/preprint/view/460), [Schoenfeld and others, 2017](https://pubmed.ncbi.nlm.nih.gov/27433992/) |
| Adding reps or adding weight both count as progress | [Plotkin and others, 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9528903/) |
| "Keep what I have" uses about a third of the sets at the same weight | [Bickel and others, 2011](https://pubmed.ncbi.nlm.nih.gov/21131862/), [Spiering and others, 2021](https://pubmed.ncbi.nlm.nih.gov/33629972/) |
| Protein is spread across the day | [Schoenfeld and Aragon, 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC5828430/) |
| Pre-workout is skipped when bedtime is too close | [Gardiner and others, 2023](https://pubmed.ncbi.nlm.nih.gov/36870101/) |
| Study is spread over many days, not packed in at the end | [Cepeda and others, 2008](https://pubmed.ncbi.nlm.nih.gov/19076480/) |

Iron is placed away from calcium, zinc and caffeine. Vitamin D and omega-3 go with a meal that has some fat.

## Security

- The browser extension runs a script only on the planner's own address. That page can start, stop and check a session, and nothing else.
- Tokens and API keys stay in the browser's local storage and are sent only to GitHub or Anthropic. Anyone who can use that browser profile could read them, so don't add them on a shared computer.
- A content security policy limits network requests to this site, GitHub, Anthropic and Google Calendar.
- The calendar link and the live island link are secret gists: unlisted, but readable by anyone with the link. The island link holds only the look of the island, a name, and brick counts.
- Anything read from a friend's link is checked and escaped before it is shown.
- The Google access token is kept in memory and is gone when the tab closes.
- The GitHub helper refuses to run in a public repo.
- Anything a person types or Claude writes is escaped before it is shown.

### Supplements and skincare

Limits and warnings come from the NIH Office of Dietary Supplements: [iron](https://ods.od.nih.gov/factsheets/Iron-Consumer/), [vitamin D](https://ods.od.nih.gov/factsheets/VitaminD-Consumer/), [calcium](https://ods.od.nih.gov/factsheets/Calcium-Consumer/), [magnesium](https://ods.od.nih.gov/factsheets/Magnesium-Consumer/), [zinc](https://ods.od.nih.gov/factsheets/Zinc-Consumer/), [omega-3](https://ods.od.nih.gov/factsheets/Omega3FattyAcids-Consumer/), [vitamin C](https://ods.od.nih.gov/factsheets/VitaminC-Consumer/), [vitamin B12](https://ods.od.nih.gov/factsheets/VitaminB12-Consumer/), [multivitamins](https://ods.od.nih.gov/factsheets/MVMS-Consumer/), and [creatine, caffeine and protein](https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-Consumer/). Ashwagandha and probiotics follow [NCCIH](https://www.nccih.nih.gov/health/ashwagandha).

Skincare follows the American Academy of Dermatology: [skin types](https://www.aad.org/public/everyday-care/skin-care-basics/care/skin-care-tips-dermatologists-use), [treatments and how long they take](https://www.aad.org/public/diseases/acne-and-rosacea/how-to-treat-different-types-of-acne), and [pregnancy](https://aad.org/treating-pregnancy).

No clinician has reviewed these rules.

### Movement breaks

The [CDC](https://www.cdc.gov/physical-activity-basics/guidelines/children.html) suggests at least an hour of activity a day from ages 6 to 17, mostly things kids enjoy. These breaks are play, so under 14s get them without any fitness tracking.

### Teeth

The routine follows the American Dental Association on [home care](https://www.ada.org/resources/ada-library/oral-health-topics/home-care) and [toothbrushes](https://www.ada.org/resources/ada-library/oral-health-topics/toothbrushes), and the [NHS](https://www.nhs.uk/live-well/healthy-teeth-and-gums/how-to-keep-your-teeth-clean/) on spitting without rinsing and using mouthwash at another time. No dentist has reviewed it.
