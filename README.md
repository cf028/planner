# Island planner

A planner that plays like a game. You say what you are working on, it builds a day-by-day plan, and every task you finish lays bricks on your own 3D island.

**[Open the planner](https://cf028.github.io/planner/)** or **[try a sample island](https://cf028.github.io/planner/?demo)**. It is free, with nothing to install and no account.

![A small voxel island with a windmill, library, garage, clock tower and cabin](docs/island.jpg)

## Start in two minutes

1. Open the planner and choose **Make my plan**.
2. Fill in one short form.
3. Choose **Build my island**. Your first tasks are waiting on the Today page.

| It asks for | Needed? |
|---|---|
| Start and end dates, weekly day off, time per day | Yes, and all are filled in for you |
| When you wake, sleep, work and have class | Optional, but the schedule is better with it |
| Which parts you want: School, Fitness, Meals, Life | At least one, or a goal of your own |
| Classes, and hours of homework and reading | Only for School |
| Training goal, parts to bring up, days, equipment | Only for Fitness |
| Allergies and food rules, age, height, weight | Only for Meals |
| Supplements you already take | Optional |

![The setup form](docs/setup.jpg)

## What it does

- **Today:** quests or your day by the hour, quick tracking, and real ways back when something goes wrong.
- **Body:** workouts from 15 to 90 minutes, built around your goal and the muscles you want to bring up, with a moving picture of every exercise. Log reps and weight, get the next weight suggested, and watch a body map fill in. A coach talks you through it.
- **Body goals:** optional help with getting toned or losing fat slowly, with room for smart measurements.
- **Sports:** practices, games and seasons, with strength work planned around them.
- **Skincare:** a simple morning and night routine, if you want one.
- **Kitchen:** recipes and a shopping list that follow your allergies and food rules, from vegan to kosher to nut-free.
- **School:** grades, syllabus dates and a study game. Study time is booked backwards from every exam, paper, reading and problem set.
- **Money:** what is free to spend today, budgets, bills, savings goals, debts, shared costs and bank files. No bank login.
- **Plan:** parts you can add, change or remove at any time, and a calendar that fits study, meals, training and supplements around your own events. It reminds you on your phone through Google, Apple or Outlook calendars. It also tracks internship and job applications.
- **Island:** landmarks, eggs that hatch into creatures, a paint shop, a weekly recap, and friends' islands to visit. Each new stretch gets an island with a different look.
- **Focus and music:** timed sessions that build your island, four lo-fi beats, and optional add-ons that block other sites or pin your phone.
- **Talk to it:** ask what is next, tick things off or log a set by voice, through earbuds or glasses.

![A week in the planner](docs/plan.jpg)

There are no streaks. If you miss a day, nothing is lost.

## Your privacy

- Your plan is saved in your own browser. There is no server and no tracking.
- To use it on more than one device, you can sync through a private GitHub repo that you own.
- Claude features are optional and use your own API key. When you use one, the text or files you give it are sent to Anthropic.

## Learn more

- [User guide](docs/GUIDE.md): changing your plan, backups, sync, Claude and fixing problems
- [Calendars](docs/CALENDAR.md): Google Calendar, Apple Calendar and Outlook
- [Focus and music](docs/FOCUS.md): focus sessions, the browser extension, phones and the beats
- [Glasses and assistants](docs/GLASSES.md): Meta glasses, Muse and hands-free use
- [How it works](docs/HOW-IT-WORKS.md): the code, the data and the design choices
- [Contributing](CONTRIBUTING.md): running it on your computer, reporting problems and making changes

## Good to know

- Recipes and weights are in US units.
- Meal portions are estimates that aim to keep an adult about the same size. Adults who choose **Get toned** or **Lose fat** can make portions slightly smaller for up to 12 weeks at a time, if there is room for it at their size. Health features start at 14, and fat loss and portions have age and size limits, listed in the [user guide](docs/GUIDE.md#safety-limits). This is not medical advice.
- Workouts, food and supplement timing are general information for healthy adults. Check with a clinician or pharmacist if you have a condition, take medicine or are pregnant.
- Money tools do the sums on what you type in. They are not financial advice.
- Always read labels if you have an allergy.

## Credits

Designed by [Charlotte Filer](https://charlottefiler.com) and built with [Claude](https://claude.ai). Third-party libraries and fonts are listed in [vendor/NOTICE.md](vendor/NOTICE.md).
