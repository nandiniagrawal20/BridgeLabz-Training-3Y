$(document).ready(function () {

    // Apply border to products having discount
    $('[data-discount="true"]').addClass("discount");

    // Clicking product highlights its background
    $(".product").click(function () {

        $(this).toggleClass("highlight");

        // Show alert if product is out of stock
        if ($(this).attr("data-stock") === "unavailable") {
            alert("This product is currently out of stock!");
        }
    });

    // Hover over product to display additional details
    $(".product").hover(
        function () {
            $(this).find(".details").show();
        },
        function () {
            $(this).find(".details").hide();
        }
    );

    // Toggle selected class on favorite button
    $(".favorite").click(function (event) {

        // Prevent the product click event from triggering
        event.stopPropagation();

        $(this).toggleClass("selected");
    });

});