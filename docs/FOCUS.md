# Focus and music

![A focus session, with the library half built over a calm sea](focus.jpg)

## Focus sessions

Press **Start focusing** on the Today page, or open a task's **+** and choose **Focus on this**. Pick a length and go. This week's building goes up as you work.

- **On this page:** the clock stops when you leave the planner, and waits for you to come back.
- **Somewhere else:** for other tabs, other apps or paper. The clock keeps going.
- **Make it harder to quit:** ending early takes a one minute wait. You can always stop.
- **Use the planner** shrinks the session to a small bar, so you can use your study desk or the study game.

Every 25 focused minutes lays a brick, up to four a day. Time counts even if you end early. If the page closes or reloads, the session is still there.

A website cannot lock a computer or phone by itself. These add-ons do that part. Each one is optional.

## Computer: the browser extension

It blocks other sites while you focus. It works in Chrome, Edge and Brave.

1. [Download the extension](https://cf028.github.io/planner/extension/island-focus.zip) and unzip it. Keep the folder, because the browser runs the extension from there.
2. Open `chrome://extensions` (`edge://extensions` in Edge).
3. Switch on **Developer mode**.
4. Choose **Load unpacked** and pick the `island-focus` folder.
5. Reload the planner. The focus sheet now has **Block other sites until I finish**.

Good to know:

- **Choose sites** in the extension's button sets what stays open. It starts with common study sites. Add your school's own, like `canvas.yourschool.edu`. You can also switch to blocking only a list of distracting sites.
- Tabs you already had open are not closed or reloaded. If you switch to a blocked one, you are moved off it.
- If you hit a wall you need to pass, **I need this site for my work** opens it after ten seconds, for that session only.
- You can start a session from the extension's button too, without the planner.
- It covers this browser only. It cannot block other apps, other browsers, or private windows (unless you allow it there). You can also remove it at any time.
- It asks to read your tabs so it can see which site is open. It has no server and sends nothing anywhere. The code is in [`extension/`](../extension).

## Android

**To stay on the planner,** use Android's own app pinning. Turn it on in Settings, under Security (search for "pin"). Start your session, open recent apps, tap your browser's icon and choose **Pin**.

**To put the phone down,** install Island Focus, a small app that shows only a timer and pins itself.

1. On your phone, [download the app](https://github.com/cf028/planner/releases/latest/download/island-focus.apk) and open the file.
2. Android asks you to allow installs from your browser, because the app is not in the Play Store. Some phones add more warnings or block this.
3. In the planner's focus sheet, choose **Lock this phone to it**, then **Open the Island Focus app**.

Android asks before it pins the app. You can always unpin with the gesture it shows you. The app then says the phone is not pinned. The app has no internet access. Each new version is signed with a new key, so remove the old one before you install an update. The code is in [`android/`](../android).

## iPhone and iPad

**Guided Access** is built in, and it keeps your phone on the planner until you end it.

1. Once: open Settings, Accessibility, **Guided Access**. Switch it on and set a passcode.
2. Start your session in the planner.
3. Triple-click the side button, or the Home button on older models, and tap **Start**.
4. To leave, triple-click again and enter the passcode.

To block a few apps instead, use **App Limits** or **Downtime** in Settings, Screen Time. There is no Island Focus app for iPhone. Apple only allows apps that block other apps after it approves the developer.

## Music

Press **Music** under the Sound button. There are four beats, made for this planner:

| Beat | Tempo | Sounds like |
|---|---|---|
| Low Tide | 74 | Electric piano and waves |
| Rainy Library | 68 | Soft piano and rain |
| Night Bus | 84 | Drums, bass and guitar |
| Slow Sunrise | 62 | Warm pads and kalimba |

They loop without a gap and keep playing as you move between pages. They turn down while the workout coach talks. Nothing plays until you press play. On a phone, music may stop when the screen locks.
