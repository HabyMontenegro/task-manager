import { getTasks, saveTasks } from "./storage.js";
import { renderTasks } from "./ui.js";
import { filterTasks } from "./filters.js";

let tasks = getTasks();
let currentFilter = "all";

function init() {
    const form = document.getElementById("task-form");
    const input = document.getElementById("task-input");
    const filters = document.querySelectorAll(".filter");
    const themeToggle = document.getElementById("theme-toggle");

    updateUI();

    form.addEventListener("submit", e => {
        e.preventDefault();

        tasks.push({
            text: input.value,
            completed: false
        });

        saveTasks(tasks);
        input.value = "";
        updateUI();
    });

    filters.forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelector(".filter.active").classList.remove("active");
            btn.classList.add("active");
            currentFilter = btn.dataset.filter;
            updateUI();
        });
    });

    themeToggle.addEventListener("click", () => {
        const html = document.documentElement;
        const theme = html.getAttribute("data-theme");
        html.setAttribute("data-theme", theme === "light" ? "dark" : "light");
    });
}

function updateUI() {
    const filtered = filterTasks(tasks, currentFilter);
    renderTasks(filtered, deleteTask, toggleTask);
    updateCounter();
    toggleEmpty(filtered);
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks(tasks);
    updateUI();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks(tasks);
    updateUI();
}

function updateCounter() {
    document.getElementById("task-count").textContent =
        `${tasks.length} tarea(s)`;
}

function toggleEmpty(list) {
    const empty = document.getElementById("empty-state");
    empty.classList.toggle("hidden", list.length !== 0);
}

init();
