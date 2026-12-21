const inputTask = document.querySelector("#input");
const addBtn = document.querySelector("#add-btn");
const taskList = document.querySelector(".tasks-container ul");
const noOfTask = document.querySelector(".total-tasks strong");
const noOfComTask = document.querySelector(".completed-tasks strong");
const emptyMsgCont = document.querySelector(".empty-state");
const clearCompletedBtn = document.querySelector("#clear-btn");
const addFilter = document.querySelector(".add-filter");
const pendingFilter = document.querySelector(".pending-filter");
const completedFilter = document.querySelector(".completed-filter");
const filterBtns = document.querySelectorAll(".filter-btn");
const emptyMsg = document.querySelector("#emptyMessage");
const emptyIcon = document.querySelector("#emptyIcon");

const STORAGE_KEY = "todo_tasks_v1";
let currentFilter = "all";

// Add task on button click or Enter key
addBtn.addEventListener("click", () => {
  addTask();
});

inputTask.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

// Validate input and add a new task to the list
function addTask() {
  if (inputTask.value.trim() === "") {
    inputTask.classList.remove("input-error");

    void inputTask.offsetWidth;

    inputTask.classList.add("input-error");

    inputTask.addEventListener(
      "input",
      () => {
        inputTask.classList.remove("input-error");
      },
      { once: true },
    );

    return;
  }

  const newTask = createTaskElement(inputTask.value.trim(), false);
  taskList.append(newTask);
  inputTask.value = "";

  countTask();
  applyFilter();
  animateTasks();
  saveTasksToStorage();
}

// Build a task list item with text, checkbox, and delete button
function createTaskElement(text, isCompleted = false) {
  const newTask = document.createElement("li");
  const taskText = document.createElement("span");

  newTask.classList.add("task", isCompleted ? "completed" : "pending");
  taskText.classList.add("task-text");
  taskText.textContent = text;

  newTask.append(taskText);
  checkTask(newTask, isCompleted);
  deleteTask(newTask);

  return newTask;
}

// Toggle task between pending and completed when checkbox changes
function checkTask(newTask, isCompleted = false) {
  const checkBox = document.createElement("input");
  checkBox.type = "checkbox";
  checkBox.checked = isCompleted;
  newTask.prepend(checkBox);

  checkBox.onchange = () => {
    newTask.classList.toggle("completed");
    newTask.classList.toggle("pending");
    countTask();
    applyFilter();
    animateTasks();
    saveTasksToStorage();
  };
}

// Remove a single task when Delete is clicked
function deleteTask(newTask) {
  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = `<i class="fa-solid fa-xmark"></i>`;
  newTask.append(deleteBtn);
  deleteBtn.onclick = () => {
    newTask.remove();
    countTask();
    applyFilter();
    animateTasks();
    saveTasksToStorage();
  };
}

// Replay task animation on add, delete, check/uncheck, or filter changes
function animateTasks() {
  taskList.querySelectorAll(".task").forEach((task) => {
    task.classList.remove("task");
    void task.offsetWidth;
    task.classList.add("task");
  });
}

// Remove all completed tasks at once
clearCompletedBtn.addEventListener("click", () => {
  const completedTask = taskList.querySelectorAll(".completed");

  completedTask.forEach((ComTask) => {
    ComTask.remove();
  });
  countTask();
  applyFilter();
  saveTasksToStorage();
});

// Update total and completed task counters
function countTask() {
  const totalTask = taskList.querySelectorAll(".task");
  const completedTask = taskList.querySelectorAll(".completed");

  noOfTask.textContent = totalTask.length;
  noOfComTask.textContent = completedTask.length;

  clearCompletedBtn.disabled = completedTask.length === 0;
}

// Show/hide tasks by active filter and update empty state message
function applyFilter() {
  const tasks = taskList.querySelectorAll(".task");
  let visibleCount = 0;

  tasks.forEach((task) => {
    if (currentFilter === "all") {
      task.style.display = "";
      visibleCount++;
    } else if (currentFilter === "pending") {
      const show = task.classList.contains("pending");
      task.style.display = show ? "" : "none";
      if (show) visibleCount++;
    } else if (currentFilter === "completed") {
      const show = task.classList.contains("completed");
      task.style.display = show ? "" : "none";
      if (show) visibleCount++;
    }
  });

  if (visibleCount === 0) {
    emptyMsgCont.style.display = "";
    if (tasks.length === 0) {
      emptyIcon.className = "fa-solid fa-wand-magic-sparkles";
      emptyMsg.textContent = "No tasks yet. Add your first task!";
    } else if (currentFilter === "pending") {
      emptyIcon.className = "fa-regular fa-circle-check";
      emptyMsg.textContent = "No pending tasks left!";
    } else if (currentFilter === "completed") {
      emptyIcon.className = "fa-regular fa-clipboard";
      emptyMsg.textContent = "No completed tasks yet.";
    }
  } else {
    emptyMsgCont.style.display = "none";
  }
}

// Switch active filter tab
addFilter.onclick = () => {
  currentFilter = "all";
  setActiveTab(addFilter);
  applyFilter();
};
pendingFilter.onclick = () => {
  currentFilter = "pending";
  setActiveTab(pendingFilter);
  applyFilter();
};
completedFilter.onclick = () => {
  currentFilter = "completed";
  setActiveTab(completedFilter);
  applyFilter();
};

// Remove active class from all tabs and add it to the clicked tab
function setActiveTab(clickedBtn) {
  filterBtns.forEach((btn) => btn.classList.remove("active"));
  clickedBtn.classList.add("active");
}

// Save current tasks to localStorage
function saveTasksToStorage() {
  const tasks = [];

  taskList.querySelectorAll(".task").forEach((task) => {
    const text = task.querySelector(".task-text").textContent;
    const completed = task.classList.contains("completed");
    tasks.push({ text, completed });
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Restore saved tasks from localStorage on page load
function loadTasksFromStorage() {
  const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

  savedTasks.forEach((item) => {
    const taskEl = createTaskElement(item.text, item.completed);
    taskList.append(taskEl);
  });

  countTask();
  applyFilter();
}

// Initial load when the page opens
loadTasksFromStorage();
