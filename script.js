const inputTask = document.querySelector("#input");
const addBtn = document.querySelector("#add-btn");
const taskList = document.querySelector(".tasks-container ul");
const noOfTask = document.querySelector(".total-tasks strong");
const noOfComTask = document.querySelector(".completed-tasks strong");
const emptyMsg = document.querySelector(".empty-state");
const clearCompletedBtn = document.querySelector("#clear-btn");
const addFilter = document.querySelector(".add-filter");
const pendingFilter = document.querySelector(".pending-filter");
const completedFilter = document.querySelector(".completed-filter");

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
    const newTask = document.createElement("li");
    const taskText = document.createElement("span");

    newTask.classList.add("task", "pending");
    taskText.classList.add("task-text");

    taskText.textContent = inputTask.value;

    newTask.append(taskText);
    taskList.append(newTask);
    inputTask.value = "";
    checkTask(newTask);
    deleteTask(newTask);
    countTask();
  }
}

function countTask() {
  const totalTask = taskList.querySelectorAll(".task");
  const completedTask = taskList.querySelectorAll(".completed");

  noOfTask.textContent = totalTask.length;
  noOfComTask.textContent = completedTask.length;
  emptyMsg.style.display = totalTask.length === 0 ? "block" : "none";
}

function checkTask(newTask) {
  const checkBox = document.createElement("input");
  checkBox.type = "checkbox";
  newTask.prepend(checkBox);
  checkBox.onchange = () => {
    newTask.classList.toggle("completed");
    newTask.classList.toggle("pending");
    countTask();
  };
}

function deleteTask(newTask) {
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  newTask.append(deleteBtn);
  deleteBtn.onclick = () => {
    newTask.remove();
    countTask();
  };
}

clearCompletedBtn.addEventListener("click", () => {
  const completedTask = taskList.querySelectorAll(".completed");

  completedTask.forEach((ComTask) => {
    ComTask.remove();
  });
  countTask();
});

let currentFilter = "all";

function applyFilter() {
  const tasks = taskList.querySelectorAll(".task");
  tasks.forEach((task) => {
    if (currentFilter === "all") {
      task.style.display = "";
    } else if (currentFilter === "pending") {
      task.style.display = task.classList.contains("pending") ? "" : "none";
    } else if (currentFilter === "completed") {
      task.style.display = task.classList.contains("completed") ? "" : "none";
    }
  });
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
