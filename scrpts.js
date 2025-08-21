const form = document.getElementById('form');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email= 
    document.getElementById('email').value.trim();
    const password =
    document.getElementById('password').value.trim();
    
    if (email === '' || password === '') {
        alert('Please fill in all fields');
        return;
    }

    if (!validateEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }

    alert('Form submitted successfully!');
    form.submit();
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());    
}

const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    passwordInput.setAttribute("type", type);

    togglePassword.textContent = type === 'password' ? 'Show Password' : 'Hide Password';
});
