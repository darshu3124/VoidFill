const studentLogin = () => {
    const form = document.getElementById('student-login-form');
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (validateInput(username, password)) {
            // Handle successful login (e.g., redirect to student dashboard)
            console.log('Login successful for student:', username);
        } else {
            // Handle login failure (e.g., show error message)
            console.error('Invalid username or password');
        }
    });
};

const validateInput = (username, password) => {
    // Simple validation logic (can be expanded)
    return username.trim() !== '' && password.trim() !== '';
};

// Initialize the student login functionality when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', studentLogin);