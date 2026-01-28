document.addEventListener("DOMContentLoaded", () => {

  // ===== LOAD DATA =====
  const clinics = JSON.parse(localStorage.getItem("clinics")) || [];

  const params = new URLSearchParams(window.location.search);
  const clinicId = parseInt(params.get("id"));

  const clinic = clinics.find(c => c.id === clinicId);

  if (!clinic) {
    alert("Invalid clinic selected");
    window.location.href = "index.html";
    return;
  }

  // ===== HEADER =====
  document.getElementById("clinic-name").innerText = clinic.name;

  // ===== SUMMARY =====
  let critical = 0, warning = 0, safe = 0;

  clinic.medicines.forEach(med => {
    const risk = getMedicineRisk(med);
    if (risk === "critical") critical++;
    else if (risk === "warning") warning++;
    else safe++;
  });

  document.getElementById("summary").innerText =
    `🔴 ${critical} Critical | 🟡 ${warning} Warning | 🟢 ${safe} Safe`;

  // ===== INVENTORY MANAGEMENT (ONLY FOR LOGGED-IN HOSPITAL) =====
  const loggedInHospital = parseInt(localStorage.getItem("loggedInHospital"));

  if (clinic.id === loggedInHospital) {
    document.getElementById("manage-section").innerHTML = `
      <div class="clinic-card">
        <h3>Add Medicine</h3>

        <div class="form-row">
          <input id="med-name" placeholder="Medicine name" />
          <input id="med-qty" type="number" placeholder="Quantity" />

          <div class="date-wrapper">
            <input id="med-exp" type="date" />
            <span class="calendar-icon">📅</span>
          </div>

          <button id="add-btn">Add</button>
        </div>
      </div>
    `;

    document.getElementById("add-btn").addEventListener("click", addMedicine);
  }

  // ===== ADD MEDICINE =====
  function addMedicine() {
    const name = document.getElementById("med-name").value.trim();
    const quantity = parseInt(document.getElementById("med-qty").value);
    const expiry = document.getElementById("med-exp").value;

    if (!name || !quantity || !expiry) {
      alert("Please fill all fields");
      return;
    }

    clinic.medicines.push({ name, quantity, expiry });

    // SAVE BACK TO LOCAL STORAGE
    localStorage.setItem("clinics", JSON.stringify(clinics));

    location.reload();
  }

  // ===== SORT & RENDER TABLE =====
  const riskOrder = { critical: 0, warning: 1, safe: 2 };

  clinic.medicines
    .sort((a, b) => riskOrder[getMedicineRisk(a)] - riskOrder[getMedicineRisk(b)])
    .forEach(med => {
      const risk = getMedicineRisk(med);
      const daysLeft = daysToExpiry(med.expiry);

      const row = document.createElement("tr");
      row.className = risk;

      row.innerHTML = `
        <td>${med.name}</td>
        <td>${med.quantity}</td>
        <td>${med.expiry}</td>
        <td>${daysLeft}</td>
        <td>
          ${risk === "critical" ? "🔴 CRITICAL" :
            risk === "warning" ? "🟡 WARNING" : "🟢 SAFE"}
        </td>
      `;

      document.querySelector("#medicine-table tbody").appendChild(row);
    });

});
