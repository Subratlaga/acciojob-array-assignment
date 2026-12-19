// Initial employee array provided in the assignment.
let employees = [
    { id: 1, name: "john", age: "18", profession: "developer" },
    { id: 2, name: "jack", age: "20", profession: "developer" },
    { id: 3, name: "karen", age: "19", profession: "admin" }
];

// Helpers used by the demo page. The assignment functions are kept separate.
const outputElement = document.getElementById("output");
const employeeTable = document.getElementById("employee-table");
const employeeCount = document.getElementById("employee-count");

function showOutput(value) {
    const formatted = typeof value === "string" ? value : JSON.stringify(value, null, 2);
    outputElement.textContent = formatted;
}

function renderEmployees() {
    employeeTable.innerHTML = "";
    employees.forEach((employee) => {
        const row = document.createElement("tr");
        [employee.id, employee.name, employee.age, employee.profession].forEach((value) => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });
        employeeTable.appendChild(row);
    });
    employeeCount.textContent = `${employees.length} employee${employees.length === 1 ? "" : "s"}`;
}

// 1. Print all developers using map().
function PrintDeveloperbyMap() {
    const developers = [];
    employees.map((employee) => {
        if (employee.profession === "developer") {
            console.log(employee);
            developers.push(employee);
        }
    });
    showOutput(developers);
    return developers;
}

// 2. Print all developers using forEach().
function PrintDeveloperbyForEach() {
    const developers = [];
    employees.forEach((employee) => {
        if (employee.profession === "developer") {
            console.log(employee);
            developers.push(employee);
        }
    });
    showOutput(developers);
    return developers;
}

// 3. Add the employee specified in the assignment.
function addData() {
    const newEmployee = {
        id: 4,
        name: "susan",
        age: "20",
        profession: "intern"
    };
    employees.push(newEmployee);
    console.log(employees);
    showOutput(employees);
    renderEmployees();
    return employees;
}

// 4. Remove every employee whose profession is admin.
function removeAdmin() {
    employees = employees.filter((employee) => employee.profession !== "admin");
    console.log(employees);
    showOutput(employees);
    renderEmployees();
    return employees;
}

// 5. Create three different employees and concatenate both arrays.
function ConcatinateArray() {
    const additionalEmployees = [
        { id: 5, name: "mike", age: "22", profession: "designer" },
        { id: 6, name: "sarah", age: "24", profession: "manager" },
        { id: 7, name: "david", age: "21", profession: "tester" }
    ];
    const combinedArray = employees.concat(additionalEmployees);
    console.log(combinedArray);
    showOutput(combinedArray);
    return combinedArray;
}

// Connect the page buttons to the assignment functions.
document.querySelectorAll("[data-task]").forEach((button) => {
    button.addEventListener("click", () => {
        const tasks = {
            map: PrintDeveloperbyMap,
            foreach: PrintDeveloperbyForEach,
            add: addData,
            remove: removeAdmin,
            concat: ConcatinateArray
        };
        tasks[button.dataset.task]();
    });
});

document.getElementById("clear-output").addEventListener("click", () => {
    showOutput("Select a task to see its output.");
});

renderEmployees();
