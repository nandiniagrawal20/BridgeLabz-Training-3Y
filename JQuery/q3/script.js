$(document).ready(function () {

    // Click question to toggle its answer
    $(".question").click(function () {
        $(this).next(".answer").toggle();
    });

    // Change question color when hovered
    $(".question").hover(
        function () {
            $(this).css("color", "blue");
        },
        function () {
            $(this).css("color", "black");
        }
    );

    // Double click collapses all answers
    $(".question").dblclick(function () {
        $(".answer").hide();
    });

    // Highlight parent FAQ when input receives focus
    $("input").focus(function () {
        $(this).closest(".faq").addClass("highlight");
    });

    // Reset parent background when input loses focus
    $("input").blur(function () {
        $(this).closest(".faq").removeClass("highlight");
    });

});