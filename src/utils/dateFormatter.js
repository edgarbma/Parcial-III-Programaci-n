export function formatDate(dateString) {
  const date = new Date(dateString);
  
  //Validar fecha
  if (isNaN(date.getTime())) {
    return 'Fecha inválida';
  }
  
  return date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}

export function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

export function isFutureDate(dateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const date = new Date(dateString);
  date.setHours(0, 0, 0, 0);
  
  return date >= today;
}