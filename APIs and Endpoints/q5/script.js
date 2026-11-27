// Fetch timetable for selected day
function loadTimetable(day) {

    let url = "http://localhost:3005/timetable?day=" + day;

    fetch(url)
    .then(function (response) {
        return response.json();
    })
    .then(function (classes) {

        let container = document.getElementById("timetable");

        container.innerHTML = "";

        // Display message if no classes are found
        if (classes.length === 0) {
            container.innerHTML = "<p>No classes today.</p>";
            return;
        }

        // Render timetable dynamically
        classes.forEach(function (item) {

            let card = document.createElement("article");

            card.className = "classCard";

            card.innerHTML = `
                <h2>${item.subject}</h2>
                <p>Faculty: ${item.faculty}</p>
                <p>Time: ${item.time}</p>
            `;

            container.appendChild(card);
        });

    })
    .catch(function () {
        document.getElementById("timetable").innerHTML =
            "<p>Unable to load timetable.</p>";
    });
}

// Fetch timetable whenever day changes
document.getElementById("day").addEventListener("change", function () {

    loadTimetable(this.value);

});

// Load Monday timetable initially
loadTimetable("Monday");