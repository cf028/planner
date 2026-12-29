# Glasses and assistants

You can run the planner without looking at a screen. There are two ways, and you can use both.

## Hands-free on your phone

This works with any glasses or earbuds that connect over Bluetooth.

1. Open the planner on your phone and choose **Talk to it**.
2. Choose **Start listening** and speak. It answers out loud and keeps listening.
3. Say "stop" to finish.

The page has to stay open. Your browser turns speech into text and may use its own online service to do it. If your browser cannot listen, type instead.

The workout coach also plays through your glasses. Start your music first, then the session.

## Muse on Meta glasses

Muse can connect to GitHub. The planner keeps a page for it in your private repo and acts on what you say.

1. Connect a private repo in **Site settings**, as described in the [user guide](GUIDE.md#using-it-on-more-than-one-device).
2. In the same place, turn on **Meta glasses, Muse and other assistants**.
3. Choose **Add the helper** and commit the file. This adds a small GitHub Action to your private repo.
4. In the Meta AI app, open **Settings**, then **Connectors**, and connect GitHub. Give it only this repo.
5. Tell Muse: "My planner is the GitHub repo yourname/planner-data. Read MUSE.md and follow it whenever I ask about my plan."

**This route is new.** It depends on what Muse allows its GitHub connection to do. If Muse can read but not create issues, you can still ask it anything and use **Talk to it** to make changes.

## Things to say

| To do this | Say |
|---|---|
| Hear your day | What is next? What do I have tomorrow? What is due soon? |
| Finish something | Done with chem reading |
| Change the plan | Add laundry tomorrow, 30 minutes. Move guitar to Friday. |
| Add a date | History essay due March 5, worth 20 percent. Dentist Friday 3 to 4 pm. |
| Log your day | 9,000 steps. Drank two glasses of water. Slept seven hours. |
| Log food | I ate breakfast. I had two tacos. |
| Money | Spent 12.50 on lunch. Paid rent. How much can I spend? |
| Take supplements | Took my creatine |
| Train | What is my workout? Bench 30 for 8. Next set 7. Finished workout. |
| Focus (on the page) | Start focusing. Play some music. Stop the music. |
| Study | Quiz me. Answer B. |
| Bring in work | Look at a page and say: save this work to chem |
| Get help | I'm sick. I'm overwhelmed. Replan my week. |

## How it works

`TODAY.md` holds the next eight days in plain words. `MUSE.md` tells the assistant how to use it. A change is a GitHub issue with one sentence per line. The helper carries it out, replies with a comment and closes the issue. Label an issue `keep` if you want the helper to leave it alone.

Your spending is not in `TODAY.md`, but if you ask a money question, the answer is posted as a comment in your private repo.

Your tasks, meals, workouts, supplements and calendar events are in that page, so connect only assistants you trust with them. The helper runs code from the public planner repo, so use a copy you trust. GitHub gives free accounts a monthly allowance of Action minutes, and each change uses about one.
