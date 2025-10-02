const taskList = [];
const taskForm = document.getElementById("addTaskForm");
taskForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const taskTitle = formData.get("title");
  const taskDescription = formData.get("description");
  const taskDate = formData.get("date");

  const newTask = {
    title: taskTitle,
    description: taskDescription,
    date: taskDate,
    completed: false
  };

  taskList.push(newTask);
  localStorage.setItem("tasks", JSON.stringify(taskList));

  renderList();
  taskForm.reset(); 
});

function renderList() {
  const taskListDisplay = document.getElementById("addTaskList");
  taskListDisplay.innerHTML = "";

  taskList.forEach((taskItem, index) => {
    const li = document.createElement("li");

    const taskContainer = document.createElement("div");
    taskContainer.classList.add("task");

    const detailsEl = document.createElement("details");
    const summaryEl = document.createElement("summary");
    summaryEl.innerText = `${taskItem.title} (Created: ${taskItem.date})`;
    detailsEl.appendChild(summaryEl);

    const desc = document.createElement("p");
    desc.innerText = taskItem.description;
    detailsEl.appendChild(desc);

    taskContainer.appendChild(detailsEl);


    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("confirm");
    editBtn.addEventListener("click", function() {
      document.querySelector("[name=title]").value = taskItem.title;
      document.querySelector("[name=description]").value = taskItem.description;
      document.querySelector("[name=date]").value = taskItem.date;
      taskList.splice(index, 1);
      renderList();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete");
    deleteBtn.addEventListener("click", function() {
      taskList.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(taskList));
      renderList();
    });

    const completeBtn = document.createElement("button");
    completeBtn.innerText = "Complete";
    completeBtn.classList.add("confirm");
    completeBtn.addEventListener("click", function() {
      taskList.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(taskList));
      renderList();
    });

    taskContainer.appendChild(editBtn);
    taskContainer.appendChild(deleteBtn);
    taskContainer.appendChild(completeBtn);

    li.appendChild(taskContainer);
    taskListDisplay.appendChild(li);
  });
}

window.addEventListener("DOMContentLoaded", function() {
  const storedTasks = localStorage.getItem("tasks");
  if (storedTasks) {
    taskList.push(...JSON.parse(storedTasks));
    renderList();
  }
});

// Append new details into newTaskItem -->
// Modify code to put more into the objects than what was given
// Update foreach loop to include the index. Look at edit and delete examples
// Get the rest of the interface in place. Show edit and delete buttons, hook up event listeners. Look up in edit and delete examples.
//Add in callbacks. Check code examples. then hook up event listeners for callbacks. Delete will delete, edit will manipulate the form
// Add in the local storage component 
// add styling requirements in canvas