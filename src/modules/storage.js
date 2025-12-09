const STORAGE_KEY = 'schoolTaskList';

export function loadTasksFromStorage() {
  const savedTasks = localStorage.getItem(STORAGE_KEY);
  let tasks = [];
  let counter = 1;

  if (savedTasks) {
    tasks = JSON.parse(savedTasks);
    if (tasks.length > 0) {
      counter = Math.max(...tasks.map(task => task.id)) + 1;
    }
  }

  return { tasks, counter };
}

export function saveTasksToStorage(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function clearStorage() {
  localStorage.removeItem(STORAGE_KEY);
}