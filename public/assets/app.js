const apiBase = '';

async function fetchLinks() {
  const res = await fetch('/api/links');
  if (!res.ok) throw new Error('Failed to load');
  return res.json();
}

function truncate(str, n = 60) {
  if (!str) return '';
  return str.length > n ? str.slice(0, n - 3) + '...' : str;
}

function toLocalTime(ts) {
  if (!ts) return 'Never';
  return new Date(ts).toLocaleString();
}

async function renderTable(filter = '') {
  const body = document.getElementById('linksBody');
  body.innerHTML = '<tr><td colspan="5" class="p-4 text-sm text-gray-500">Loading...</td></tr>';
  try {
    const links = await fetchLinks();
    const rows = links
      .filter(l => {
        if (!filter) return true;
        const q = filter.toLowerCase();
        return (
          l.code.toLowerCase().includes(q) ||
          l.target_url.toLowerCase().includes(q)
        );
      })
      .map(
        l => `
      <tr class="border-t">
        <td class="p-2 align-top"><a href="/${l.code}" target="_blank" class="text-blue-600 font-mono">${l.code}</a></td>
        <td class="p-2 align-top" title="${l.target_url}">${truncate(l.target_url, 80)}</td>
        <td class="p-2 align-top">${l.clicks}</td>
        <td class="p-2 align-top">${toLocalTime(l.last_clicked)}</td>
        <td class="p-2 align-top">
          <button data-code="${l.code}" class="deleteBtn px-2 py-1 text-sm border rounded">Delete</button>
          <button data-code="${l.code}" class="copyBtn px-2 py-1 text-sm border rounded ml-2">Copy</button>
          <a href="/code/${l.code}" class="ml-2 text-sm text-blue-600">Stats</a>
        </td>
      </tr>
    `
      )
      .join('');

    body.innerHTML =
      rows ||
      '<tr><td colspan="5" class="p-4 text-sm text-gray-500">No links yet</td></tr>';

    document.querySelectorAll('.deleteBtn').forEach(btn =>
      btn.addEventListener('click', async e => {
        const code = e.target.dataset.code;
        if (!confirm('Delete ' + code + '?')) return;
        const res = await fetch(`/api/links/${code}`, { method: 'DELETE' });
        if (res.ok) renderTable(document.getElementById('search').value);
      })
    );

    document.querySelectorAll('.copyBtn').forEach(btn =>
      btn.addEventListener('click', e => {
        const code = e.target.dataset.code;
        navigator.clipboard
          .writeText(location.origin + '/' + code)
          .then(() => alert('Copied: ' + location.origin + '/' + code));
      })
    );
  } catch (e) {
    body.innerHTML =
      '<tr><td colspan="5" class="p-4 text-sm text-red-500">Error loading links</td></tr>';
  }
}

async function init() {
  const form = document.getElementById('createForm');
  const createBtn = document.getElementById('createBtn');
  const msg = document.getElementById('createMsg');

  form.addEventListener('submit', async ev => {
    ev.preventDefault();
    createBtn.disabled = true;
    msg.textContent = '';

    const url = document.getElementById('target_url').value.trim();
    const code = document.getElementById('custom_code').value.trim() || undefined;

    try {
      const res = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target_url: url, code })
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Create failed');

      msg.textContent = `Created: ${data.code}`;
      document.getElementById('target_url').value = '';
      document.getElementById('custom_code').value = '';
      msg.style.color = 'green';

      renderTable();
    } catch (e) {
      msg.textContent = e.message;
      msg.style.color = 'red';
    } finally {
      createBtn.disabled = false;
    }
  });

  document.getElementById('search').addEventListener('input', e => {
    renderTable(e.target.value);
  });

  renderTable();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
