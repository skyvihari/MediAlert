// ===== REDIRECT IF NOT LOGGED IN =====
if (
  window.location.pathname.includes("index") &&
  localStorage.getItem("isLoggedIn") !== "true"
) {
  window.location.href = "login.html";
}

// ===== POPULATE HOSPITAL DROPDOWN =====
document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("hospital-select");
  if (!select) return;

  clinics.forEach(c => {
    const option = document.createElement("option");
    option.value = c.id;
    option.textContent = c.name;
    select.appendChild(option);
  });
});

// ===== LOGIN =====
function login() {
  const hospitalId = document.getElementById("hospital-select").value;
  const password = document.getElementById("password").value;

  if (!hospitalId || !password) {
    alert("Please fill all fields");
    return;
  }

  if (password !== "demo123") {
    alert("Incorrect password");
    return;
  }

  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("loggedInHospital", hospitalId);

  window.location.href = "index.html";
}

// ===== LOGOUT =====
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
