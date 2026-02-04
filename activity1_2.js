const form = document.getElementById('loginForm');
const message = document.getElementById('message');
form.addEventListener('submit', function (event) {
    event.preventDefault();
    validateLogin();
});

function showMessage(text, color) {
    message.innerText = text;
    message.style.color = color;
}

function validateLogin() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    if (username === '') {
        showMessage('Username is required.', 'red');
        return;
    }
    if (password === '') {
        showMessage('Password is required.', 'red');
        return;
    }

    if (password.length < 6) {
        showMessage('Password must be at least 6 characters long.', 'red');
        return;
    }
    showMessage('Login successful!', 'green');
}