const taskInput = document.querySelector(".task-input input");
const addButton = document.querySelector(".task-input button");
const taskList = document.querySelector(".task-list");
const totalTasks = document.querySelector(".total-tasks");
const completedTasks = document.querySelector(".completed-tasks");
const filterButtons = document.querySelectorAll(".filter-buttons button");
const clearCompleted = document.querySelector(".clear-completed");
let currentFilter = "All";
const taskCategory = document.querySelector(".task-category");

function addDeleteEvent(button) {
    button.addEventListener("click", () => {
        button.parentElement.remove();
        updateTaskCounter();
        applyCurrentFilter();
        savedTasks();
    });
};

function addCheckboxEvent(checkbox) {
    checkbox.addEventListener("change", () => {
        const task = checkbox.closest(".task");
        task.classList.toggle("task-completed", checkbox.checked);
        updateTaskCounter();
        applyCurrentFilter();
        savedTasks();
    });
};

const deleteButtons = document.querySelectorAll(".delete-btn");
deleteButtons.forEach((button) => {
    addDeleteEvent(button)
});

const checkboxes = document.querySelectorAll(".task input[type='checkbox']");
checkboxes.forEach((checkbox) => {
    addCheckboxEvent(checkbox);
});

function createTask(text, category, completed = false,  createdAt = new Date().toLocaleString()) {
    const task = document.createElement("article");
    const taskCategoryName = category;

    task.className = "task";

    task.innerHTML = `
    <div class="task-left">
        <input type="checkbox">
        <div class="task-info">
        <label>${text}</label>
        <small class="task-date">${createdAt}</small>
        </div>
        <span class="badge ${category}">
            ${taskCategoryName.charAt(0).toUpperCase() + category.slice(1)}
        </span>
    </div>

    <button class="delete-btn">
        <i class="fa-solid fa-trash"></i>
    </button>
    `;

    taskList.appendChild(task);

    const deleteButton = task.querySelector(".delete-btn");
    addDeleteEvent(deleteButton);

    const checkbox = task.querySelector("input[type='checkbox']");
    addCheckboxEvent(checkbox);

    if (completed) {
        checkbox.checked = true;
        checkbox.dispatchEvent(new Event("change"));
    }

    const label = task.querySelector("label");

    label.addEventListener("click", () => {
        checkbox.click();
    });

    taskInput.value = "";
    taskCategory.value = "study";

    updateTaskCounter();
}

addButton.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if(taskText == "") {
        return;
    }
    createTask(taskText, taskCategory.value);
    savedTasks();
});

clearCompleted.addEventListener("click", () => {
        const completedTasks = document.querySelectorAll(".task.task-completed");
        completedTasks.forEach((task) => {
            task.classList.add("task-removing");
            setTimeout(() => {
                task.remove();
                updateTaskCounter();
                applyCurrentFilter();
                savedTasks();
            }, 350);
        });
      });

function hideTask(task) {
    task.classList.add("task-hidden");
    setTimeout(() => {
        task.style.display = "none";
    }, 350);
}

function showTask(task) {
    task.style.display = "flex";
    requestAnimationFrame(() => {
        task.classList.remove("task-hidden");
    });
}

function applyCurrentFilter() {
    const tasks = document.querySelectorAll(".task");
    tasks.forEach((task) => {
        if (currentFilter === "All") {
            showTask(task);
        }
        if (currentFilter === "Active") {
            if(task.classList.contains("task-completed")) {
                hideTask(task);
            } else {
                showTask(task);
            }
        }
        if (currentFilter === "Completed") {
            if (task.classList.contains("task-completed")) {
                showTask(task);
            } else {
                hideTask(task);
            }
        }
    });
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        currentFilter = button.textContent;
        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });
        button.classList.add("active");
        applyCurrentFilter();
    });
});

taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addButton.click();
    };
});

function updateTaskCounter() {
    const tasks = document.querySelectorAll(".task");
    const completed = document.querySelectorAll(".task.task-completed");
    totalTasks.textContent = tasks.length;
    completedTasks.textContent = completed.length;
};

function savedTasks() {
    const tasks = document.querySelectorAll(".task");
    const taskArray = [];
    const createdAt = task.querySelector(".task-date").textContent;
    tasks.forEach((task) => {
        const text = task.querySelector("label").textContent;
        const completed = task.classList.contains("task-completed");
        const badge = task.querySelector(".badge");
        const category = badge.classList[1];
        taskArray.push ({
            text,
            completed,
            category,
            createdAt
        });
    })
    const taskJSON = JSON.stringify(taskArray);
    localStorage.setItem("tasks", taskJSON);
}

function loadTasks() {
    taskList.innerHTML = "";
    const savedTasks = localStorage.getItem("tasks");
    if (!savedTasks) {
        createTask("Learn JavaScript", "study");
        createTask("Go to the gym", "health");
        createTask("Build a portfolio website", "important");
        createTask("Read a book", "personal")
        return;
    }
    const taskArray = JSON.parse(savedTasks);
    taskArray.forEach((task) => {
        createTask(task.text, task.category, task.completed), task.createdAt;
    });
}
loadTasks();
updateTaskCounter();
