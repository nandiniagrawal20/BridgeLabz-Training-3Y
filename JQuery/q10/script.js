$(document).ready(function () {

    // Array to store already registered emails
    let registeredEmails = [
        "user@example.com",
        "student@example.com"
    ];

    // Validate form when submitted
    $("#registrationForm").submit(function (event) {

        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let password = $("#password").val();

        let valid = true;

        // Reset previous error and success messages
        $("#error").text("");
        $("#success").text("");

        // Reset input borders
        $("input").css("border", "1px solid gray");

        let errors = [];

        // Validate name
        if (name === "") {
            $("#name").css("border", "2px solid red");
            errors.push("Name is required.");
            valid = false;
        }

        // Validate email format
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            $("#email").css("border", "2px solid red");
            errors.push("Enter a valid email address.");
            valid = false;
        }

        // Check email uniqueness
        if (emailPattern.test(email) && registeredEmails.includes(email.toLowerCase())) {
            $("#email").css("border", "2px solid red");
            errors.push("Email is already registered.");
            valid = false;
        }

        // Validate password length
        if (password.length < 8) {
            $("#password").css("border", "2px solid red");
            errors.push("Password must contain at least 8 characters.");
            valid = false;
        }

        // Display errors or success message
        if (!valid) {
            $("#error").html(errors.join("<br>"));
        } else {
            $("#success").text("Registration successful!");

            // Add email to registered email list
            registeredEmails.push(email.toLowerCase());

            // Reset form after successful registration
            $("#registrationForm")[0].reset();
        }

    });

});