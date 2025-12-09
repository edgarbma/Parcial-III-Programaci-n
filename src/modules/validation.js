export function validateTask(subject, activity, dueDate) {
  //Validación de campos vacíos
  if (!subject || !activity || !dueDate) {
    alert('¡Craftea todos los campos! (Completa todos los campos)');
    return false;
  }

  //Validación de fecha futura
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const selectedDate = new Date(dueDate);
  selectedDate.setHours(0, 0, 0, 0);
  
  if (selectedDate < today) {
    alert('La fecha de entrega no puede ser del pasado (¡Viaje en el tiempo no permitido!)');
    return false;
  }

  return true;
}

export function setupDateValidation() {
  const dueDateInput = document.getElementById('dueDateInput');
  if (dueDateInput) {
    const today = new Date().toISOString().split('T')[0];
    dueDateInput.min = today;
    dueDateInput.value = today;
  }
}