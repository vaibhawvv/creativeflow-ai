const STORAGE_KEY = 'creativeflow-v1';
const state = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"briefs":[],"prompts":[],"tasks":[]}');
let currentBrief = '';
const $ = (id) => document.getElementById(id);

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderAll();
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function makeBrief(name, type, idea, style) {
  const direction = style.trim() || 'Explore a visual direction that feels distinctive and appropriate for the audience.';
  return `PROJECT: ${name}\nTYPE: ${type}\n\nTHE IDEA\n${idea}\n\nVISUAL DIRECTION\n${direction}\n\nOBJECTIVE\nCreate a clear, memorable design solution that communicates the core idea and connects with its intended audience.\n\nNEXT STEPS\n1. Research the audience and context.\n2. Collect relevant visual references.\n3. Explore at least three creative directions.\n4. Refine the strongest direction and review it.`;
}
function renderBrief(text) {
  const lines = text.split('\n');
  const title = lines[0].replace('PROJECT: ', '');
  const type = lines[1].replace('TYPE: ', '');
  const rest = lines.slice(3).join('\n');
  const sections = rest.split(/\n(?=[A-Z ]+\n)/);
  $('brief-output').innerHTML = `<h3>${escapeHTML(title)}</h3><p>${escapeHTML(type)}</p>` + sections.map(section => {
    const parts = section.split('\n');
    const heading = parts.shift();
    return `<h4>${escapeHTML(heading)}</h4><p>${parts.map(escapeHTML).join('<br>')}</p>`;
  }).join('');
}
$('brief-form').addEventListener('submit', (event) => {
  event.preventDefault();
  currentBrief = makeBrief($('project-name').value, $('project-type').value, $('project-idea').value, $('project-style').value);
  renderBrief(currentBrief);
  $('copy-brief').disabled = false;
  $('save-brief').disabled = false;
});
$('copy-brief').addEventListener('click', async () => {
  if (!currentBrief) return;
  try { await navigator.clipboard.writeText(currentBrief); $('copy-brief').textContent = 'Copied ✓'; }
  catch { $('copy-brief').textContent = 'Copy unavailable'; }
});
$('save-brief').addEventListener('click', () => {
  if (!currentBrief) return;
  state.briefs.unshift({id:Date.now(), text:currentBrief});
  saveState();
  $('save-brief').textContent = 'Saved ✓';
});
$('prompt-form').addEventListener('submit', (event) => {
  event.preventDefault();
  state.prompts.unshift({id:Date.now(), title:$('prompt-title').value.trim(), category:$('prompt-category').value, body:$('prompt-body').value.trim()});
  event.target.reset();
  saveState();
});
$('prompt-search').addEventListener('input', renderPrompts);
$('task-form').addEventListener('submit', (event) => {
  event.preventDefault();
  state.tasks.push({id:Date.now(), text:$('task-input').value.trim(), done:false});
  event.target.reset();
  saveState();
});
function renderPrompts() {
  const query = $('prompt-search').value.toLowerCase();
  const prompts = state.prompts.filter(p => `${p.title} ${p.category} ${p.body}`.toLowerCase().includes(query));
  $('prompt-list').innerHTML = prompts.length ? prompts.map(p => `<article class="prompt-card"><span class="prompt-meta">${escapeHTML(p.category.toUpperCase())}</span><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.body)}</p><div class="card-actions"><button class="small-button" data-copy="${p.id}">Copy</button><button class="small-button" data-delete-prompt="${p.id}">Delete</button></div></article>`).join('') : '<p class="placeholder">No matching prompts. Add a prompt above.</p>';
}
$('prompt-list').addEventListener('click', async (event) => {
  const copyId = event.target.dataset.copy;
  const deleteId = event.target.dataset.deletePrompt;
  if (copyId) {
    const prompt = state.prompts.find(p => p.id === Number(copyId));
    if (prompt) { try { await navigator.clipboard.writeText(prompt.body); event.target.textContent = 'Copied ✓'; } catch { event.target.textContent = 'Unavailable'; } }
  }
  if (deleteId) { const index = state.prompts.findIndex(p => p.id === Number(deleteId)); if (index >= 0) { state.prompts.splice(index,1); saveState(); } }
});
function renderTasks() {
  $('task-list').innerHTML = state.tasks.length ? state.tasks.map(t => `<li class="${t.done?'done':''}"><input type="checkbox" data-task="${t.id}" ${t.done?'checked':''} aria-label="Mark task complete"><span>${escapeHTML(t.text)}</span><button class="small-button" data-delete-task="${t.id}">Remove</button></li>`).join('') : '<li class="placeholder">Your next steps will show up here.</li>';
}
$('task-list').addEventListener('change', (event) => {
  const id = Number(event.target.dataset.task);
  const task = state.tasks.find(t => t.id === id);
  if (task) { task.done = event.target.checked; saveState(); }
});
$('task-list').addEventListener('click', (event) => {
  const id = Number(event.target.dataset.deleteTask);
  if (!id) return;
  const index = state.tasks.findIndex(t => t.id === id);
  if (index >= 0) { state.tasks.splice(index,1); saveState(); }
});
function renderAll() {
  $('brief-count').textContent = state.briefs.length;
  $('prompt-count').textContent = state.prompts.length;
  renderPrompts();
  renderTasks();
}
renderAll();
