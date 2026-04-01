if (!token || user?.role !== 'admin') window.location.href = '/index.html';

const table = document.getElementById('usersTable');
const msg = document.getElementById('formMsg');

async function loadUsers() {
  const res = await fetch('/api/admin/users', { headers: authHeaders() });
  const users = await res.json();
  table.innerHTML = users.map((u) => `
    <tr>
      <td>${u.name}</td>
      <td>${u.email}</td>
      <td>${u.role}</td>
      <td>${u.status}</td>
      <td class="inline">
        ${u.status === 'pending' ? `<button onclick="updateStatus('${u._id}','approved')">Approve</button><button onclick="updateStatus('${u._id}','rejected')">Reject</button>` : ''}
        ${u.role !== 'admin' ? `<button onclick="deleteUser('${u._id}')">Delete</button>` : ''}
      </td>
    </tr>
  `).join('');
}

async function updateStatus(id, status) {
  await fetch(`/api/admin/users/${id}/status`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ status }),
  });
  loadUsers();
}

async function deleteUser(id) {
  await fetch(`/api/admin/users/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  loadUsers();
}

document.getElementById('addUserForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const role = document.getElementById('role').value;
  const payload = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    password: document.getElementById('password').value,
    role,
    specialization: document.getElementById('specialization').value,
    company: document.getElementById('company').value,
  };

  const res = await fetch('/api/admin/users', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  msg.textContent = data.message;
  loadUsers();
});

loadUsers();
