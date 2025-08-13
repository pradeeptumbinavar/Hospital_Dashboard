document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("patientForm");
    const table = document.getElementById("patientsTable");

    function renderPatients() {
        table.innerHTML = "";
        getData("patients").forEach(p => {
            table.innerHTML += `<tr><td>${p.name}</td><td>${p.age}</td></tr>`;
        });
    }

    form.addEventListener("submit", e => {
        e.preventDefault();
        const patients = getData("patients");
        patients.push({
            name: document.getElementById("patientName").value,
            age: document.getElementById("patientAge").value
        });
        saveData("patients", patients);
        form.reset();
        renderPatients();
    });

    renderPatients();
});
