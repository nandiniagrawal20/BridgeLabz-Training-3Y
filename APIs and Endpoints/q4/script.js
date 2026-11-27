// Fetch all three APIs simultaneously using Promise.all
Promise.all([
    fetch("http://localhost:3004/users"),
    fetch("http://localhost:3004/orders"),
    fetch("http://localhost:3004/products")
])
.then(function (responses) {

    // Check if any API response failed
    if (responses.some(response => !response.ok)) {
        throw new Error("API failed");
    }

    // Convert all responses to JSON
    return Promise.all(
        responses.map(response => response.json())
    );
})
.then(function (data) {

    let users = data[0];
    let orders = data[1];
    let products = data[2];

    // Display total counts
    document.getElementById("users").textContent = users.length;
    document.getElementById("orders").textContent = orders.length;
    document.getElementById("products").textContent = products.length;

    // Remove skeleton styles
    document.getElementById("users").className = "";
    document.getElementById("orders").className = "";
    document.getElementById("products").className = "";

})
.catch(function () {

    // Display warning if any API fails
    document.getElementById("warning").textContent =
        "Some data could not be loaded.";

    // Replace skeletons with error indicators
    document.getElementById("users").textContent = "Unavailable";
    document.getElementById("orders").textContent = "Unavailable";
    document.getElementById("products").textContent = "Unavailable";

    document.getElementById("users").className = "";
    document.getElementById("orders").className = "";
    document.getElementById("products").className = "";

});