$(document).ready(function () {

    // Click manager to highlight all direct reports
    $(".manager").click(function () {
        $(this).next(".report").children(".employee").toggleClass("highlight");
    });

    // Hover employee to show contact information using next()
    $(".employee h3").hover(
        function () {
            $(this).next(".contact").show();
        },
        function () {
            $(this).next(".contact").hide();
        }
    );

    // Click department heading to highlight department members using children()
    $(".deptTitle").click(function () {
        $(this).parent().children(".employee, .report").addClass("departmentHighlight");
    });

    // Select random employee and highlight its siblings
    $("#randomEmployee").click(function () {

        let employees = $(".employee:not(.manager)");
        let randomIndex = Math.floor(Math.random() * employees.length);

        employees.removeClass("highlight");

        $(employees[randomIndex]).addClass("highlight");
        $(employees[randomIndex]).siblings(".employee").addClass("highlight");
    });

    // Collapse or expand the entire team using parent() and find()
    $("#collapseTeam").click(function () {
        $(".department").parent().find(".report").toggle();
    });

});