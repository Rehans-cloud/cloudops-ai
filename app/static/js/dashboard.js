// SAMPLE DATA ONLY — Not real AWS metrics

const sampleMetrics = {
    instanceStatus: "Running",
    cpu: 34,
    memory: 67,
    networkIn: 12.8
};

const sampleAlerts = [
    {
        name: "CPU usage exceeded threshold",
        severity: "High",
        status: "Open",
        time: "2 mins ago"
    },
    {
        name: "Memory utilization warning",
        severity: "Medium",
        status: "Open",
        time: "10 mins ago"
    },
    {
        name: "Instance health check passed",
        severity: "Low",
        status: "Resolved",
        time: "20 mins ago"
    }
];

const sampleAI = `
<strong>Issue:</strong> Elevated CPU utilization detected.<br>
<strong>Possible cause:</strong> High workload or resource-intensive process.<br>
<strong>Recommendation:</strong> Review running processes, inspect logs,
and consider scaling if the workload remains elevated.
`;

function updateMetrics() {
    document.getElementById("instanceStatus").textContent =
        sampleMetrics.instanceStatus;

    document.getElementById("cpuValue").textContent =
        sampleMetrics.cpu + "%";

    document.getElementById("memoryValue").textContent =
        sampleMetrics.memory + "%";

    document.getElementById("networkValue").textContent =
        sampleMetrics.networkIn + " MB";

    document.getElementById("cpuBar").style.width =
        sampleMetrics.cpu + "%";

    document.getElementById("memoryBar").style.width =
        sampleMetrics.memory + "%";
}

function loadAlerts() {
    const tbody = document.getElementById("alertsBody");

    tbody.innerHTML = "";

    sampleAlerts.forEach(alert => {
        const row = document.createElement("tr");

        let severityClass = alert.severity.toLowerCase();

        row.innerHTML = `
            <td>${alert.name}</td>
            <td>
                <span class="severity ${severityClass}">
                    ${alert.severity}
                </span>
            </td>
            <td>${alert.status}</td>
            <td>${alert.time}</td>
        `;

        tbody.appendChild(row);
    });
}

function loadAIAnalysis() {
    document.getElementById("aiResult").innerHTML = sampleAI;
}

function refreshDashboard() {
    updateMetrics();
    loadAlerts();
    loadAIAnalysis();

    const now = new Date();

    document.getElementById("lastUpdated").textContent =
        "Demo data refreshed: " + now.toLocaleTimeString();
}

document.getElementById("refreshBtn").addEventListener(
    "click",
    refreshDashboard
);

// Initial page load
refreshDashboard();