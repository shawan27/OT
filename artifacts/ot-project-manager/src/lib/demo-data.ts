export interface CostItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  actualUnitCost: number;
  marginPercent: number;
  doctorUnitPrice: number;
  totalActualCost: number;
  totalDoctorPrice: number;
  profit: number;
}

export interface Payment {
  id: string;
  title: string;
  amount: number;
  date: string;
  mode: "Cash" | "UPI" | "Bank Transfer" | "Cheque" | "Other";
  status: "Received" | "Pending" | "Overdue";
  notes: string;
}

export interface Expense {
  id: string;
  title: string;
  category: "Vendor" | "Labour" | "Transport" | "Material" | "Food/Stay" | "Emergency" | "Other";
  amount: number;
  date: string;
  paidTo: string;
  notes: string;
}

export interface Project {
  id: string;
  name: string;
  hospital: string;
  doctor: string;
  phone: string;
  city: string;
  type: "Modular OT" | "ICU Setup" | "Clean Room" | "Hospital Renovation" | "Medical Gas Pipeline" | "Other";
  startDate: string;
  deadline: string;
  status: "Planning" | "In Progress" | "On Hold" | "Completed" | "Payment Pending";
  notes: string;
  quotedAmount: number;
  costItems: CostItem[];
  payments: Payment[];
  expenses: Expense[];
  createdAt: string;
}

