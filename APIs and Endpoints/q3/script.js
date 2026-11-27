$(document).ready(function () {

    // Load tasks using query parameters
    function loadTasks(filter) {

        let url = "http://localhost:3003/tasks";

        // Apply query parameters based on selected filter
        if (filter === "completed") {
            url += "?completed=true";
        } else if (filter !== "all") {
            url += "?priority=" + filter;
        }

        $.ajax({
            url: url,
            method: "GET",

            success: function (tasks) {
                displayTasks(tasks);
            },

            error: function () {
                $("#taskList").html("<p>Unable to load tasks.</p>");
            }
        });
    }

    // Display tasks
    function displayTasks(tasks) {

        $("#taskList").empty();

        if (tasks.length === 0) {
            $("#taskList").html("<p>No tasks found.</p>");
            return;
        }

        tasks.forEach(function (task) {

            let taskHTML = `
                <article class="task">
                    <h2 class="${task.completed ? 'completed' : ''}">
                        ${task.title}
                    </h2>

                    <p>Priority: ${task.priority}</p>

                    <label>
                        <input type="checkbox"
                            class="completeTask"
                            data-id="${task.id}"
                            ${task.completed ? "checked" : ""}>
                        Completed
                    </label>
                </article>
            `;

            $("#taskList").append(taskHTML);
        });
    }

    // Reload tasks when dropdown changes
    $("#filter").change(function () {
        loadTasks($(this).val());
    });

    // PATCH request when task checkbox changes
    $("#taskList").on("change", ".completeTask", function () {

        let taskId = $(this).attr("data-id");
        let completed = $(this).is(":checked");

        $.ajax({
            url: "http://localhost:3003/tasks/" + taskId,
            method: "PATCH",
            contentType: "application/json",

            data: JSON.stringify({
                completed: completed
            }),

            success: function () {
                loadTasks($("#filter").val());
            },

            error: function () {
                alert("Unable to update task.");
                loadTasks($("#filter").val());
            }
        });
    });

    // Load all tasks initially
    loadTasks("all");

});