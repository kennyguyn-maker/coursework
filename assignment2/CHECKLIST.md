# Verification checklist

Follow these steps in a browser after `npm install` and `npm run dev`. Open http://localhost:5173. Expected results are taken from the requirements contract.

## Tasks

- [ ] **1. See the list.** The page loads and shows a single list of tasks (or the empty message on a fresh database).
- [ ] **2. Add a task.** Type "Write notes" and click **Add task**. It appears in the list as active (no tick).
- [ ] **3. New tasks start active.** Confirm the new task is counted under **Active**, not **Completed**.
- [ ] **4. Rename.** Click **Rename** on the task, change the title, click **Save**. The list shows the new title.
- [ ] **5. Complete and reactivate.** Tick the checkbox; the task moves to the **Completed** filter. Untick it; it returns to **Active**.
- [ ] **6. Delete.** Click the × button on a task. It disappears and does not come back after a refresh.
- [ ] **7. Filters without reload.** Switch between **All**, **Active** and **Completed** several times. The page does not reload and the counts match the visible tasks.

## Validation and failures

- [ ] **8. Blank title.** Click **Add task** with an empty field. A message appears, no task is added, and the list is unchanged.
- [ ] **9. Whitespace title.** Enter only spaces and click **Add task**. The same message appears and nothing is added.
- [ ] **10. Save failure keeps state.** With the app open, stop Express (Ctrl-C in the `api` process). Try to rename a task or tick a checkbox. An error message appears, the last saved title and status stay visible, then restart Express.
- [ ] **11. Dismiss message.** Click × on the error banner; it closes and the list remains usable.

## Persistence

- [ ] **12. Refresh.** Reload the browser. Titles and completion states are unchanged.
- [ ] **13. Restart the server.** Stop and restart Express, then reload. Saved tasks are still present; deleted tasks are gone.

## Layout and build

- [ ] **14. Narrow screen.** Resize the browser to about 390px wide (or use a phone emulator). Text is readable, the add form and filter tabs fit, and there is no horizontal scrolling.
- [ ] **15. Empty state.** On a fresh database (or when a filter has no tasks), a short message is shown instead of a blank area.
- [ ] **16. Build.** `npm run build` completes with no errors.
- [ ] **17. Automated checks.** `npm test` passes all API contract tests.

## Record results

For the report, note the expected and actual result of each check. If a check fails, write down the steps to reproduce it, give them to the agent, review the fix, and repeat the check.
