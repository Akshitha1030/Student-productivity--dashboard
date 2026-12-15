
// Get HTML elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const productivity = document.getElementById("productivity");

// Load saved tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "No tasks yet. Add your first task!";
        taskList.appendChild(message);
    }

    tasks.forEach(function(task) {

        const taskItem = document.createElement("div");
        taskItem.className = "task-item";

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        const taskName = document.createElement("span");
        taskName.textContent = task.name;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        // Complete button
        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Done";
        completeButton.className = "complete-btn";

        completeButton.addEventListener("click", function() {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(function(t) {
                return t.id !== task.id;
            });

            saveTasks();
            displayTasks();
        });

        actions.appendChild(completeButton);
        actions.appendChild(deleteButton);

        taskItem.appendChild(taskName);
        taskItem.appendChild(actions);

        taskList.appendChild(taskItem);
    });

    updateStatistics();
}

// Add new task
taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        return;
    }

    const newTask = {
        id: Date.now() + Math.random(),
        name: taskName,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";

    displayTasks();
});

// Update dashboard statistics
function updateStatistics() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    productivity.textContent = percentage + "%";
}

// Show saved tasks when page loads
displayTasks();

// Pomodoro Focus Timer

let timeLeft = 25 * 60;
let timerInterval = null;
let currentMinutes = 25;
let currentMode = "Focus Time";

const timerDisplay = document.getElementById("timerDisplay");
const timerMode = document.getElementById("timerMode");

// Display timer
function updateTimerDisplay() {

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

// Select timer mode
function setTimer(minutes, mode) {

    clearInterval(timerInterval);
    timerInterval = null;

    currentMinutes = minutes;
    currentMode = mode;
    timeLeft = minutes * 60;

    timerMode.textContent = mode;

    updateTimerDisplay();
}

// Start timer
function startTimer() {

    if (timerInterval !== null) return;

    if (timeLeft <= 0) return;

    timerInterval = setInterval(function() {

        if (timeLeft > 0) {

            timeLeft--;
            updateTimerDisplay();

        } else {

            clearInterval(timerInterval);
            timerInterval = null;

            alert(currentMode + " completed! Great job!");

        }

    }, 1000);
}

// Pause timer
function pauseTimer() {

    clearInterval(timerInterval);
    timerInterval = null;
}

// Reset timer
function resetTimer() {

    pauseTimer();

    timeLeft = currentMinutes * 60;

    updateTimerDisplay();
}

// Initial display
updateTimerDisplay();

// SUBJECT TRACKER

const subjectForm = document.getElementById("subjectForm");
const subjectName = document.getElementById("subjectName");
const targetHours = document.getElementById("targetHours");
const subjectList = document.getElementById("subjectList");

// Load saved subjects
let subjects = JSON.parse(localStorage.getItem("subjects")) || [];

// Save subjects
function saveSubjects() {
    localStorage.setItem("subjects", JSON.stringify(subjects));
}

// Display subjects
function displaySubjects() {

    subjectList.innerHTML = "";

    if (subjects.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "No subjects added yet. Add your first subject!";
        subjectList.appendChild(message);
    }

    subjects.forEach(function(subject) {

        const card = document.createElement("div");
        card.className = "subject-card";

        const header = document.createElement("div");
        header.className = "subject-header";

        const heading = document.createElement("h3");
        heading.textContent = subject.name;

        const percentage = Math.min(
            100,
            Math.round((subject.studied / subject.target) * 100)
        );

        const progressText = document.createElement("span");
        progressText.textContent = percentage + "%";

        header.appendChild(heading);
        header.appendChild(progressText);

        const hours = document.createElement("p");
        hours.className = "subject-hours";
        hours.textContent =
            subject.studied + " / " + subject.target + " hours completed";

        const progress = document.createElement("div");
        progress.className = "subject-progress";

        const fill = document.createElement("div");
        fill.style.width = percentage + "%";

        progress.appendChild(fill);

        const actions = document.createElement("div");
        actions.className = "subject-actions";

        // Add one study hour
        const addHour = document.createElement("button");
        addHour.textContent = "+ 1 Study Hour";

        addHour.addEventListener("click", function() {

            subject.studied = Math.round(
                (subject.studied + 1) * 10
            ) / 10;

            saveSubjects();
            displaySubjects();
        });

        // Delete subject
        const deleteSubject = document.createElement("button");
        deleteSubject.textContent = "Delete";
        deleteSubject.className = "subject-delete";

        deleteSubject.addEventListener("click", function() {

            subjects = subjects.filter(function(s) {
                return s.id !== subject.id;
            });

            saveSubjects();
            displaySubjects();
        });

        actions.appendChild(addHour);
        actions.appendChild(deleteSubject);

        card.appendChild(header);
        card.appendChild(hours);
        card.appendChild(progress);
        card.appendChild(actions);

        subjectList.appendChild(card);
    });
}

// Add new subject
subjectForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = subjectName.value.trim();
    const target = Number(targetHours.value);

    if (!name || !Number.isFinite(target) ||
        !Number.isInteger(target) || target <= 0 || target > 1000) {
        alert("Enter a valid subject name and target hours.");
        return;
    }

    const newSubject = {
        id: Date.now() + Math.random(),
        name: name,
        target: target,
        studied: 0
    };

    subjects.push(newSubject);

    saveSubjects();

    subjectForm.reset();

    displaySubjects();
});

// Initial display
displaySubjects();

