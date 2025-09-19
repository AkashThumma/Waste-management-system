let reports = [];

document.getElementById("reportForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let type = document.getElementById("wasteType").value;
  let location = document.getElementById("location").value;

  let newReport = { type: type, location: location, status: "Pending" };
  reports.push(newReport);

  displayReports();
});

function displayReports() {
  let table = document.getElementById("statusTable");
  table.innerHTML = `
    <tr>
      <th>Waste Type</th>
      <th>Location</th>
      <th>Status</th>
    </tr>`;

  reports.forEach(r => {
    let row = `<tr>
      <td>${r.type}</td>
      <td>${r.location}</td>
      <td>${r.status}</td>
    </tr>`;
    table.innerHTML += row;
  });

  localStorage.setItem("reports", JSON.stringify(reports));
}

window.onload = () => {
  let saved = localStorage.getItem("reports");
  if (saved) {
    reports = JSON.parse(saved);
    displayReports();
  }
};
