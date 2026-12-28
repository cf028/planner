# User guide

## Changing your plan

- **A task:** tap it to edit, move, skip or remove it. **Add a task** is under the day's list.
- **A goal:** open it on the Plan page and choose **Change this goal**.
- **A class:** open it on the School page and choose **Edit**.
- **Portions:** use **A bit smaller** or **A bit bigger** in the Kitchen.
- **Everything:** open **Site settings** at the bottom of any page, then **Make a new plan**. This replaces the plan in that browser, so download a backup first.

## Bricks

| What you do | Bricks |
|---|---|
| Finish a main quest | 3 |
| Finish a side quest | 1 |
| Check in | 2 |
| Tick a weekly outcome | 4 |
| Reach 40%, 60% or 100% of your steps | 1, 2 or 4 |
| Reach your water goal | 1 |
| Tick all four meals | 2 |
| Finish a trip down the study mine, twice a day at most | 3 |

A landmark is finished at 70% of the bricks that week could give. Extra bricks go to landmarks you left unfinished. Finishing every main quest in a day opens a crate.

## School

Add exams and assignments by hand, or give the page a syllabus if you have connected Claude. Each exam or paper gets its own study steps on the days before it. Type your grades in to see where you are heading.

The letter cutoffs are a common guess, so check your syllabus.

## Backups

Your plan lives in one browser. Clearing that browser's data removes it. Open **Site settings** and choose **Download a backup** now and then. To restore one, choose **I already have a plan** on the first screen.

A backup holds everything you have typed in. Treat it as private.

## Using it on more than one device

You need a free GitHub account.

1. [Make a private repo](https://github.com/new?name=planner-data&visibility=private) called `planner-data`.
2. [Make a token](https://github.com/settings/personal-access-tokens/new?name=Planner+sync&expires_in=366&contents=write). Choose **Only select repositories**, pick `planner-data`, and set **Contents** to **Read and write**.
3. In the planner, open **Site settings**, enter the repo as `yourname/planner-data`, paste the token and choose **Connect**.
4. On your other device, choose **I already have a plan** and enter the same repo and a token.

The planner refuses to sync to a public repo. When the token expires, make a new one and connect again.

## Claude

These need a [Claude API key](https://platform.claude.com/settings/keys), added in **Site settings**: the school desk, reading a syllabus, writing study questions, and counting food that is not on your menu. API use is billed by Anthropic, separately from a Claude subscription, so set a spending limit first.

Claude can be wrong. Check anything that matters, and follow your class's rules on AI.

## If something goes wrong

| What you see | What to do |
|---|---|
| The island is missing | Your browser has 3D graphics switched off. Everything else still works. |
| Your plan is gone | Check that you are in the same browser and not a private window, then restore a backup. |
| "GitHub did not accept the token" | The token expired or was copied with a piece missing. Make a new one. |
| "The token cannot reach that repo" | Give the token access to `planner-data` with Contents set to Read and write. |
| Two devices differ | Leave both open for a minute, or choose **Sync now** in Site settings. |
| The coach stops your music | Turn the voice off at the top of the session and follow the screen. |
