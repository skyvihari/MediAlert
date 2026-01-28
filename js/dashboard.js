document.addEventListener("DOMContentLoaded", () => {

  // ===== AUTH GUARD =====
  const loggedInId = parseInt(localStorage.getItem("loggedInHospital"));
  if (!loggedInId) {
    window.location.href = "login.html";
    return;
  }

  // ===== LOAD DATA =====
  const clinics = JSON.parse(localStorage.getItem("clinics")) || [];

  const myClinicDiv = document.getElementById("my-clinic");
  const otherClinicsDiv = document.getElementById("other-clinics");

  // ===== CLINIC RISK CALCULATION =====
  function getClinicRisk(medicines) {
    let risk = "safe";
    medicines.forEach(med => {
      const r = getMedicineRisk(med);
      if (r === "critical") risk = "critical";
      else if (r === "warning" && risk !== "critical") risk = "warning";
    });
    return risk;
  }

  // ===== RENDER CLINICS =====
  clinics.forEach(c => {
    const clinicRisk = getClinicRisk(c.medicines);

    const card = document.createElement("div");
    card.className = `clinic-card ${clinicRisk}`;

    if (c.id === loggedInId) {
      card.classList.add("my-clinic");
      card.innerHTML = `
        <h2>${c.name} <span class="you-badge">YOU</span></h2>
        <p>🏥 Manage your inventory</p>
        <a href="clinic.html?id=${c.id}" class="primary-btn">
          Manage Inventory →
        </a>
      `;
      myClinicDiv.appendChild(card);
    } else {
      card.innerHTML = `
        <h2>${c.name}</h2>
        <p>📞 ${c.email} | ${c.phone}</p>
        <a href="clinic.html?id=${c.id}">
          View Stock →
        </a>
      `;
      otherClinicsDiv.appendChild(card);
    }
  });

});
