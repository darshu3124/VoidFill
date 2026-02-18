function validateInput(username, password) {
    if (!username || !password) {
        alert("Username and password are required.");
        return false;
    }
    return true;
}

function handleLogin(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (validateInput(username, password)) {
        // Send login data to the server
        fetch('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({ username, password }),
        })
            .then(response => {
                if (response.ok) {
                    // Redirect to index.html on successful login
                    window.location.href = '/';
                } else {
                    // Handle login failure
                    alert("Invalid username or password.");
                }
            })
            .catch(error => {
                console.error('Error during login:', error);
                alert("An error occurred. Please try again later.");
            });
    }
}

document.getElementById("loginForm").addEventListener("submit", handleLogin);