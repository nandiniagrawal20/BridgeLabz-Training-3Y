$(document).ready(function () {

    // Function to display success message dynamically
    function showMessage(text) {
        $("#message").text(text);

        // Remove message after 3 seconds
        setTimeout(function () {
            $("#message").text("");
        }, 3000);
    }

    // Subscribe to a topic using delegated event handling
    $("#topics").on("click", ".subscribe", function () {
        $(this).siblings(".unsubscribe").prop("disabled", false);
        $(this).prop("disabled", true);

        showMessage("Subscribed successfully!");
    });

    // Unsubscribe from a topic
    $("#topics").on("click", ".unsubscribe", function () {
        $(this).siblings(".subscribe").prop("disabled", false);
        $(this).prop("disabled", true);

        showMessage("Unsubscribed successfully!");
    });

    // Dynamically add new topic
    $("#addTopic").click(function () {

        let topicName = $("#newTopic").val().trim();

        if (topicName === "") {
            alert("Please enter a topic!");
            return;
        }

        let newTopic = `
            <div class="topic">
                <span>${$("<div>").text(topicName).html()}</span>
                <button class="subscribe">Subscribe</button>
                <button class="unsubscribe" disabled>Unsubscribe</button>
                <button class="remove">Remove</button>
            </div>
        `;

        $("#topics").append(newTopic);

        $("#newTopic").val("");
        showMessage("New topic added!");
    });

    // Remove specific topic and detach its click events using off()
    $("#topics").on("click", ".remove", function () {

        let topic = $(this).closest(".topic");

        topic.find(".subscribe, .unsubscribe, .remove").off("click");

        topic.remove();

        showMessage("Topic removed successfully!");
    });

});