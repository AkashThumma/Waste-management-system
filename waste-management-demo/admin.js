let reports = [];

function loadReports() {
  let saved = localStorage.getItem("reports");
  if (saved) {
    reports = JSON.parse(saved);
  }
  displayAdminReports();
  updateCounts();
  drawChart();
}

function displayAdminReports() {
  let table = document.getElementById("adminTable");
  table.innerHTML = `
    <tr>
      <th>Waste Type</th>
      <th>Location</th>
      <th>Status</th>
      <th>Action</th>
    </tr>`;

  reports.forEach((r, index) => {
    let row = `<tr>
      <td>${r.type}</td>
      <td>${r.location}</td>
      <td>${r.status}</td>
      <td>
        <button onclick="markCompleted(${index})">Mark Completed</button>
      </td>
    </tr>`;
    table.innerHTML += row;
  });
}

function markCompleted(index) {
  reports[index].status = "Completed";
  localStorage.setItem("reports", JSON.stringify(reports));
  displayAdminReports();
  updateCounts();
  drawChart();
}

function updateCounts() {
  let total = reports.length;
  let pending = reports.filter(r => r.status === "Pending").length;
  let completed = reports.filter(r => r.status === "Completed").length;

  document.getElementById("totalReports").textContent = total;
  document.getElementById("pendingReports").textContent = pending;
  document.getElementById("completedReports").textContent = completed;
}

function drawChart() {
  let ctx = document.getElementById("wasteChart").getContext("2d");

  let bio = reports.filter(r => r.type === "Biodegradable").length;
  let rec = reports.filter(r => r.type === "Recyclable").length;
  let haz = reports.filter(r => r.type === "Hazardous").length;

  new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Biodegradable", "Recyclable", "Hazardous"],
      datasets: [{
        data: [bio, rec, haz],
        backgroundColor: ["#4CAF50", "#2196F3", "#FF5252"]
      }]
    }
  });
}

window.onload = loadReports;
