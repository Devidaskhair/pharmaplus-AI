if (!token || user?.role !== 'mr') window.location.href = '/index.html';

const list = document.getElementById('drugList');
const msg = document.getElementById('drugMsg');

async function loadDrugs() {
  const res = await fetch('/api/mr/drugs', { headers: authHeaders() });
  const drugs = await res.json();

  if (!drugs.length) {
    list.innerHTML = '<p>No submissions yet.</p>';
    return;
  }

  list.innerHTML = drugs.map((d) => `
    <div class="drug-card">
      <h3>${d.name}</h3>
      <p>${d.description}</p>
      <p><strong>Category:</strong> ${d.category}</p>
      <p><strong>Target:</strong> ${d.targetSpecialization}</p>
    </div>
  `).join('');
}

document.getElementById('drugForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    name: document.getElementById('name').value,
    category: document.getElementById('category').value,
    targetSpecialization: document.getElementById('targetSpecialization').value,
    description: document.getElementById('description').value,
  };

  const res = await fetch('/api/mr/drugs', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  msg.textContent = data.message;
  loadDrugs();
});

loadDrugs();
