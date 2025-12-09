import { formatDate } from '../utils/dateFormatter.js';

//Obtener elementos del DOM
export function getFormElements() {
  return {
    taskForm: document.getElementById('taskForm'),
    subjectInput: document.getElementById('subjectInput'),
    activityInput: document.getElementById('activityInput'),
    dueDateInput: document.getElementById('dueDateInput'),
    addTaskButton: document.getElementById('addTaskButton'),
    taskTableBody: document.getElementById('taskTableBody'),
    totalTasks: document.getElementById('totalTasks'),
    pendingTasks: document.getElementById('pendingTasks'),
    completedTasks: document.getElementById('completedTasks')
  };
}

//Actualizar estadísticas
export function updateTaskStats(tasks) {
  const totalTaskCount = tasks.length;
  const completedTaskCount = tasks.filter(task => task.completed).length;
  const pendingTaskCount = totalTaskCount - completedTaskCount;

  const elements = getFormElements();
  
  if (elements.totalTasks) elements.totalTasks.textContent = totalTaskCount;
  if (elements.pendingTasks) elements.pendingTasks.textContent = pendingTaskCount;
  if (elements.completedTasks) elements.completedTasks.textContent = completedTaskCount;
}

//Mostrar tabla de tareas
export function displayTaskTable(tasks, editingTaskId) {
  const elements = getFormElements();
  if (!elements.taskTableBody) return;

  elements.taskTableBody.innerHTML = '';

  if (tasks.length === 0) {
    const emptyRow = document.createElement('tr');
    emptyRow.innerHTML = `
      <td colspan="6" class="empty-message">
        No hay tareas registradas. ¡Craftea tu primera tarea!
      </td>
    `;
    elements.taskTableBody.appendChild(emptyRow);
    return;
  }

  tasks.forEach(task => {
    const taskRow = createTaskRow(task, editingTaskId);
    elements.taskTableBody.appendChild(taskRow);
  });
}

//Crear fila de tarea
function createTaskRow(task, editingTaskId) {
  const row = document.createElement('tr');
  if (task.completed) {
    row.classList.add('completed');
  }

  const isEditing = editingTaskId === task.id;

  row.innerHTML = `
    <td>${task.id}</td>
    <td class="${isEditing ? 'editing' : ''}">
      ${isEditing ? `<input type="text" class="edit-input edit-subject" value="${task.subject}">` : task.subject}
    </td>
    <td class="${isEditing ? 'editing' : ''}">
      ${isEditing ? `<input type="text" class="edit-input edit-activity" value="${task.activity}">` : task.activity}
    </td>
    <td class="${isEditing ? 'editing' : ''}">
      ${isEditing ? `<input type="date" class="edit-input edit-dueDate" value="${task.dueDate}">` : formatDate(task.dueDate)}
    </td>
    <td>
      <span class="${task.completed ? 'status-completed' : 'status-pending'}">
        ${task.completed ? 'Completada' : 'Pendiente'}
      </span>
    </td>
    <td>
      <div class="action-buttons">
        ${isEditing ? 
          `<button class="action-button save-button" data-id="${task.id}">Guardar</button>
           <button class="action-button cancel-button" data-id="${task.id}">Cancelar</button>` :
          `<button class="action-button complete-button" data-id="${task.id}">
            ${task.completed ? 'Marcar Pendiente' : 'Completar'}
           </button>
           <button class="action-button edit-button" data-id="${task.id}">Modificar</button>
           <button class="action-button delete-button" data-id="${task.id}">Eliminar</button>`
        }
      </div>
    </td>
  `;

  return row;
}

//Configurar event listeners
export function setupEventListeners(elements, handlers) {
  const {
    addNewTask,
    toggleTaskStatus,
    enableTaskEditing,
    saveTaskChanges,
    cancelTaskEditing,
    deleteTask,
    getTaskArray,
    getEditingTaskId
  } = handlers;

  //Agregar nueva tarea
  elements.addTaskButton?.addEventListener('click', () => {
    const subject = elements.subjectInput.value;
    const activity = elements.activityInput.value;
    const dueDate = elements.dueDateInput.value;

    if (addNewTask(subject, activity, dueDate)) {
      resetForm();
      elements.subjectInput.focus();
    }
  });

  //Enviar formulario con Enter
  elements.taskForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    elements.addTaskButton?.click();
  });

  //Delegación de eventos para la tabla
  elements.taskTableBody?.addEventListener('click', (event) => {
    const target = event.target;
    const taskId = parseInt(target.dataset.id);

    if (!taskId) return;

    if (target.classList.contains('complete-button')) {
      toggleTaskStatus(taskId);
    } else if (target.classList.contains('edit-button')) {
      enableTaskEditing(taskId);
    } else if (target.classList.contains('delete-button')) {
      if (confirm('¿Estás seguro de que quieres eliminar esta tarea? (¡Cuidado, es irreversible!)')) {
        deleteTask(taskId);
      }
    } else if (target.classList.contains('save-button')) {
      const row = target.closest('tr');
      const subject = row.querySelector('.edit-subject')?.value;
      const activity = row.querySelector('.edit-activity')?.value;
      const dueDate = row.querySelector('.edit-dueDate')?.value;

      if (subject && activity && dueDate) {
        saveTaskChanges(taskId, subject, activity, dueDate);
      }
    } else if (target.classList.contains('cancel-button')) {
      cancelTaskEditing();
    }
  });
}

//Resetear formulario
export function resetForm() {
  const elements = getFormElements();
  
  if (elements.subjectInput) elements.subjectInput.value = '';
  if (elements.activityInput) elements.activityInput.value = '';
  
  const today = new Date().toISOString().split('T')[0];
  if (elements.dueDateInput) {
    elements.dueDateInput.value = today;
    elements.subjectInput?.focus();
  }
}