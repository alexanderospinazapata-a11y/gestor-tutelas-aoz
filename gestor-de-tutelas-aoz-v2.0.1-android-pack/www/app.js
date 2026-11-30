let count = 0;
const btn = document.getElementById('btn-accion');
const label = document.getElementById('contador');

if (btn && label) {
  btn.addEventListener('click', () => {
    count += 1;
    label.textContent = 'Veces presionado: ' + count;
  });
}