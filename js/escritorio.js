'use strict';
const $ = id => document.getElementById(id);
const tools = [
 ['Classroom','classroom.google.com'],['Drive','drive.google.com'],['Docs','docs.google.com/document/'],
 ['Sheets','docs.google.com/spreadsheets/'],['Scratch','scratch.mit.edu'],['Séneca','seneca.juntadeandalucia.es/seneca/'],
 ['Additio','web.additioapp.com'],['Gmail','mail.google.com'],['Tinkercad','www.tinkercad.com'],
 ['Gemini','gemini.google.com'],['ChatGPT','chatgpt.com'],
 ['Web de la asignatura','sites.google.com/iesmai.es/curso20252026/inicio'],['Google Sites','sites.google.com/new'],['GitHub','github.com']
];
const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const prefix = 'escritorio-docente:';
function read(key, fallback) {
 try { return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback; }
 catch { return fallback; }
}
function write(key, value) {
 try { localStorage.setItem(prefix + key, JSON.stringify(value)); return true; }
 catch { $('status').textContent = 'El navegador no ha podido guardar los cambios.'; return false; }
}
function node(tag, value, cls) {
 const el = document.createElement(tag); el.textContent = value;
 if (cls) el.className = cls;
 return el;
}
function apps() {
 const list = $('apps'); list.replaceChildren();
 for (const [label, domain] of tools.filter(([s]) => normalize(s).includes(normalize($('search').value.trim())))) {
  const link = node('a',''); link.href = 'https://' + domain; link.target = '_blank'; link.rel = 'noopener';
  const img = new Image(); img.alt = ''; img.src = 'img/' + normalize(label) + '.png';
  link.append(img, label); list.append(link);
 }
 if (!list.children.length) list.append(node('p','Sin coincidencias.'));
}
$('search').oninput = apps;
const formatDay = new Intl.DateTimeFormat('es-ES',{dateStyle:'long'});
const formatClock = new Intl.DateTimeFormat('es-ES',{dateStyle:'full', timeStyle:'short'});
const dayNumber = iso => Date.parse(iso + 'T00:00:00Z') / 86400000;
function today() {
 const now = new Date();
 return Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()) / 86400000;
}
function button(label, action) {
 const b = node('button',label); b.onclick = action; return b;
}
let editing;
function edit(key, item = {}) {
 editing = {key,id:item.id}; const required = key === 'dates';
 $('title').textContent = (item.id ? 'Editar ' : 'Añadir ') + (required ? 'cuenta atrás' : 'tarea');
 $('name').value = item.name || ''; $('date').value = item.date || ''; $('date').required = required;
 $('dateLabel').firstChild.textContent = required ? 'Fecha objetivo' : 'Fecha límite (opcional)';
 $('editor').showModal(); $('name').focus();
}
function render(key, changedTask) {
 const list = $(key); list.replaceChildren();
 const items = read(key,[]).sort((a,b) => Number(!!a.done)-Number(!!b.done) || (a.date || '9999').localeCompare(b.date || '9999'));
 if (!items.length) list.append(node('p',key === 'tasks' ? 'Añade tu primera tarea.' : 'Añade una fecha para ver cuántos días quedan.','empty'));
 for (const item of items) {
  const row = node('div','','row'); const caption = node('div',item.name,'caption');
  if (key === 'tasks') {
   if (item.id === changedTask) row.classList.add('task-updated');
   const check = document.createElement('input'); check.type = 'checkbox'; check.checked = !!item.done;
   check.setAttribute('aria-label','Completar ' + item.name);
   check.onchange = () => { write(key,read(key,[]).map(t => t.id === item.id ? {...t,done:check.checked} : t)); render(key, item.id); };
   row.append(check); if (item.id === changedTask) requestAnimationFrame(() => check.focus({preventScroll:true})); if (item.done) caption.classList.add('done');
  }
  row.append(caption);
  if (item.date) {
   const days = dayNumber(item.date)-today();
   caption.append(node('small',formatDay.format(new Date(item.date+'T12:00:00'))));
   if (key === 'dates' || (!item.done && days <= 0)) row.append(node('span',days < 0 ? (key === 'tasks' ? 'Vencida' : 'Finalizada') : days === 0 ? 'Hoy' : days+' día'+(days===1?'':'s'),'badge'));
  }
  row.append(button('Editar',()=>edit(key,item)),button('Eliminar',()=>{
   if (confirm('¿Eliminar «'+item.name+'»?')) { write(key,read(key,[]).filter(t=>t.id!==item.id)); render(key); }
  })); list.append(row);
 }
}
$('form').onsubmit = e => {
 e.preventDefault(); const {key,id} = editing, name = $('name').value.trim(), date = $('date').value;
 if (!name) { $('name').focus(); return; }
 const items = read(key,[]);
 if (id) { const item = items.find(t=>t.id===id); if (item) Object.assign(item,{name,date}); }
 else items.push({id:crypto.randomUUID(), name,date,done:false});
 if (write(key,items)) { $('editor').close(); render(key); }
};
document.querySelectorAll('[data-new]').forEach(b=>b.onclick=()=>edit(b.dataset.new));
document.querySelectorAll('.cancel').forEach(b=>b.onclick=()=>b.closest('dialog').close());
const defaults = {mode:'auto',start:'07:00',end:'20:00'};
const sevilleZone = {timeZone:'Europe/Madrid'};
const solarDate = new Intl.DateTimeFormat('sv-SE', sevilleZone);
const solarClock = new Intl.DateTimeFormat('es-ES', {...sevilleZone, hour:'2-digit', minute:'2-digit'});
let solarDay, sun;
function isDaylight(now) {
 const day = solarDate.format(now);
 if (day !== solarDay) {
  sun = SunCalc.getTimes(new Date(day + 'T12:00:00Z'), 37.3891, -5.9845);
  solarDay = day;
  $('solarInfo').textContent = 'Hoy en Sevilla · Amanecer ' + solarClock.format(sun.sunrise) + ' · Atardecer ' + solarClock.format(sun.sunset);
 }
 return now >= sun.sunrise && now < sun.sunset;
}
let previousDay;
function tick() {
 const now = new Date(), prefs = read('appearance',defaults);
 const time = String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
 const light = prefs.start < prefs.end ? time >= prefs.start && time < prefs.end : time >= prefs.start || time < prefs.end;
 const daylight = isDaylight(now);
 const effectiveLight = prefs.mode === 'auto' ? daylight : light;
 document.documentElement.dataset.theme = ['auto','manual'].includes(prefs.mode) ? (effectiveLight ? 'light':'dark') : prefs.mode;
 if ($('theme').value !== prefs.mode) $('theme').value = prefs.mode;
 $('theme').title = $('theme').selectedOptions[0]?.title || 'Apariencia';
 $('clock').textContent = formatClock.format(now);
 if (previousDay !== today()) { previousDay = today(); render('tasks'); render('dates'); }
}
$('theme').onchange = () => {
 write('appearance', {...read('appearance', defaults), mode:$('theme').value});
 tick();
};
$('settings').onclick = () => {const p = read('appearance',defaults); $('start').value=p.start; $('end').value=p.end; $('schedule').showModal();};
$('hours').onsubmit = e => { e.preventDefault(); if ($('start').value === $('end').value) { alert('Elige dos horas distintas.'); return; }
 if (write('appearance',{...read('appearance',defaults),mode:'manual',start:$('start').value,end:$('end').value})) { $('schedule').close(); tick(); }
};
window.addEventListener('storage',()=>{render('tasks');render('dates');tick();});
apps(); tick(); setInterval(tick,1000);
