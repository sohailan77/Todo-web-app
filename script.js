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
const emptyMsg = document.querySelector("#emptyMessage");

const STORAGE_KEY = "todo_tasks_v1";
let currentFilter = "all";

addBtn.addEventListener("click", () => {
  addTask();
});

inputTask.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

function addTask() {
  if (inputTask.value === "") {
    alert("😮Task cannot be empty");
    return;
  } else {
    const newTask = createTaskElement(inputTask.value.trim(), false);
    taskList.append(newTask);
    inputTask.value = "";

    countTask();
    applyFilter();
    saveTasksToStorage();
  }
}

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
    saveTasksToStorage();
  };
}

function deleteTask(newTask) {
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  newTask.append(deleteBtn);
  deleteBtn.onclick = () => {
    newTask.remove();
    countTask();
    applyFilter();
    saveTasksToStorage()
  };
}

clearCompletedBtn.addEventListener("click", () => {
  const completedTask = taskList.querySelectorAll(".completed");

  completedTask.forEach((ComTask) => {
    ComTask.remove();
  });
  countTask();
  applyFilter();
  saveTasksToStorage()
});

function countTask() {
  const totalTask = taskList.querySelectorAll(".task");
  const completedTask = taskList.querySelectorAll(".completed");

  noOfTask.textContent = totalTask.length;
  noOfComTask.textContent = completedTask.length;
}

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
      emptyMsg.textContent = "No tasks yet. Add your first task!";
    } else if (currentFilter === "pending") {
      emptyMsg.textContent = "No pending tasks left!";
    } else if (currentFilter === "completed") {
      emptyMsg.textContent = "No completed tasks yet.";
    }
  } else {
    emptyMsgCont.style.display = "none";
  }
}

addFilter.onclick = () => {
  currentFilter = "all";
  applyFilter();
};
pendingFilter.onclick = () => {
  currentFilter = "pending";
  applyFilter();
};
completedFilter.onclick = () => {
  currentFilter = "completed";
  applyFilter();
};

function saveTasksToStorage() {
  const tasks = [];

  taskList.querySelectorAll(".task").forEach((task) => {
    const text = task.querySelector(".task-text").textContent;
    const completed = task.classList.contains("completed");
    tasks.push({ text, completed });
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasksFromStorage() {
  const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

  savedTasks.forEach((item) => {
    const taskEl = createTaskElement(item.text, item.completed);
    taskList.append(taskEl);
  });

  countTask();
  applyFilter();
}

loadTasksFromStorage();