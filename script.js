const inputTask = document.querySelector("#input");
const addBtn = document.querySelector("#add-btn");
const taskList = document.querySelector(".tasks-container ul");
const noOfTask = document.querySelector(".total-tasks strong");
const noOfComTask = document.querySelector(".completed-tasks strong");
const emptyMsg = document.querySelector(".empty-state");
const clearCompletedBtn = document.querySelector("#clear-btn");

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
    newTask.className = "task";

    const taskText = document.createElement("span");
    taskText.className = "task-text";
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
