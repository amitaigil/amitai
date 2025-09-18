const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(event) {
    const username = loginForm.querySelector('[name="username"]').value.trim();
    const password = loginForm.querySelector('[name="password"]').value.trim();

    if (!username || !password) {
        alert('Please fill in both fields.');
        event.preventDefault(); // Stop empty submission
    } else {
        
        console.log('Form submitted:', { username, password });
    }
});
