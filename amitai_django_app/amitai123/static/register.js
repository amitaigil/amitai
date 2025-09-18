async function createAcount(){
    const response = await fetch('/api/create-account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username: form.username.value.trim().toLowerCase(),
            password: form.password.value
        })
    });

    if (!response.ok) {
        const error = await response.json();
        setMessage(error.message || 'Failed to create account.', 'error');
        return;
    }

    const result = await response.json();
    console.log('Account created successfully.', 'ok');
    form.reset();
}


const form = document.getElementById('signupForm');
    const msg = document.getElementById('message');
    const usersContainer = document.getElementById('usersContainer');
    const showPass = document.getElementById('showPass');
    const clearBtn = document.getElementById('clearBtn');

    function readUsers(){
      try{ return JSON.parse(localStorage.getItem('demo_users')||'[]'); }catch(e){return[]}
    }
    function writeUsers(list){ localStorage.setItem('demo_users', JSON.stringify(list)); }

    function renderUsers(){
      const users = readUsers();
      if(!users.length){ usersContainer.textContent='(none)'; return }
      usersContainer.innerHTML = users.map(u => `\n        <div class="user-item"><strong>${escapeHtml(u.username)}</strong></div>`).join('');
    }

    function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

    showPass.addEventListener('change', ()=>{
      const t = showPass.checked ? 'text' : 'password';
      document.getElementById('password').type = t;
      document.getElementById('confirm').type = t;
    });

    clearBtn.addEventListener('click', ()=>{
      if(!confirm('Remove all saved demo users?')) return;
      localStorage.removeItem('demo_users');
      renderUsers();
      setMessage('All users removed.', 'ok');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      msg.textContent='';

      const username = form.username.value.trim().toLowerCase();
      const password = form.password.value;
      const confirm = form.confirm.value;

      if(!username || !password || !confirm){ setMessage('Please fill all fields.', 'error'); return }
      if(password.length < 8){ setMessage('Password must be at least 8 characters.', 'error'); return }
      if(password !== confirm){ setMessage('Passwords do not match.', 'error'); return }

      const users = readUsers();
      if(users.some(u => u.username === username)){ setMessage('That username is already taken.', 'error'); return }

      const user = { id: Date.now(), username, createdAt: new Date().toISOString() };
      users.push(user);
      writeUsers(users);
      renderUsers();
      createAcount();
      form.reset();
      setMessage('User created successfully (saved locally).', 'ok');
    });

    function setMessage(text, kind){
      msg.innerHTML = '';
      const div = document.createElement('div');
      div.className = 'msg ' + (kind === 'ok' ? 'ok' : 'error');
      div.textContent = text;
      msg.appendChild(div);
      setTimeout(()=>{ if(msg.contains(div)) msg.removeChild(div); },4000);
    }

    renderUsers();
