// The tasks array is the single source of truth for the board.
const statuses = ["todo", "doing", "done"];

let tasks = [
  { id: 1, title: "Design homepage", priority: "high", status: "todo" },
  { id: 2, title: "Study HTML basics", priority: "medium", status: "todo" },
  { id: 3, title: "Create wireframe", priority: "low", status: "todo" },
  { id: 4, title: "Build login page", priority: "high", status: "doing" },
  { id: 5, title: "Learn CSS Grid", priority: "medium", status: "doing" },
  { id: 6, title: "Create HTML file", priority: "low", status: "done" },
  { id: 7, title: "Set up project", priority: "medium", status: "done" }
];

const board = document.querySelector("#board");
const form = document.querySelector("#add-task-form");
const titleInput = document.querySelector("#task-title");
const prioritySelect = document.querySelector("#task-priority");
const boardMessage = document.querySelector("#board-message");

const priorityLabels = {
  low: "Low",
  medium: "Medium",
  high: "High"
};

// Build one task card using DOM methods (textContent avoids unsafe HTML insertion).
function createTaskCard(task) {
  const card = document.createElement("article");
  card.className = "task-card";
  card.dataset.id = String(task.id);

  const top = document.createElement("div");
  top.className = "card-top";

  const priority = document.createElement("span");
  priority.className = `priority priority-${task.priority}`;
  priority.textContent = priorityLabels[task.priority];

  const taskNumber = document.createElement("span");
  taskNumber.className = "card-menu";
  taskNumber.setAttribute("aria-hidden", "true");
  taskNumber.textContent = `#${task.id}`;

  top.append(priority, taskNumber);

  const heading = document.createElement("h3");
  heading.textContent = task.title;

  const footer = document.createElement("div");
  footer.className = "card-footer";
  const statusText = document.createElement("span");
  statusText.textContent = "Status";
  const statusValue = document.createElement("strong");
  statusValue.textContent = task.status === "done"
    ? "Completed"
    : task.status === "doing" ? "In progress" : "To do";
  footer.append(statusText, statusValue);

  const actions = document.createElement("div");
  actions.className = "card-actions";
  actions.setAttribute("aria-label", `Actions for ${task.title}`);

  const currentIndex = statuses.indexOf(task.status);

  if (currentIndex > 0) {
    actions.append(createActionButton("← Move left", "move-left", task.id));
  }
  if (currentIndex < statuses.length - 1) {
    actions.append(createActionButton("Move right →", "move-right", task.id));
  }

  actions.append(createActionButton("Delete", "delete", task.id, true));
  card.append(top, heading, footer, actions);
  return card;
}

function createActionButton(label, action, taskId, isDelete = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = isDelete ? "action-button delete-button" : "action-button";
  button.dataset.action = action;
  button.dataset.id = String(taskId);
  button.textContent = label;
  button.setAttribute("aria-label", `${label} task`);
  return button;
}

// Rebuild all columns and counts from the tasks array.
function render() {
  statuses.forEach((status) => {
    const list = document.querySelector(`[data-task-list="${status}"]`);
    const count = document.querySelector(`[data-count-for="${status}"]`);
    const matchingTasks = tasks.filter((task) => task.status === status);

    list.replaceChildren();
    count.textContent = String(matchingTasks.length);

    if (matchingTasks.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "No tasks here yet.";
      list.append(empty);
      return;
    }

    matchingTasks.forEach((task) => list.append(createTaskCard(task)));
  });
}

// Add a task to the To Do column without reloading the page.
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  if (!title) {
    titleInput.setCustomValidity("Please enter a task title.");
    titleInput.reportValidity();
    titleInput.setCustomValidity("");
    titleInput.focus();
    return;
  }

  const newTask = {
    id: Date.now(),
    title,
    priority: prioritySelect.value,
    status: "todo"
  };

  tasks.push(newTask);
  form.reset();
  prioritySelect.value = "medium";
  render();
  titleInput.focus();
  boardMessage.textContent = `Added task: ${title}`;
});

// One delegated click listener handles buttons created by render().
board.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action][data-id]");
  if (!button || !board.contains(button)) return;

  const taskId = Number(button.dataset.id);
  const action = button.dataset.action;
  const task = tasks.find((item) => item.id === taskId);
  if (!task) return;

  if (action === "delete") {
    const shouldDelete = window.confirm(`Delete "${task.title}"?`);
    if (!shouldDelete) return;

    tasks = tasks.filter((item) => item.id !== taskId);
    render();
    boardMessage.textContent = `Deleted task: ${task.title}`;
    return;
  }

  const currentIndex = statuses.indexOf(task.status);
  let nextIndex = currentIndex;

  if (action === "move-left") nextIndex -= 1;
  if (action === "move-right") nextIndex += 1;

  if (nextIndex >= 0 && nextIndex < statuses.length) {
    task.status = statuses[nextIndex];
    render();
    boardMessage.textContent = `Moved ${task.title} to ${statuses[nextIndex]}.`;
  }
});

// Initial board display.
render();
