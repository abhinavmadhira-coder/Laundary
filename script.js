// Store laundry data locally
let laundryData = JSON.parse(localStorage.getItem("laundryData")) || [];

// Track laundry
function trackLaundry() {
  const name = document.getElementById("studentName").value;
  const id = document.getElementById("laundryId").value;
  const resultDiv = document.getElementById("trackResult");

  const record = laundryData.find(item => item.name === name && item.id === id);

  if (record) {
    resultDiv.innerHTML = `<p>Status: ${record.status}</p>`;
    if (record.status === "Ready") {
      alert("✅ Your laundry is ready for pickup!");
    }
  } else {
    resultDiv.innerHTML = "<p>No record found.</p>";
  }
}

// Admin update
function updateStatus() {
  const name = document.getElementById("adminName").value;
  const id = document.getElementById("adminId").value;
  const status = document.getElementById("statusSelect").value;

  let record = laundryData.find(item => item.name === name && item.id === id);

  if (record) {
    record.status = status;
  } else {
    laundryData.push({ name, id, status });
  }

  localStorage.setItem("laundryData", JSON.stringify(laundryData));
  alert("Status updated successfully!");
}
