document.addEventListener('DOMContentLoaded', () => {
    const employeeForm = document.getElementById("employeeForm");
    const employeeTable = document.getElementById("employeeTable").getElementsByTagName("tbody")[0];
    const apiBaseUrl = "http://localhost:8080/api/employees";

    fetchEmployees();

    employeeForm.addEventListener("submit", (e) => {
        e.preventDefault();
        saveEmployee();
    });

    function fetchEmployees() {
        fetch(apiBaseUrl)
            .then(res => res.ok ? res.json() : Promise.reject('Error fetching'))
            .then(data => displayEmployees(data))
            .catch(err => alert('Error loading employees. Is the backend running?'));
    }

    function displayEmployees(employees) {
        employeeTable.innerHTML = "";
        employees.forEach(emp => {
            const row = employeeTable.insertRow();
            row.innerHTML = `
                <td>${emp.id}</td>
                <td>${emp.firstName}</td>
                <td>${emp.lastName}</td>
                <td>${emp.email}</td>
                <td>
                    <button onclick="editEmployee(${emp.id})">Edit</button>
                    <button onclick="deleteEmployee(${emp.id})">Delete</button>
                </td>
            `;
        });
    }

    function saveEmployee() {
        const id = document.getElementById("employeeId").value;
        const employeeData = {
            firstName: document.getElementById("firstName").value,
            lastName: document.getElementById("lastName").value,
            email: document.getElementById("email").value
        };

        const method = id ? "PUT" : "POST";
        const url = id ? `${apiBaseUrl}/${id}` : apiBaseUrl;

        fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(employeeData)
        })
        .then(res => res.ok ? res.json() : Promise.reject('Error saving'))
        .then(() => {
            employeeForm.reset();
            document.getElementById("employeeId").value = "";
            fetchEmployees();
            alert(`Employee ${id ? 'updated' : 'added'} successfully!`);
        })
        .catch(err => alert('Error saving employee. Try again.'));
    }

    window.editEmployee = function(id) {
        fetch(`${apiBaseUrl}/${id}`)
            .then(res => res.ok ? res.json() : Promise.reject('Error fetching'))
            .then(emp => {
                document.getElementById("employeeId").value = emp.id;
                document.getElementById("firstName").value = emp.firstName;
                document.getElementById("lastName").value = emp.lastName;
                document.getElementById("email").value = emp.email;
                document.querySelector('.form-container').scrollIntoView({ behavior: 'smooth' });
            })
            .catch(err => alert('Error loading employee data.'));
    };

    window.deleteEmployee = function(id) {
        if (confirm('Are you sure you want to delete this employee?')) {
            fetch(`${apiBaseUrl}/${id}`, { method: 'DELETE' })
                .then(res => res.ok ? fetchEmployees() : Promise.reject('Error deleting'))
                .then(() => alert('Employee deleted successfully!'))
                .catch(err => alert('Error deleting employee.'));
        }
    };
});
