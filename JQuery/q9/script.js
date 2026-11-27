// Version 1 handles carousel and active widget
$v1(document).ready(function () {

    let slideNumber = 1;

    // Carousel slider rotation
    $v1("#nextSlide").click(function () {

        slideNumber++;

        if (slideNumber > 5) {
            slideNumber = 1;
        }

        $v1("#slide").text("Slide " + slideNumber);
    });

    // Highlight active widget using version 1
    $v1(".widget").click(function () {

        $v1(".widget").removeClass("active");
        $v1(this).addClass("active");
    });

});

// Version 2 handles modal and tooltips
$v2(document).ready(function () {

    // Display notification modal
    $v2("#notification").click(function () {
        $v2("#modal").fadeIn();
    });

    // Close notification modal
    $v2("#closeModal").click(function () {
        $v2("#modal").fadeOut();
    });

    // Tooltip on hover using version 2
    $v2(".tooltip").hover(
        function () {
            $v2(this).css("color", "red");
        },
        function () {
            $v2(this).css("color", "blue");
        }
    );

});