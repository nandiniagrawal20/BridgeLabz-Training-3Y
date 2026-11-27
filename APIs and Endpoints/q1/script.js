$(document).ready(function () {

    // Search products whenever user types
    $("#search").keyup(function () {

        let searchValue = $(this).val().trim();

        // Show loading indicator
        $("#loading").text("Loading...");
        $("#results").empty();

        // Send GET request with query parameter
        $.ajax({
            url: "http://localhost:3001/products?q=" + encodeURIComponent(searchValue),
            method: "GET",

            success: function (products) {

                $("#loading").text("");

                // Display message if no products are found
                if (products.length === 0) {
                    $("#results").html("<p>No products found.</p>");
                    return;
                }

                // Display product details
                products.forEach(function (product) {

                    let card = `
                        <article class="product">
                            <img src="${product.image}" alt="${product.name}">
                            <h2>${product.name}</h2>
                            <p>Price: ₹${product.price}</p>
                        </article>
                    `;

                    $("#results").append(card);
                });
            },

            error: function () {
                $("#loading").text("Unable to load products.");
            }
        });

    });

});