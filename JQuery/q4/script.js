$(document).ready(function () {

    // Hide the first banner
    $("#hide").click(function () {
        $(".banner:first").hide();
    });

    // Show all banners
    $("#show").click(function () {
        $(".banner").show();
    });

    // Slide all banners upward
    $("#slideUp").click(function () {
        $(".banner").slideUp();
    });

    // Slide all banners downward
    $("#slideDown").click(function () {
        $(".banner").slideDown();
    });

    // Fade all banners out
    $("#fadeOut").click(function () {
        $(".banner").fadeOut();
    });

    // Fade all banners in
    $("#fadeIn").click(function () {
        $(".banner").fadeIn();
    });

    // Automatically rotate banners every 5 seconds
    let currentBanner = 0;
    let banners = $(".banner");

    // Initially display only the first banner
    banners.hide();
    banners.eq(currentBanner).show();

    setInterval(function () {

        banners.eq(currentBanner).fadeOut(500);

        currentBanner = (currentBanner + 1) % banners.length;

        banners.eq(currentBanner).fadeIn(500);

    }, 5000);

});