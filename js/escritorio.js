'use strict';

// Catálogo de herramientas docentes y de trabajo (nombre visible y dominio)
const tools = [
  ['Classroom', 'classroom.google.com'],
  ['Drive', 'drive.google.com'],
  ['Docs', 'docs.google.com/document/'],
  ['Sheets', 'docs.google.com/spreadsheets/'],
  ['Scratch', 'scratch.mit.edu'],
  ['Séneca', 'seneca.juntadeandalucia.es/seneca/'],
  ['Additio', 'web.additioapp.com'],
  ['Gmail', 'mail.google.com'],
  ['Tinkercad', 'www.tinkercad.com'],
  ['Gemini', 'gemini.google.com'],
  ['ChatGPT', 'chatgpt.com'],
  ['Web de la asignatura', 'sites.google.com/iesmai.es/curso20252026/inicio'],
  ['Google Sites', 'sites.google.com/new'],
  ['GitHub', 'github.com']
];

// Normaliza textos quitando tildes y pasando a minúsculas para búsquedas sin sensibilidad acentual
const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Crea un elemento HTML con texto y clase opcional
function node(tag, value, cls) {
  const el = document.createElement(tag);
  el.textContent = value;
  if (cls) el.className = cls;
  return el;
}

/* ==========================================================================
   ACCESOS RÁPIDOS Y FILTRO DE HERRAMIENTAS
   ========================================================================== */

// Renderiza las tarjetas de herramientas según el texto introducido en #search
function apps() {
  const list = $('apps');
  list.replaceChildren();
  const query = normalize($('search').value.trim());

  for (const [label, domain] of tools.filter(([s]) => normalize(s).includes(query))) {
    const link = node('a', '');
    link.href = 'https://' + domain;
    link.target = '_blank';
    link.rel = 'noopener';

    const img = new Image();
    img.alt = '';
    img.src = 'img/' + normalize(label) + '.png';

    link.append(img, label);
    list.append(link);
  }

  if (!list.children.length) list.append(node('p', 'Sin coincidencias.'));
}

$('search').oninput = apps;

/* ==========================================================================
   FECHAS, SALUDO HORARIO, TAREAS Y CUENTAS ATRÁS
   ========================================================================== */

const formatDay = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long' });

// Convierte una fecha ISO (YYYY-MM-DD) a número de días desde la época UTC
const dayNumber = iso => Date.parse(iso + 'T00:00:00Z') / 86400000;

// Devuelve el número de día local actual en escala UTC para comparar fechas sin desfases horarios
function today() {
  const now = new Date();
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
}

// Devuelve el saludo según la hora:
// - 07:00 a 11:59 -> Buenos días, Jesús
// - 12:00 a 19:59 -> Buenas tardes, Jesús
// - 20:00 a 06:59 -> Buenas noches, Jesús
function greetingFor(now) {
  const minutes = now.getHours() * 60 + now.getMinutes();
  if (minutes >= 7 * 60 && minutes < 12 * 60) return 'Buenos días, Jesús';
  if (minutes >= 12 * 60 && minutes < 20 * 60) return 'Buenas tardes, Jesús';
  return 'Buenas noches, Jesús';
}

// Actualiza el saludo de cabecera solo si ha cambiado
function updateGreeting(now) {
  const greetingEl = $('greeting');
  if (!greetingEl) return;
  const text = greetingFor(now);
  if (greetingEl.textContent !== text) greetingEl.textContent = text;
}

// Crea un botón con texto y manejador de clic
function button(label, action) {
  const b = node('button', label);
  b.onclick = action;
  return b;
}

// Estado del elemento que se está creando o editando en el modal #editor
let editing;

// Abre el diálogo #editor configurado para tarea ('tasks') o cuenta atrás ('dates')
function edit(key, item = {}) {
  editing = { key, id: item.id };
  const required = key === 'dates';

  $('title').textContent = (item.id ? 'Editar ' : 'Añadir ') + (required ? 'cuenta atrás' : 'tarea');
  $('name').value = item.name || '';
  $('date').value = item.date || '';
  $('date').required = required;
  $('dateLabel').firstChild.textContent = required ? 'Fecha objetivo' : 'Fecha límite (opcional)';

  $('editor').showModal();
  $('name').focus();
}

// Actualiza el estado habilitado/deshabilitado de los botones masivos de tareas
function updateTaskActionButtons() {
  const deleteSelectedBtn = $('delete-selected');
  const clearTasksBtn = $('clear-tasks');
  if (!deleteSelectedBtn || !clearTasksBtn) return;

  const tasks = read('tasks', []);
  const selectedCount = document.querySelectorAll('#tasks input[type="checkbox"]:checked').length;

  deleteSelectedBtn.disabled = selectedCount === 0;
  clearTasksBtn.disabled = tasks.length === 0;
}

