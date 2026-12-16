'use strict';

const $ = id => document.getElementById(id);

// Prefijo de claves en localStorage para aislar los datos de este escritorio
const prefix = 'escritorio-docente:';

// Lee un valor JSON de localStorage; devuelve el fallback si no existe o falla el parseo
function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback;
  } catch {
    return fallback;
  }
}

// Guarda un valor JSON en localStorage e informa en #storage-status si el navegador bloquea la escritura
function write(key, value) {
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value));
    return true;
  } catch {
    $('storage-status').textContent = 'El navegador no ha podido guardar los cambios.';
    return false;
  }
}

const defaults = { mode: 'auto', start: '07:00', end: '20:00' };
const sevilleZone = { timeZone: 'Europe/Madrid' };
const solarDate = new Intl.DateTimeFormat('sv-SE', sevilleZone);
const solarClock = new Intl.DateTimeFormat('es-ES', { ...sevilleZone, hour: '2-digit', minute: '2-digit' });

let solarDay, sun;

// Calcula y cachea la hora de amanecer y atardecer en Sevilla para el día actual
function isDaylight(now) {
  const day = solarDate.format(now);
  if (day !== solarDay) {
    sun = SunCalc.getTimes(new Date(day + 'T12:00:00Z'), 37.3891, -5.9845);
    solarDay = day;
    $('solarInfo').textContent = 'Hoy en Sevilla · Amanecer ' + solarClock.format(sun.sunrise) + ' · Atardecer ' + solarClock.format(sun.sunset);
  }
  return now >= sun.sunrise && now < sun.sunset;
}

const formatClock = new Intl.DateTimeFormat('es-ES', { dateStyle: 'full', timeStyle: 'short' });

function updateAppearance() {
  const now = new Date();
  const prefs = read('appearance', defaults);
  const time = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  const light = prefs.start < prefs.end ? time >= prefs.start && time < prefs.end : time >= prefs.start || time < prefs.end;
  const daylight = isDaylight(now);
  const effectiveLight = prefs.mode === 'auto' ? daylight : light;

  document.documentElement.dataset.theme = ['auto', 'manual'].includes(prefs.mode) ? (effectiveLight ? 'light' : 'dark') : prefs.mode;
  if ($('theme').value !== prefs.mode) $('theme').value = prefs.mode;
  $('theme').title = $('theme').selectedOptions[0]?.title || 'Apariencia';

  $('clock').textContent = formatClock.format(now);
}

// Guarda el cambio de modo de apariencia al seleccionar una opción en #theme
$('theme').onchange = () => {
  write('appearance', { ...read('appearance', defaults), mode: $('theme').value });
  updateAppearance();
};

// Abre el diálogo #schedule cargando las horas configuradas actualmente
$('settings').onclick = () => {
  const p = read('appearance', defaults);
  $('start').value = p.start;
  $('end').value = p.end;
  $('schedule').showModal();
};

// Valida y guarda el horario manual de modo claro/oscuro
$('hours').onsubmit = e => {
  e.preventDefault();
  if ($('start').value === $('end').value) {
    alert('Elige dos horas distintas.');
    return;
  }
  if (write('appearance', { ...read('appearance', defaults), mode: 'manual', start: $('start').value, end: $('end').value })) {
    $('schedule').close();
    updateAppearance();
  }
};

$('cancel-schedule').onclick = () => $('schedule').close();

window.addEventListener('storage', updateAppearance);
window.addEventListener('pageshow', updateAppearance);
updateAppearance();
setInterval(updateAppearance, 1000);

/* Cierra el menú al pulsar fuera o al usar Escape. */
const viewMenu = $('view-menu');
const viewSummary = viewMenu.querySelector('summary');

document.addEventListener('click', event => {
  if (!viewMenu.contains(event.target)) viewMenu.open = false;
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && viewMenu.open) {
    viewMenu.open = false;
    viewSummary.focus();
  }
});
