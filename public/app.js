const API_BASE = location.origin + '/api'; // adjust if backend separate

const el = (s) => document.querySelector(s);
const listEl = el('#list');

async function createTicket() {
  const payload = {
    title: el('#title').value,
    description: el('#description').value,
    priority: el('#priority').value,
    requester: el('#requester').value,
    assignee: el('#assignee').value || undefined,
    slaHours: Number(el('#slaHours').value) || undefined
  };

  const res = await fetch(API_BASE + '/tickets', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  await res.json();
  await loadTickets();
}

async function loadTickets() {
  const q = el('#search').value.trim();
  const res = await fetch(API_BASE + '/tickets' + (q ? `?q=${encodeURIComponent(q)}` : ''));
  const json = await res.json();
  const rows = (json.data || []).map((t) => `
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <strong>${t.title}</strong>
          <span class="badge">${t.priority}</span>
          <span class="badge">${t.status}</span>
          <span class="badge ${t.sla.breached ? 'breach' : ''}">SLA: ${t.sla.remaining}</span>
        </div>
        <div>
          <button onclick="updateStatus('${t._id}','in_progress')">Start</button>
          <button onclick="updateStatus('${t._id}','resolved')">Resolve</button>
          <button onclick="del('${t._id}')">Delete</button>
        </div>
      </div>
      <p>${t.description || ''}</p>
      <small>Assignee: ${t.assignee || '-'} • Requester: ${t.requester}</small>
      <details style="margin-top:8px">
        <summary>Comments (${t.comments?.length || 0})</summary>
        <div>${(t.comments||[]).map(c=>`<p><strong>${c.author}</strong>: ${c.message}</p>`).join('')}</div>
        <div style="display:flex;gap:8px;margin-top:8px">
          <input id="cname-${t._id}" placeholder="Your name"/>
          <input id="cmsg-${t._id}" placeholder="Add a comment"/>
          <button onclick="comment('${t._id}')">Add</button>
        </div>
      </details>
    </div>`).join('');
  listEl.innerHTML = rows || '<p>No tickets yet</p>';
}

async function updateStatus(id, status) {
  await fetch(API_BASE + '/tickets/' + id, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  loadTickets();
}

async function del(id) {
  await fetch(API_BASE + '/tickets/' + id, { method: 'DELETE' });
  loadTickets();
}

async function comment(id) {
  const author = el('#cname-' + id).value;
  const message = el('#cmsg-' + id).value;
  await fetch(API_BASE + `/tickets/${id}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ author, message })
  });
  loadTickets();
}

el('#createBtn').addEventListener('click', createTicket);
el('#search').addEventListener('input', () => {
  clearTimeout(window._t);
  window._t = setTimeout(loadTickets, 300);
});

loadTickets();
