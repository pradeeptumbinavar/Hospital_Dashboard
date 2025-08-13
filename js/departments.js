document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("departmentForm");
    const table = document.getElementById("departmentsTable");

    function renderDepartments() {
        table.innerHTML = "";
        getData("departments").forEach(d => {
            table.innerHTML += `<tr><td>${d.name}</td><td>${d.desc}</td></tr>`;
        });
    }

    form.addEventListener("submit", e => {
        e.preventDefault();
        const departments = getData("departments");
        departments.push({
            name: document.getElementById("deptName").value,
            desc: document.getElementById("deptDesc").value
        });
        saveData("departments", departments);
        form.reset();
        renderDepartments();
    });

    renderDepartments();
});
