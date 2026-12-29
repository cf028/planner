# Calendars

The planner fits study, meals, workouts and supplements around your own events. Put your plan in the calendar app you already use, and it reminds you when it is time.

Open the Plan page and choose **Set up**. Pick what to send and how early each kind should remind you.

| Way | Updates | Needs |
|---|---|---|
| Google sync | Within a minute while the planner is open | A Google client ID, made once by whoever runs the site |
| Calendar link | By itself. Apple usually checks every few hours or sooner. Google can take up to a day | A private repo and a GitHub token |
| Calendar file | Never. You import a new one | Nothing |

## Calendar link

1. Connect a private repo, as described in the [user guide](GUIDE.md#using-it-on-more-than-one-device). Give the token **Gists: Read and write** under **Account permissions**.
2. Choose **Make my calendar link**.
3. Choose **Add to iPhone or Mac**, or **Add to Google**.

Google shows its own reminders for linked calendars. Open that calendar's settings in Google to turn them on.

The link holds the next four weeks. It is unlisted, not locked: **anyone who has it can read your plan.** Delete it in the same place if you change your mind.

## Calendar files

This works with Google Calendar, Apple Calendar and Outlook, with nothing to set up.

**Bring your events in**

1. In Google Calendar on a computer, open **Settings**, then **Import and export**, then **Export**.
2. On the planner's Plan page, choose **Set up** and drop in the `.zip` or `.ics` file.

Repeating events and time zones are handled. Drop in a newer file any time, and it replaces the last one.

**Send your plan out**

1. Choose **Use a file instead**, then **Download four weeks**.
2. In Google Calendar, create a new calendar, then import the file into it.

When your plan changes, delete that calendar and import a fresh file. Keeping it separate means your own events are never touched.

## Sync with Google directly

This needs a free Google client ID, made once by whoever runs the site. It is not a secret.

1. In [Google Cloud](https://console.cloud.google.com/projectcreate), create a project.
2. Turn on the [Google Calendar API](https://console.cloud.google.com/apis/library/calendar-json.googleapis.com) for it.
3. Set up the [consent screen](https://console.cloud.google.com/auth/overview). Choose **External**, and add your own Google address as a test user.
4. Create a [client ID](https://console.cloud.google.com/auth/clients) of type **Web application**. Under **Authorized JavaScript origins**, add your site, such as `https://cf028.github.io`.
5. Paste the client ID into **Site settings** in the planner for yourself. To offer it to every visitor, put it in `config.js`.
6. On the Plan page, choose **Connect Google Calendar**.

The planner reads your main calendar for the next 60 days. It writes the next two weeks to a separate calendar called Island planner. It cannot change your other calendars. It syncs when you press the button, then keeps up while the page is open.

Until Google verifies an app, it shows a warning screen and limits how many people can connect. Calendar files have no limit.
