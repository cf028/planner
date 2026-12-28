# Calendars

The planner fits study, meals, workouts and supplements around your own events. There are two ways to share events with your calendar.

## Calendar files

This works with Google Calendar, Apple Calendar and Outlook, with nothing to set up.

**Bring your events in**

1. In Google Calendar on a computer, open **Settings**, then **Import and export**, then **Export**.
2. On the planner's Plan page, drop the `.zip` or `.ics` file into **Google Calendar and others**.

Repeating events and time zones are handled. Drop in a newer file any time, and it replaces the last one.

**Send your plan out**

1. Choose what to include, then **Download four weeks**.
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

The planner reads your main calendar for the next 60 days. It writes the next two weeks to a separate calendar called Island planner. It cannot change your other calendars. Sync runs when you press the button.

Until Google verifies an app, it shows a warning screen and limits how many people can connect. Calendar files have no limit.
