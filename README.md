# My Study Planner

Laboratory Work 2, Web Application Development Tools  
Variant 10 — To-Do Application

My Study Planner is an English-language React application for tracking coursework. It runs in a browser without a backend, account or API key.

## Run locally

Use Node.js 22.12 or later and npm. From the project folder, run the following commands.

```sh
npm ci
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

Open [the local preview](http://127.0.0.1:4173/) or the URL printed by Vite if the port is occupied. Press Ctrl+C in the terminal to stop it. For development with live reload, use `npm run dev`.

## Using the planner

- Choose **Add task**, enter a name, select a subject and optionally set a due date. Select a task name to edit it.
- Select the circle beside a task to change its completion status. The progress bar shows the percentage completed across the full list.
- Combine **Pending** or **Completed** with a subject. Use the sort menu to order by name or due date. Undated tasks come last in date order.
- Use the trash icon to delete one task. **Undo** restores the latest deletion for six seconds.
- Use the moon or sun icon to change the theme.

Five editable examples appear on first use. Tasks and the theme are stored in localStorage under `my-study-planner.v1`. Deleting all tasks leaves the list empty after a reload. Browser profiles, devices, hosts and ports use separate storage. Clearing site data removes saved tasks. The application does not send task data to a server.

## Implementation and tests

- `main.jsx` contains React components, form validation, storage and event handlers.
- `planner.js` contains task updates, filtering, sorting, date handling and progress calculations.
- `planner.test.js` uses the Node.js test runner. Run `npm test` to check the task logic.
- `Buddy.jsx`, `mark.svg` and `style.css` provide the illustration, logo and responsive layout.

To repeat the deletion check, start with an empty list. Add **Read notes**, **Write outline** and **Submit report** in that order. Delete **Write outline**. The list should contain **Submit report** and **Read notes** after a reload.

## Dependencies

React and React DOM render the interface. Vite builds the production files in `dist`. Lucide React provides icons. Fontsource packages supply DM Sans and Manrope locally. The lockfile records the installed versions.
