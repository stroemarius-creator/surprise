const screens = [...document.querySelectorAll('.screen')];
const noMessages = [
  'Are you sure? 🥺',
  'Ai apăsat din greșeală, nu?',
  'Promit că alegi tu locul ✨',
  'Măcar o cafea mică? ☕',
  'O să-mi trebuiască o înghețată după asta… 🍦',
  'Ultima încercare, promit 🤍',
  'E în regulă — răspunsul tău contează.'
];
let noCount = 0;
let selectedActivity = '';

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle('active', screen.id === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('no-button').addEventListener('click', () => {
  noCount = Math.min(noCount + 1, noMessages.length - 1);
  document.getElementById('reaction').textContent = noMessages[noCount];
  document.getElementById('ask-emoji').textContent = noCount >= 4 ? '😿' : '🥺';
  const scale = 1 + Math.min(noCount, 5) * 0.14;
  document.getElementById('yes-button').style.transform = `scale(${scale})`;
});

document.getElementById('yes-button').addEventListener('click', () => showScreen('yay'));
document.querySelectorAll('[data-next]').forEach(button => {
  button.addEventListener('click', () => showScreen(button.dataset.next));
});

const dateInput = document.getElementById('date-input');
dateInput.min = new Date().toISOString().split('T')[0];
document.getElementById('date-next').addEventListener('click', () => {
  if (!dateInput.value) {
    document.getElementById('date-error').textContent = 'Alege mai întâi o zi 💗';
    return;
  }
  document.getElementById('date-error').textContent = '';
  showScreen('activity');
});

document.querySelectorAll('.choice').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.choice').forEach(choice => choice.classList.remove('selected'));
    button.classList.add('selected');
    selectedActivity = button.textContent;
    document.getElementById('activity-error').textContent = '';
  });
});

document.getElementById('finish').addEventListener('click', () => {
  if (!selectedActivity) {
    document.getElementById('activity-error').textContent = 'Alege o activitate ✨';
    return;
  }
  const selectedDate = new Date(`${dateInput.value}T12:00:00`);
  document.getElementById('chosen-date').textContent = new Intl.DateTimeFormat('ro-RO', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  }).format(selectedDate);
  document.getElementById('chosen-activity').textContent = selectedActivity;
  showScreen('summary');
});

document.getElementById('restart').addEventListener('click', () => location.reload());
