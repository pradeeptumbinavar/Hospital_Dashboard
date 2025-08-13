document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("appointmentForm");
    const table = document.getElementById("appointmentsTable");

    const patientSelect = document.getElementById("appPatient");
    const doctorSelect = document.getElementById("appDoctor");
    const deptSelect = document.getElementById("appDept");

    function loadDropdowns() {
        patientSelect.innerHTML = '<option value="">Select Patient</option>';
        getData("patients").forEach(p => {
            patientSelect.innerHTML += `<option value="${p.name}">${p.name}</option>`;
        });

        doctorSelect.innerHTML = '<option value="">Select Doctor</option>';
        getData("doctors").forEach(d => {
            doctorSelect.innerHTML += `<option value="${d.name}">${d.name}</option>`;
        });

        deptSelect.innerHTML = '<option value="">Select Department</option>';
        getData("departments").forEach(dep => {
            deptSelect.innerHTML += `<option value="${dep.name}">${dep.name}</option>`;
        });
    }

    function renderAppointments() {
        table.innerHTML = "";
        getData("appointments").forEach(a => {
            table.innerHTML += `<tr><td>${a.patient}</td><td>${a.doctor}</td><td>${a.department}</td><td>${a.date}</td></tr>`;
        });
    }

    form.addEventListener("submit", e => {
        e.preventDefault();
        const appointments = getData("appointments");
        appointments.push({
            patient: patientSelect.value,
            doctor: doctorSelect.value,
            department: deptSelect.value,
            date: document.getElementById("appDate").value
        });
        saveData("appointments", appointments);
        form.reset();
        renderAppointments();
    });

    loadDropdowns();
    renderAppointments();
});
