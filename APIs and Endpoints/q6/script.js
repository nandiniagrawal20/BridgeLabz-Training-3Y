document.getElementById("registrationForm").addEventListener("submit", async function (event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;

    let message = document.getElementById("message");

    message.textContent = "";

    try {

        // Check whether email already exists
        let response = await axios.get(
            "http://localhost:3006/users?email=" + encodeURIComponent(email)
        );

        let users = response.data;

        // Display duplicate email message
        if (users.length > 0) {

            message.textContent = "Email already registered.";
            message.style.color = "red";

            return;
        }

        // POST new user if email is unique
        await axios.post("http://localhost:3006/users", {
            name: name,
            email: email,
            password: password
        });

        // Display successful registration
        message.textContent = "Registration successful!";
        message.style.color = "green";

        // Reset form
        document.getElementById("registrationForm").reset();

    } catch (error) {

        message.textContent = "Registration failed. Please try again.";
        message.style.color = "red";

    }

});