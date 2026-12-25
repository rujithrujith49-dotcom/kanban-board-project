# TaskFlow - Week 2 Kanban Board

An interactive Kanban board built with HTML, CSS, and vanilla JavaScript.

## Features

- Add tasks with a title and priority
- Reject empty task titles
- Move tasks between To Do, In Progress, and Done
- Move tasks left and right using the card buttons
- Delete tasks after confirmation
- Automatically update task counts
- Render every column from a JavaScript array
- Use event delegation for dynamically created task buttons
- Responsive layout for desktop, tablet, and mobile

## Technologies

- HTML5
- CSS3 (CSS Grid, Flexbox, CSS variables, media queries)
- Vanilla JavaScript (arrays, objects, DOM methods, event listeners, event delegation)

## Run the project

1. Download or clone this repository.
2. Open the folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the Live Server extension.
4. Add, move, and delete tasks to test the board.

No installation or build tools are required.

## Project structure

- `index.html` - semantic page structure and board columns
- `style.css` - board layout, task card styles, and responsive design
- `script.js` - task data, render function, add/move/delete actions

## How it works

The `tasks` array in `script.js` is the single source of truth. The `render()` function clears and rebuilds the three columns from that array and updates each task count. A single click listener on the board uses event delegation to handle move and delete buttons.

Tasks are stored in memory only. Refreshing the page resets the board to its sample tasks; persistent storage can be added in a future version.

## GitHub

```bash
git init
git add .
git commit -m "Add JavaScript task management to Kanban board"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your own repository URL.

## Author

Your Name