// Renderiza la lista de tareas ('tasks') o cuentas atrás ('dates') ordenada por estado y fecha
function render(key, changedTask) {
  const list = $(key);
  list.replaceChildren();

  const items = read(key, []).sort(
    (a, b) => Number(!!a.done) - Number(!!b.done) || (a.date || '9999').localeCompare(b.date || '9999')
  );

  if (!items.length) {
    list.append(node('p', key === 'tasks' ? 'Añade tu primera tarea.' : 'Añade una fecha para ver cuántos días quedan.', 'empty'));
    if (key === 'tasks') updateTaskActionButtons();
    return;
  }

  for (const item of items) {
    const row = node('div', '', 'row');
    const caption = node('div', item.name, 'caption');

    if (key === 'tasks') {
      if (item.id === changedTask) row.classList.add('task-updated');

      const check = document.createElement('input');
      check.type = 'checkbox';
      check.checked = !!item.done;
      check.dataset.taskId = item.id;
      check.setAttribute('aria-label', 'Seleccionar tarea ' + item.name);

      // Al marcar/desmarcar la casilla se actualiza 'done', se reordena y se refrescan los botones masivos
      check.onchange = () => {
        write(key, read(key, []).map(t => t.id === item.id ? { ...t, done: check.checked } : t));
        render(key, item.id);
      };

      row.append(check);
      if (item.id === changedTask) requestAnimationFrame(() => check.focus({ preventScroll: true }));
      if (item.done) caption.classList.add('done');
    }

    row.append(caption);

    if (item.date) {
      const days = dayNumber(item.date) - today();
      caption.append(node('small', formatDay.format(new Date(item.date + 'T12:00:00'))));

      if (key === 'dates' || (!item.done && days <= 0)) {
        const label = days < 0
          ? (key === 'tasks' ? 'Vencida' : 'Finalizada')
          : days === 0
            ? 'Hoy'
            : days + ' día' + (days === 1 ? '' : 's');
        row.append(node('span', label, 'badge'));
      }
    }

    row.append(
      button('Editar', () => edit(key, item)),
      button('Eliminar', () => {
        if (confirm('¿Eliminar «' + item.name + '»?')) {
          write(key, read(key, []).filter(t => t.id !== item.id));
          render(key);
        }
      })
    );

    list.append(row);
  }

  if (key === 'tasks') updateTaskActionButtons();
}

// Borra únicamente las tareas cuyas casillas estén marcadas
$('delete-selected').onclick = () => {
  const selectedIds = new Set(
    [...document.querySelectorAll('#tasks input[type="checkbox"]:checked')].map(el => el.dataset.taskId)
  );
  if (!selectedIds.size) return;

  const message = selectedIds.size === 1
    ? '¿Eliminar la tarea seleccionada?'
    : '¿Eliminar las ' + selectedIds.size + ' tareas seleccionadas?';

  if (!confirm(message)) return;

  const remaining = read('tasks', []).filter(t => !selectedIds.has(t.id));
  if (write('tasks', remaining)) render('tasks');
};

// Borra todas las tareas de «Agenda y pendientes» previa confirmación
$('clear-tasks').onclick = () => {
  const tasks = read('tasks', []);
  if (!tasks.length) return;
  if (!confirm('¿Borrar todas las tareas de la agenda?')) return;

  if (write('tasks', [])) render('tasks');
};

// Guarda una tarea o cuenta atrás nueva o editada desde el modal #editor
$('form').onsubmit = e => {
  e.preventDefault();
  const { key, id } = editing;
  const name = $('name').value.trim();
  const date = $('date').value;
  if (!name) { $('name').focus(); return; }

  const items = read(key, []);
  if (id) {
    const item = items.find(t => t.id === id);
    if (item) Object.assign(item, { name, date });
  } else {
    items.push({ id: crypto.randomUUID(), name, date, done: false });
  }

  if (write(key, items)) {
    $('editor').close();
    render(key);
  }
};

// Conecta los botones «+ Añadir fecha» y «+ Añadir tarea» y los botones de cancelar modales
document.querySelectorAll('[data-new]').forEach(b => b.onclick = () => edit(b.dataset.new));
document.querySelectorAll('.cancel').forEach(b => b.onclick = () => b.closest('dialog').close());

let previousDay;

function updateDesktop() {
  updateGreeting(new Date());
  const currentDay = today();
  if (previousDay !== currentDay) {
    previousDay = currentDay;
    render('tasks');
    render('dates');
  }
}

window.addEventListener('storage', () => {
  render('tasks');
  render('dates');
});

apps();
updateDesktop();
setInterval(updateDesktop, 1000);

/* Conserva los enlaces a los horarios de la versión con pestañas. */
const previousSchedule = new Map([
  ['#horario', 'html/horario_lectivo.html'],
  ['#correcciones', 'html/horario_correcciones.html']
]);
const schedulePath = previousSchedule.get(location.hash);
if (schedulePath) location.replace(schedulePath);
