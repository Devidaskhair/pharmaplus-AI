if (!token || user?.role !== 'doctor') window.location.href = '/index.html';

const list = document.getElementById('drugList');

async function saveFeedback(drugId) {
  const opinion = document.getElementById(`opinion-${drugId}`).value;
  const message = document.getElementById(`message-${drugId}`).value;

  await fetch('/api/doctor/feedback', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ drugId, opinion, message }),
  });

  alert('Feedback saved');
}

async function loadDrugs() {
  const res = await fetch('/api/doctor/drugs', { headers: authHeaders() });
  const drugs = await res.json();

  if (!drugs.length) {
    list.innerHTML = '<p>No drugs available for your specialization yet.</p>';
    return;
  }

  list.innerHTML = drugs.map((d) => `
    <div class="drug-card">
      <h3>${d.name}</h3>
      <p><strong>Category:</strong> ${d.category}</p>
      <p><strong>Description:</strong> ${d.description}</p>
      <p><strong>Added by:</strong> ${d.addedBy?.name || 'MR'}</p>
      <select id="opinion-${d._id}">
        <option value="approve">Approve</option>
        <option value="reject">Reject</option>
        <option value="comment">Comment</option>
      </select>
      <textarea id="message-${d._id}" placeholder="Comment"></textarea>
      <button onclick="saveFeedback('${d._id}')">Submit Feedback</button>
    </div>
  `).join('');
}

loadDrugs();
