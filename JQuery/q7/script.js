$(document).ready(function () {

    // Function to filter courses and highlight matching text
    function filterCourses() {

        let searchText = $("#search").val().toLowerCase();
        let matchedCount = 0;

        $(".course").each(function () {

            let course = $(this);
            let originalText = course.text();
            let title = course.find("h2").text().toLowerCase();
            let description = course.find("p").text().toLowerCase();

            // Match course title or description
            if (title.includes(searchText) || description.includes(searchText)) {

                course.show();
                matchedCount++;

                // Highlight matching text using CSS
                if (searchText !== "") {
                    course.css("background-color", "#fff3b0");
                } else {
                    course.css("background-color", "white");
                }

            } else {
                course.hide();
            }
        });

        // Display matched course count
        $("#count").text("Courses found: " + matchedCount);
    }

    // Filter courses whenever a key is released
    $("#search").keyup(function () {
        filterCourses();
    });

    // Clear search and display all courses
    $("#clear").click(function () {
        $("#search").val("");
        $(".course").show().css("background-color", "white");

        $("#count").text("Courses found: " + $(".course").length);
    });

    // Initial course count
    $("#count").text("Courses found: " + $(".course").length);

});