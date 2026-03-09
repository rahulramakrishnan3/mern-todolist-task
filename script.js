const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");


function createTaskElement(taskText) {
  const li = document.createElement("li");
  li.className =
    "list-group-item d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center";

  const textSpan = document.createElement("span");
  textSpan.className = "task-text";
  textSpan.textContent = taskText;

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "btn btn-sm btn-outline-success";
  toggleBtn.textContent = "Complete";

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "btn btn-sm btn-outline-warning";
  editBtn.textContent = "Edit";

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn btn-sm btn-outline-danger";
  deleteBtn.textContent = "Delete";

  toggleBtn.addEventListener("click", () => {
    textSpan.classList.toggle("completed");
  });

  editBtn.addEventListener("click", () => {
    const updatedText = prompt("Edit your task:", textSpan.textContent);
    if (updatedText !== null && updatedText.trim() !== "") {
      textSpan.textContent = updatedText.trim();
    }
  });

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  actions.append(toggleBtn, editBtn, deleteBtn);
  li.append(textSpan, actions);
  return li;
}

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  const taskItem = createTaskElement(taskText);
  taskList.appendChild(taskItem);
  taskInput.value = "";
  taskInput.focus();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask();
});
