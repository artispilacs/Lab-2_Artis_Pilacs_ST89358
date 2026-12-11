# LVR Flote Maintenance Planner

Web Application Construction, Laboratory Work 2, Variant 10 (To-Do Application).

A standalone React planner for maintenance tasks at demonstration navigation assets. The English interface shows asset names, NTL references, due dates and completion status. All sample names and identifiers are fictional. No operational system or database is connected.

## Local setup

Use Node.js 22.12 or later and npm. In the project folder run

```sh
npm ci
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

Open [the local preview](http://127.0.0.1:4173/) or the address printed by Vite. Press Ctrl+C to stop the server. Use `npm run dev` for development.

## Features

- Select **Add task**, enter a name, choose a navigation asset and set a due date. For a series, choose a repeat interval and the total number of tasks (2–60).
- Select a task name to edit one occurrence. Toggle its checkbox to mark it complete or pending.
- Filter by asset and status. **Overdue** is a subset of **Pending**. The progress bar always covers the entire list.
- Sort by due date or name. Delete a single task with the trash icon. **Undo** restores the latest deletion for six seconds.
- Use the moon or sun icon to switch themes. The responsive layout includes a narrow-screen view.

Tasks and the selected theme are saved in localStorage under `lvr-flote-maintenance.v1`. Each browser profile and origin has independent storage. Clearing site data removes saved tasks. The application does not send records to a server.

## Origin and implementation

This laboratory exercise adapts the [LVR Flote project](https://github.com/artispilacs/lvr-flote). The reference project links scheduled work to navigation assets. Here each dated occurrence is an independent task.

- `planner.js` adapts date validation and calendar-month calculations from `app/lib/schedules.ts`. Supported intervals are 1, 3, 6 and 12 months. Each occurrence uses the original date as its anchor.
- `style.css` adapts the navy, action blue, background and control styles from `app/globals.css`.
- `brand.js` embeds the LVR Flote logo from `public/lvr-logo.png`. `Coast.jsx` contains the lighthouse illustration.
- `main.jsx` implements the React controls, storage and accessible form dialog. `planner.test.js` contains the automated tests.

## Reproducible check

Create three monthly tasks for North Lighthouse starting on 31 January 2027. The dates should be 31 January, 28 February and 31 March. Delete the February task and confirm that the January and March entries remain. Select **Undo** to restore February.

React and React DOM render the interface. Vite builds the production files. Icons come from Lucide React. Fontsource supplies DM Sans and Manrope locally.
