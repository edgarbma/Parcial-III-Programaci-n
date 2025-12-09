import { 
  loadTasksFromStorage, 
  saveTasksToStorage 
} from './storage.js';

import { 
  validateTask,
  setupDateValidation 
} from './validation.js';

import {
  updateTaskStats,
  displayTaskTable,
  resetForm,
  setupEventListeners,
  getFormElements
} from './ui.js';

//Estado global de la aplicación
let taskArray = [];
let taskCounter = 1;
let editingTaskId = null;

//Exportar funciones públicas
export function getTaskArray() {
  return taskArray;
}

export function getEditingTaskId() {
  return editingTaskId;
}

export function setEditingTaskId(id) {
  editingTaskId = id;
}

export function getTaskCounter() {
  return taskCounter;
}

export function setTaskCounter(counter) {
  taskCounter = counter;
}

//Funciones de gestión de tareas
export function addNewTask(subject, activity, dueDate) {
  if (!validateTask(subject, activity, dueDate)) {
    return false;
  }

  const newTask = {
    id: taskCounter++,
    subject: subject.trim(),
    activity: activity.trim(),
    dueDate: dueDate,
    completed: false,
    createdAt: new Date().toISOString()
  };

  taskArray.push(newTask);
  saveTasksToStorage(taskArray);
  updateTaskStats(taskArray);
  displayTaskTable(taskArray, editingTaskId);
  
  return true;
}

export function toggleTaskStatus(taskId) {
  const taskIndex = taskArray.findIndex(task => task.id === taskId);
  
  if (taskIndex !== -1) {
    taskArray[taskIndex].completed = !taskArray[taskIndex].completed;
    saveTasksToStorage(taskArray);
    updateTaskStats(taskArray);
    displayTaskTable(taskArray, editingTaskId);
  }
}

export function enableTaskEditing(taskId) {
  editingTaskId = taskId;
  displayTaskTable(taskArray, editingTaskId);
}

export function saveTaskChanges(taskId, subject, activity, dueDate) {
  if (!validateTask(subject, activity, dueDate)) {
    return false;
  }

  const taskIndex = taskArray.findIndex(task => task.id === taskId);
  
  if (taskIndex !== -1) {
    taskArray[taskIndex].subject = subject.trim();
    taskArray[taskIndex].activity = activity.trim();
    taskArray[taskIndex].dueDate = dueDate;
    saveTasksToStorage(taskArray);
    editingTaskId = null;
    displayTaskTable(taskArray, editingTaskId);
    return true;
  }
  
  return false;
}

export function cancelTaskEditing() {
  editingTaskId = null;
  displayTaskTable(taskArray, editingTaskId);
}

export function deleteTask(taskId) {
  taskArray = taskArray.filter(task => task.id !== taskId);
  saveTasksToStorage(taskArray);
  updateTaskStats(taskArray);
  displayTaskTable(taskArray, editingTaskId);
}

//Inicializar la aplicación
export function initApp() {
  //Cargar datos
  const savedData = loadTasksFromStorage();
  taskArray = savedData.tasks;
  taskCounter = savedData.counter;
  
  //Configurar UI
  setupDateValidation();
  updateTaskStats(taskArray);
  displayTaskTable(taskArray, editingTaskId);
  resetForm();
  
  //Configurar event listeners
  const elements = getFormElements();
  setupEventListeners(elements, {
    addNewTask,
    toggleTaskStatus,
    enableTaskEditing,
    saveTaskChanges,
    cancelTaskEditing,
    deleteTask,
    getTaskArray,
    getEditingTaskId
  });
}