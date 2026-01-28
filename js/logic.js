// Calculate days left until expiry
function daysToExpiry(date) {
  const today = new Date();
  const expiryDate = new Date(date);

  // Normalize times to avoid timezone issues
  today.setHours(0, 0, 0, 0);
  expiryDate.setHours(0, 0, 0, 0);

  const diffTime = expiryDate - today;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

// Determine medicine risk level
function getMedicineRisk(med) {
  const daysLeft = daysToExpiry(med.expiry);

  if (daysLeft <= 0) return "critical";      // expired
  if (daysLeft <= 5) return "critical";      // near expiry
  if (daysLeft <= 15) return "warning";      // upcoming risk
  return "safe";
}
