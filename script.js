// Get HTML elements

const taskForm = document.getElementById("taskForm");
const taskName = document.getElementById("taskName");
const taskDate = document.getElementById("taskDate");
const taskPriority = document.getElementById("taskPriority");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
// Add a new task

taskForm.addEventListener("submit", function(event) {

event.preventDefault();

const task = {
    name: taskName.value,
    date: taskDate.value,
    priority: taskPriority.value,
    completed: false
};

tasks.push(task);

displayTasks();

taskForm.reset();
});

// Display tasks

function displayTasks() {

taskList.innerHTML = "";

tasks.forEach(function(task, index) {

    const taskElement = document.createElement("div");

    taskElement.className = "task";

    const taskInfo = document.createElement("span");

    taskInfo.textContent =
        task.name + " | " +
        task.date + " | " +
        task.priority;

    if (task.completed) {
        taskInfo.style.textDecoration = "line-through";
    }

    const completeButton = document.createElement("button");

    completeButton.textContent =
        task.completed ? "Undo" : "Complete";

    completeButton.addEventListener("click", function() {

        task.completed = !task.completed;

        displayTasks();

    });

    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function() {

        tasks.splice(index, 1);

        displayTasks();

    });

    taskElement.appendChild(taskInfo);
    taskElement.appendChild(completeButton);
    taskElement.appendChild(deleteButton);

    taskList.appendChild(taskElement);

});

localStorage.setItem("tasks", JSON.stringify(tasks));}

// Update dashboard numbers

function updateDashboard() {

const completed = tasks.filter(function(task) {
    return task.completed;
}).length;

document.getElementById("totalTasks").textContent = tasks.length;

document.getElementById("completedTasks").textContent = completed;

document.getElementById("pendingTasks").textContent =
    tasks.length - completed;
}