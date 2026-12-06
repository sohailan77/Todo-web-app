const inputTask = document.querySelector("#input");
const addBtn = document.querySelector("#add-btn");
const taskList = document.querySelector(".tasks-container ul");
const noOfTask = document.querySelector(".total-tasks strong");
const noOfComTask = document.querySelector(".completed-tasks strong");
const emptyMsg = document.querySelector(".empty-state");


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
  }
  const newTask = document.createElement("li");
  newTask.textContent = inputTask.value;
  taskList.append(newTask);
  inputTask.value = "";
  emptyMsg.style.display = "none";
}
