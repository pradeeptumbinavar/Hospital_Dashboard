// js/dashboard.js
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("countPatients").innerText = getData("patients").length;
    document.getElementById("countDoctors").innerText = getData("doctors").length;
    document.getElementById("countDepartments").innerText = getData("departments").length;
    document.getElementById("countAppointments").innerText = getData("appointments").length;
});
