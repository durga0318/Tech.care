const API_URL =
    "https://fedskillstest.coalitiontechnologies.workers.dev";

async function fetchPatientData() {
    try {
        const credentials = btoa("coalition:skills-test");

        const response = await fetch(API_URL, {
            method: "GET",
            headers: {
                Authorization: `Basic ${credentials}`
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const patients = await response.json();

        const jessica = patients.find(
            patient => patient.name === "Jessica Taylor"
        );

        if (!jessica) {
            throw new Error("Jessica Taylor not found");
        }

        renderDashboard(jessica);

    } catch (error) {
        console.error(error);
        document.getElementById("patient-profile").textContent =
            "Unable to load patient information.";
    }
}

function renderDashboard(patient) {

    // Patient list
    document.getElementById("patient-list").innerHTML = `
        <div class="patient-item">
            <img src="${patient.profile_picture}" alt="">
            <h3>${patient.name}</h3>
            <p>${patient.gender}, ${patient.age}</p>
        </div>
    `;

    // Patient profile
    document.getElementById("patient-profile").innerHTML = `
        <img class="profile-picture"
             src="${patient.profile_picture}"
             alt="Jessica Taylor">

        <h2>${patient.name}</h2>

        <div class="profile-info">
            <p>Date of Birth: ${patient.date_of_birth}</p>
            <p>Gender: ${patient.gender}</p>
            <p>Phone: ${patient.phone_number}</p>
            <p>Emergency Contact: ${patient.emergency_contact}</p>
            <p>Insurance: ${patient.insurance_type}</p>
        </div>
    `;

    // Diagnosis history
    const history = patient.diagnosis_history || [];

    document.getElementById("diagnosis-list").innerHTML =
        history.map(item => `
            <div class="diagnosis-item">
                <h3>${item.month} ${item.year}</h3>
                <p>Systolic BP: ${
                    item.blood_pressure?.systolic?.value ?? "N/A"
                }</p>
                <p>Diastolic BP: ${
                    item.blood_pressure?.diastolic?.value ?? "N/A"
                }</p>
                <p>Heart Rate: ${
                    item.heart_rate?.value ?? "N/A"
                }</p>
            </div>
        `).join("");

    // Temporary blood pressure summary
    const latest = history[0];
    // Patient Vital Statistics

const vitalsGrid = document.getElementById("vitals-grid");

if (latest) {
    vitalsGrid.innerHTML = `
        <div class="vital-card">
            <h3>Blood Pressure</h3>
            <h2>
                ${latest.blood_pressure?.systolic?.value ?? "N/A"}
                /
                ${latest.blood_pressure?.diastolic?.value ?? "N/A"}
            </h2>
            <p>mmHg</p>
        </div>

        <div class="vital-card">
            <h3>Heart Rate</h3>
            <h2>${latest.heart_rate?.value ?? "N/A"}</h2>
            <p>bpm</p>
        </div>

        <div class="vital-card">
            <h3>Respiratory Rate</h3>
            <h2>${latest.respiratory_rate?.value ?? "N/A"}</h2>
            <p>breaths/min</p>
        </div>

        <div class="vital-card">
            <h3>Temperature</h3>
            <h2>${latest.temperature?.value ?? "N/A"}</h2>
            <p>°F</p>
        </div>
    `;
} else {
    vitalsGrid.innerHTML = "<p>No vital statistics available.</p>";
}

    document.getElementById("blood-pressure").textContent =
        latest
        ? `Latest: ${latest.blood_pressure?.systolic?.value ?? "N/A"} / ${
            latest.blood_pressure?.diastolic?.value ?? "N/A"
          } mmHg`
        : "No blood pressure history available.";
// Blood Pressure Chart

    const chartHistory = [...history].reverse();

const labels = chartHistory.map(item =>
    `${item.month} ${item.year}`
);

const systolicData = chartHistory.map(item =>
    item.blood_pressure?.systolic?.value ?? null
);

const diastolicData = chartHistory.map(item =>
    item.blood_pressure?.diastolic?.value ?? null
);

    const ctx = document
        .getElementById("bloodPressureChart")
        .getContext("2d");

    new Chart(ctx, {
        type: "line",

        data: {
            labels: labels,

            datasets: [
                {
                    label: "Systolic",
                    data: systolicData,
                    borderColor: "#e66fd2",
                    backgroundColor: "rgba(230,111,210,0.15)",
                    borderWidth: 3,
                    tension: 0.4
                },
                {
                    label: "Diastolic",
                    data: diastolicData,
                    borderColor: "#7355c7",
                    backgroundColor: "rgba(115,85,199,0.15)",
                    borderWidth: 3,
                    tension: 0.4
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    position: "top"
                }
            },

            scales: {
                y: {
                    beginAtZero: false,
                    title: {
                        display: true,
                        text: "Blood Pressure (mmHg)"
                    }
                }
            }
        }
    });
}

fetchPatientData();