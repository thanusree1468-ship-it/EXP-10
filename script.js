let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

const taskList = document.getElementById("taskList");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById("taskInput");
    if (!input.value.trim()) return;

    tasks.push({ text: input.value, completed: false });
    input.value = "";
    saveTasks();
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function setFilter(filter) {
    currentFilter = filter;
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks
        .filter(task => {
            if (currentFilter === "completed") return task.completed;
            if (currentFilter === "pending") return !task.completed;
            return true;
        })
        .forEach((task, index) => {
            const div = document.createElement("div");
            div.className = "task" + (task.completed ? " completed" : "");
            div.innerHTML = `
                <span onclick="toggleTask(${index})">${task.text}</span>
                <button onclick="deleteTask(${index})">🗑️</button>
            `;
            taskList.appendChild(div);
        });
}

async function fetchData() {
    const apiData = document.getElementById("apiData");
    apiData.innerHTML = "Loading...";

    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/todos/3");
        if (!res.ok) throw new Error("Network error");

        const data = await res.json();
        apiData.innerHTML = `
            <p><strong>Task:</strong> ${data.title}</p>
            <p><strong>Status:</strong> ${data.completed ? "Completed" : "Pending"}</p>
        `;
    } catch (err) {
        apiData.innerHTML = `<p style="color:#ffb3b3;">${err.message}</p>`;
    }
}

renderTasks();