export const DEMO_PROJECTS: Project[] = [
  {
    id: "p1",
    name: "City Care Hospital OT Setup",
    status: "In Progress",
    type: "Modular OT",
    city: "Mumbai",
    doctor: "Dr. Rajesh Sharma",
    phone: "9876543210",
    hospital: "City Care Multi-Specialty Hospital",
    startDate: "2025-01-10",
    deadline: "2025-04-30",
    notes: "",
    quotedAmount: 4200000,
    createdAt: new Date().toISOString(),
    costItems: [
      { id: "c1", name: "OT Wall Panels", category: "Wall Panels", quantity: 120, unit: "sqft", actualUnitCost: 850, marginPercent: 35, doctorUnitPrice: 1147.5, totalActualCost: 102000, totalDoctorPrice: 137700, profit: 35700 },
      { id: "c2", name: "Anti-Static Flooring", category: "Flooring", quantity: 800, unit: "sqft", actualUnitCost: 450, marginPercent: 30, doctorUnitPrice: 585, totalActualCost: 360000, totalDoctorPrice: 468000, profit: 108000 },
      { id: "c3", name: "LED OT Light", category: "OT Light", quantity: 2, unit: "nos", actualUnitCost: 85000, marginPercent: 25, doctorUnitPrice: 106250, totalActualCost: 170000, totalDoctorPrice: 212500, profit: 42500 },
      { id: "c4", name: "HVAC System", category: "HVAC", quantity: 1, unit: "set", actualUnitCost: 380000, marginPercent: 20, doctorUnitPrice: 456000, totalActualCost: 380000, totalDoctorPrice: 456000, profit: 76000 },
      { id: "c5", name: "Electrical Works", category: "Electrical", quantity: 1, unit: "lot", actualUnitCost: 120000, marginPercent: 22, doctorUnitPrice: 146400, totalActualCost: 120000, totalDoctorPrice: 146400, profit: 26400 },
      { id: "c6", name: "Skilled Labour", category: "Labour", quantity: 45, unit: "days", actualUnitCost: 1800, marginPercent: 15, doctorUnitPrice: 2070, totalActualCost: 81000, totalDoctorPrice: 93150, profit: 12150 },
      { id: "c7", name: "OT Door (hermetic)", category: "Door", quantity: 2, unit: "nos", actualUnitCost: 65000, marginPercent: 28, doctorUnitPrice: 83200, totalActualCost: 130000, totalDoctorPrice: 166400, profit: 36400 }
    ],
    payments: [
      { id: "pay1", title: "Advance Payment", amount: 1260000, date: "2025-01-15", mode: "Bank Transfer", status: "Received", notes: "" },
      { id: "pay2", title: "2nd Installment", amount: 840000, date: "2025-03-01", mode: "Cheque", status: "Received", notes: "" },
      { id: "pay3", title: "3rd Installment", amount: 1260000, date: "2025-04-15", mode: "UPI", status: "Pending", notes: "" }
    ],
    expenses: [
      { id: "exp1", title: "Material Purchase - Panels", category: "Material", amount: 98000, date: "2025-01-18", paidTo: "PanelTech India", notes: "" },
      { id: "exp2", title: "Labour Week 1-3", category: "Labour", amount: 75000, date: "2025-02-10", paidTo: "Ravi Contractor", notes: "" },
      { id: "exp3", title: "Transport - Heavy Material", category: "Transport", amount: 18000, date: "2025-02-12", paidTo: "Sri Logistics", notes: "" }
    ]
  },
  {
    id: "p2",
    name: "Sharma Clinic ICU Setup",
    status: "Completed",
    type: "ICU Setup",
    city: "Pune",
    doctor: "Dr. Priya Mehta",
    phone: "9876543211",
    hospital: "Sharma Specialty Clinic",
    startDate: "2024-10-01",
    deadline: "2024-12-31",
    notes: "",
    quotedAmount: 1850000,
    createdAt: new Date().toISOString(),
    costItems: [
      { id: "c1", name: "ICU Partition System", category: "Glass", quantity: 200, unit: "sqft", actualUnitCost: 1200, marginPercent: 30, doctorUnitPrice: 1560, totalActualCost: 240000, totalDoctorPrice: 312000, profit: 72000 },
      { id: "c2", name: "Medical Gas Pipeline", category: "Miscellaneous", quantity: 1, unit: "set", actualUnitCost: 280000, marginPercent: 25, doctorUnitPrice: 350000, totalActualCost: 280000, totalDoctorPrice: 350000, profit: 70000 },
      { id: "c3", name: "ICU Flooring", category: "Flooring", quantity: 600, unit: "sqft", actualUnitCost: 380, marginPercent: 28, doctorUnitPrice: 486.4, totalActualCost: 228000, totalDoctorPrice: 291840, profit: 63840 },
      { id: "c4", name: "Patient Monitoring Setup", category: "Medical Equipment", quantity: 6, unit: "nos", actualUnitCost: 42000, marginPercent: 20, doctorUnitPrice: 50400, totalActualCost: 252000, totalDoctorPrice: 302400, profit: 50400 },
      { id: "c5", name: "Installation & Labour", category: "Labour", quantity: 30, unit: "days", actualUnitCost: 1800, marginPercent: 12, doctorUnitPrice: 2016, totalActualCost: 54000, totalDoctorPrice: 60480, profit: 6480 }
    ],
    payments: [
      { id: "pay1", title: "Advance", amount: 555000, date: "2024-10-05", mode: "Cheque", status: "Received", notes: "" },
      { id: "pay2", title: "Progress Payment", amount: 740000, date: "2024-11-15", mode: "Bank Transfer", status: "Received", notes: "" },
      { id: "pay3", title: "Final Payment", amount: 555000, date: "2025-01-05", mode: "Bank Transfer", status: "Received", notes: "" }
    ],
    expenses: [
      { id: "exp1", title: "Glass Partition Material", category: "Material", amount: 235000, date: "2024-10-10", paidTo: "GlassTech", notes: "" },
      { id: "exp2", title: "Labour Payment", category: "Labour", amount: 52000, date: "2024-11-20", paidTo: "SK Labour Works", notes: "" },
      { id: "exp3", title: "Site Visit Travel", category: "Transport", amount: 8500, date: "2024-11-22", paidTo: "Self", notes: "" }
    ]
  },
  {
    id: "p3",
    name: "Metro Hospital Modular OT",
    status: "Planning",
    type: "Modular OT",
    city: "Delhi",
    doctor: "Dr. Arvind Kumar",
    phone: "9876543212",
    hospital: "Metro Super Specialty Hospital",
    startDate: "2025-03-01",
    deadline: "2025-07-31",
    notes: "",
    quotedAmount: 7500000,
    createdAt: new Date().toISOString(),
    costItems: [
      { id: "c1", name: "Modular OT Wall System", category: "Wall Panels", quantity: 350, unit: "sqft", actualUnitCost: 950, marginPercent: 38, doctorUnitPrice: 1311, totalActualCost: 332500, totalDoctorPrice: 458850, profit: 126350 },
      { id: "c2", name: "Epoxy Flooring", category: "Flooring", quantity: 1200, unit: "sqft", actualUnitCost: 420, marginPercent: 32, doctorUnitPrice: 554.4, totalActualCost: 504000, totalDoctorPrice: 665280, profit: 161280 },
      { id: "c3", name: "Surgical Shadowless Light", category: "OT Light", quantity: 3, unit: "nos", actualUnitCost: 95000, marginPercent: 30, doctorUnitPrice: 123500, totalActualCost: 285000, totalDoctorPrice: 370500, profit: 85500 },
      { id: "c4", name: "HVAC & AHU System", category: "HVAC", quantity: 2, unit: "set", actualUnitCost: 420000, marginPercent: 22, doctorUnitPrice: 512400, totalActualCost: 840000, totalDoctorPrice: 1024800, profit: 184800 },
      { id: "c5", name: "Hermetic OT Doors", category: "Door", quantity: 4, unit: "nos", actualUnitCost: 72000, marginPercent: 32, doctorUnitPrice: 95040, totalActualCost: 288000, totalDoctorPrice: 380160, profit: 92160 },
      { id: "c6", name: "Medical Gas Pipeline", category: "Medical Equipment", quantity: 1, unit: "set", actualUnitCost: 380000, marginPercent: 25, doctorUnitPrice: 475000, totalActualCost: 380000, totalDoctorPrice: 475000, profit: 95000 },
      { id: "c7", name: "Electrical & Panel Board", category: "Electrical", quantity: 1, unit: "lot", actualUnitCost: 185000, marginPercent: 20, doctorUnitPrice: 222000, totalActualCost: 185000, totalDoctorPrice: 222000, profit: 37000 },
      { id: "c8", name: "Skilled Labour Team", category: "Labour", quantity: 80, unit: "days", actualUnitCost: 2000, marginPercent: 10, doctorUnitPrice: 2200, totalActualCost: 160000, totalDoctorPrice: 176000, profit: 16000 }
    ],
    payments: [
      { id: "pay1", title: "Booking Advance", amount: 1500000, date: "2025-03-05", mode: "Cheque", status: "Received", notes: "" }
    ],
    expenses: []
  },
  {
    id: "p4",
    name: "LifeLine Clean Room Project",
    status: "Payment Pending",
    type: "Clean Room",
    city: "Hyderabad",
    doctor: "Dr. Sunita Rao",
    phone: "9876543213",
    hospital: "LifeLine Pharma & Research Center",
    startDate: "2024-12-01",
    deadline: "2025-02-28",
    notes: "",
    quotedAmount: 2800000,
    createdAt: new Date().toISOString(),
    costItems: [
      { id: "c1", name: "Clean Room Panels (ISO 7)", category: "Wall Panels", quantity: 250, unit: "sqft", actualUnitCost: 1100, marginPercent: 32, doctorUnitPrice: 1452, totalActualCost: 275000, totalDoctorPrice: 363000, profit: 88000 },
      { id: "c2", name: "ESD Flooring", category: "Flooring", quantity: 900, unit: "sqft", actualUnitCost: 520, marginPercent: 28, doctorUnitPrice: 665.6, totalActualCost: 468000, totalDoctorPrice: 599040, profit: 131040 },
      { id: "c3", name: "HEPA HVAC System", category: "HVAC", quantity: 1, unit: "set", actualUnitCost: 480000, marginPercent: 20, doctorUnitPrice: 576000, totalActualCost: 480000, totalDoctorPrice: 576000, profit: 96000 },
      { id: "c4", name: "Clean Room Door with Airlock", category: "Door", quantity: 3, unit: "nos", actualUnitCost: 58000, marginPercent: 30, doctorUnitPrice: 75400, totalActualCost: 174000, totalDoctorPrice: 226200, profit: 52200 },
      { id: "c5", name: "LED Clean Room Lighting", category: "Electrical", quantity: 1, unit: "lot", actualUnitCost: 95000, marginPercent: 25, doctorUnitPrice: 118750, totalActualCost: 95000, totalDoctorPrice: 118750, profit: 23750 },
      { id: "c6", name: "Installation Labour", category: "Labour", quantity: 40, unit: "days", actualUnitCost: 2000, marginPercent: 10, doctorUnitPrice: 2200, totalActualCost: 80000, totalDoctorPrice: 88000, profit: 8000 }
    ],
    payments: [
      { id: "pay1", title: "Advance", amount: 840000, date: "2024-12-05", mode: "Bank Transfer", status: "Received", notes: "" },
      { id: "pay2", title: "2nd Installment", amount: 840000, date: "2025-01-20", mode: "Cheque", status: "Received", notes: "" },
      { id: "pay3", title: "Final Payment", amount: 1120000, date: "2025-03-15", mode: "Bank Transfer", status: "Overdue", notes: "" }
    ],
    expenses: [
      { id: "exp1", title: "Panel Material", category: "Material", amount: 265000, date: "2024-12-10", paidTo: "CleanPanels Co.", notes: "" },
      { id: "exp2", title: "HVAC Equipment", category: "Vendor", amount: 478000, date: "2024-12-20", paidTo: "AirSystems Pvt Ltd", notes: "" },
      { id: "exp3", title: "Labour Wages", category: "Labour", amount: 78000, date: "2025-01-25", paidTo: "SK Labour Works", notes: "" },
      { id: "exp4", title: "Accommodation", category: "Food/Stay", amount: 12000, date: "2025-01-28", paidTo: "Hotel Sai", notes: "" }
    ]
  }
];
