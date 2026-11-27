// Fetch employees using XMLHttpRequest
function loadEmployees() {

    let xhr = new XMLHttpRequest();

    xhr.open("GET", "http://localhost:3002/employees", true);

    xhr.onload = function () {

        if (xhr.status === 200) {

            let employees = JSON.parse(xhr.responseText);

            displayEmployees(employees);

        } else {
            document.getElementById("error").textContent =
                "Unable to load employees.";
        }
    };

    xhr.onerror = function () {
        document.getElementById("error").textContent =
            "Server error.";
    };

    xhr.send();
}

// Display employees
function displayEmployees(employees) {

    let container = document.getElementById("employeeList");

    container.innerHTML = "";

    employees.forEach(function (employee) {

        let div = document.createElement("article");

        div.className = "employee";

        div.innerHTML = `
            <h2>${employee.name}</h2>
            <p class="${employee.status}">
                Status: ${employee.status}
            </p>
            <button>Toggle Status</button>
        `;

        let button = div.querySelector("button");

        button.onclick = function () {
            toggleStatus(employee, div);
        };

        container.appendChild(div);
    });
}

// Toggle employee status using PATCH
function toggleStatus(employee, div) {

    let oldStatus = employee.status;

    let newStatus = oldStatus === "active"
        ? "inactive"
        : "active";

    // Update UI immediately
    employee.status = newStatus;

    div.querySelector("p").textContent = "Status: " + newStatus;
    div.querySelector("p").className = newStatus;

    document.getElementById("error").textContent = "";

    let xhr = new XMLHttpRequest();

    xhr.open(
        "PATCH",
        "http://localhost:3002/employees/" + employee.id,
        true
    );

    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {

        if (xhr.status < 200 || xhr.status >= 300) {

            // Revert UI if request fails
            employee.status = oldStatus;

            div.querySelector("p").textContent =
                "Status: " + oldStatus;

            div.querySelector("p").className = oldStatus;

            document.getElementById("error").textContent =
                "Failed to update status.";
        }
    };

    xhr.onerror = function () {

        // Revert UI if connection fails
        employee.status = oldStatus;

        div.querySelector("p").textContent =
            "Status: " + oldStatus;

        div.querySelector("p").className = oldStatus;

        document.getElementById("error").textContent =
            "Network error. Status reverted.";
    };

    xhr.send(JSON.stringify({
        status: newStatus
    }));
}

// Load employees when page opens
loadEmployees();