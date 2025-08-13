document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("doctorForm");
    const table = document.getElementById("doctorsTable");
    const deptSelect = document.getElementById("docDept");

    function loadDepartments() {
        deptSelect.innerHTML = '<option value="">Select Department</option>';
        getData("departments").forEach(d => {
            deptSelect.innerHTML += `<option value="${d.name}">${d.name}</option>`;
        });
    }

    function renderDoctors() {
        table.innerHTML = "";
        getData("doctors").forEach(doc => {
            table.innerHTML += `<tr><td>${doc.name}</td><td>${doc.specialty}</td><td>${doc.department}</td></tr>`;
        });
    }

    form.addEventListener("submit", e => {
        e.preventDefault();
        const doctors = getData("doctors");
        doctors.push({
            name: document.getElementById("docName").value,
            specialty: document.getElementById("docSpecialty").value,
            department: document.getElementById("docDept").value
        });
        saveData("doctors", doctors);
        form.reset();
        renderDoctors();
    });

    loadDepartments();
    renderDoctors();
});
