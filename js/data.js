// ===============================
// MASTER DATA SOURCE – REALISTIC
// ===============================

const defaultClinics = [
  {
    id: 1,
    name: "Shanti NGO Clinic",
    email: "shanti@ngo.org",
    phone: "+91 9000000001",
    medicines: [
      { name: "Paracetamol", quantity: 150, expiry: "2026-03-20" },
      { name: "Amoxicillin", quantity: 60, expiry: "2026-02-08" },
      { name: "Ibuprofen", quantity: 70, expiry: "2026-01-30" },
      { name: "ORS Sachet", quantity: 300, expiry: "2026-06-15" },
      { name: "Azithromycin", quantity: 40, expiry: "2026-02-18" },
      { name: "Cough Syrup", quantity: 55, expiry: "2026-02-02" },
      { name: "Betadine Solution", quantity: 35, expiry: "2027-04-01" },
      { name: "Vitamin B Complex", quantity: 120, expiry: "2026-09-10" }
    ]
  },

  {
    id: 2,
    name: "Rural Care Center",
    email: "ruralcare@ngo.org",
    phone: "+91 9000000002",
    medicines: [
      { name: "Paracetamol", quantity: 130, expiry: "2026-03-05" },
      { name: "Metformin", quantity: 90, expiry: "2026-07-20" },
      { name: "Insulin Injection", quantity: 25, expiry: "2026-02-01" },
      { name: "Amlodipine", quantity: 70, expiry: "2026-06-10" },
      { name: "ORS Sachet", quantity: 220, expiry: "2026-05-18" },
      { name: "Cefixime", quantity: 30, expiry: "2026-02-12" },
      { name: "Antacid Syrup", quantity: 50, expiry: "2026-04-15" }
    ]
  },

  {
    id: 3,
    name: "City Health Clinic",
    email: "cityhealth@ngo.org",
    phone: "+91 9000000003",
    medicines: [
      { name: "Ceftriaxone Injection", quantity: 40, expiry: "2026-02-10" },
      { name: "Normal Saline", quantity: 150, expiry: "2027-01-01" },
      { name: "Pain Relief Gel", quantity: 80, expiry: "2026-08-22" },
      { name: "Vitamin C Tablets", quantity: 140, expiry: "2026-10-15" },
      { name: "Antiseptic Solution", quantity: 60, expiry: "2027-03-01" },
      { name: "Surgical Masks", quantity: 500, expiry: "2028-01-01" },
      { name: "Disposable Gloves", quantity: 800, expiry: "2028-01-01" }
    ]
  },

  {
    id: 4,
    name: "Hope Community Health",
    email: "hope@ngo.org",
    phone: "+91 9000000004",
    medicines: [
      { name: "Iron Tablets", quantity: 250, expiry: "2026-11-10" },
      { name: "Folic Acid", quantity: 220, expiry: "2026-09-15" },
      { name: "Calcium Syrup", quantity: 45, expiry: "2026-02-22" },
      { name: "Paracetamol", quantity: 110, expiry: "2026-03-28" },
      { name: "Albendazole", quantity: 90, expiry: "2026-06-01" },
      { name: "ORS Sachet", quantity: 200, expiry: "2026-06-20" }
    ]
  },

  {
    id: 5,
    name: "Jan Seva Hospital",
    email: "janseva@ngo.org",
    phone: "+91 9000000005",
    medicines: [
      { name: "Surgical Gloves", quantity: 600, expiry: "2028-01-01" },
      { name: "Sutures", quantity: 150, expiry: "2027-06-01" },
      { name: "Antibiotic Ointment", quantity: 75, expiry: "2026-05-05" },
      { name: "Painkillers", quantity: 130, expiry: "2026-03-12" },
      { name: "Anesthesia Injection", quantity: 20, expiry: "2026-02-05" },
      { name: "IV Cannula", quantity: 200, expiry: "2027-12-01" }
    ]
  },

  {
    id: 6,
    name: "Sarvodaya Health Center",
    email: "sarvodaya@ngo.org",
    phone: "+91 9000000006",
    medicines: [
      { name: "Aspirin", quantity: 100, expiry: "2026-04-18" },
      { name: "Clopidogrel", quantity: 60, expiry: "2026-02-22" },
      { name: "Atorvastatin", quantity: 80, expiry: "2026-07-10" },
      { name: "BP Monitor Cuffs", quantity: 20, expiry: "2028-01-01" },
      { name: "ECG Gel", quantity: 35, expiry: "2026-06-01" }
    ]
  },

  {
    id: 7,
    name: "LifeCare NGO Hospital",
    email: "lifecare@ngo.org",
    phone: "+91 9000000007",
    medicines: [
      { name: "IV Fluids", quantity: 300, expiry: "2027-01-01" },
      { name: "Pain Injection", quantity: 40, expiry: "2026-02-05" },
      { name: "Antibiotic Injection", quantity: 50, expiry: "2026-01-29" },
      { name: "Emergency Adrenaline", quantity: 15, expiry: "2026-02-01" },
      { name: "Oxygen Masks", quantity: 60, expiry: "2028-01-01" }
    ]
  },

  {
    id: 8,
    name: "Arogya Rural Hospital",
    email: "arogya@ngo.org",
    phone: "+91 9000000008",
    medicines: [
      { name: "Anti-malarial Tablets", quantity: 120, expiry: "2026-06-12" },
      { name: "ORS Sachet", quantity: 350, expiry: "2026-07-01" },
      { name: "Paracetamol", quantity: 140, expiry: "2026-03-18" },
      { name: "Doxycycline", quantity: 55, expiry: "2026-04-05" },
      { name: "Mosquito Repellent Cream", quantity: 80, expiry: "2027-03-01" }
    ]
  },

  {
    id: 9,
    name: "Seva Trust Clinic",
    email: "seva@ngo.org",
    phone: "+91 9000000009",
    medicines: [
      { name: "Eye Drops", quantity: 70, expiry: "2026-02-14" },
      { name: "Ear Drops", quantity: 50, expiry: "2026-01-30" },
      { name: "Antihistamine", quantity: 110, expiry: "2026-04-05" },
      { name: "Antibiotic Eye Ointment", quantity: 35, expiry: "2026-02-10" }
    ]
  },

  {
    id: 10,
    name: "Unity Health NGO",
    email: "unity@ngo.org",
    phone: "+91 9000000010",
    medicines: [
      { name: "Emergency Trauma Kit", quantity: 12, expiry: "2027-01-01" },
      { name: "Salbutamol Inhaler", quantity: 45, expiry: "2026-02-28" },
      { name: "Oxygen Masks", quantity: 70, expiry: "2028-01-01" },
      { name: "Sterile Gauze", quantity: 300, expiry: "2027-06-01" },
      { name: "Pain Relief Tablets", quantity: 120, expiry: "2026-03-10" }
    ]
  }
];

// ===============================
// LOAD & PERSIST DATA
// ===============================
const clinics = JSON.parse(localStorage.getItem("clinics")) || defaultClinics;
localStorage.setItem("clinics", JSON.stringify(clinics));
