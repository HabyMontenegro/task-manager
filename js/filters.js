export function filterTasks(tasks, filter) {
    if (filter === "pending") return tasks.filter(t => !t.completed);
    if (filter === "completed") return tasks.filter(t => t.completed);
    return tasks;
}
