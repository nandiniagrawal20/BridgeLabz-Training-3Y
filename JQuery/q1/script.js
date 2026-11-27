$(document).ready(function () {

    // Display greeting based on the current time
    let hour = new Date().getHours();

    if (hour < 12) {
        $("#greeting").text("Good Morning!");
    } else if (hour < 18) {
        $("#greeting").text("Good Afternoon!");
    } else {
        $("#greeting").text("Good Evening!");
    }

    // Change greeting into a motivational quote
    $("#changeGreeting").click(function () {
        $("#greeting").text("Believe in yourself and never give up!");
    });

    // Toggle welcome message visibility
    $("#toggleMessage").click(function () {
        $("#welcomeMessage").toggle();
    });

    // Display alert when greeting is clicked
    $("#greeting").click(function () {
        alert("Welcome to our website!");
    });

});