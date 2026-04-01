const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();

  if (!res.ok) {
    document.getElementById('loginMsg').textContent = data.message;
    return;
  }

  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
  window.location.href = data.redirectTo;
});

registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const role = document.getElementById('regRole').value;
  const payload = {
    name: document.getElementById('regName').value,
    email: document.getElementById('regEmail').value,
    password: document.getElementById('regPassword').value,
    role,
    specialization: document.getElementById('regSpecialization').value,
    company: document.getElementById('regCompany').value,
  };

  if (role === 'doctor' && !payload.specialization) {
    document.getElementById('registerMsg').textContent = 'Doctor specialization is required';
    return;
  }

  if (role === 'mr' && !payload.company) {
    document.getElementById('registerMsg').textContent = 'MR company is required';
    return;
  }

  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  document.getElementById('registerMsg').textContent = data.message;
});
