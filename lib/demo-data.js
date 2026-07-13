// ============================================================
// DEMO MODE – All dummy data for the Ecowiser demo branch
// IS_DEMO = true is hard-coded; this branch IS the demo.
// ============================================================

export const IS_DEMO = true

// --------------- USER ---------------
export const DEMO_USER = {
  id: 1,
  username: "demo_user",
  email: "demo@ecowiser.io",
  first_name: "Alex",
  last_name: "Rivera",
  role: "Owner",
  tenant: { id: 42 },
}

// --------------- TENANT ---------------
export const DEMO_TENANT = {
  id: 42,
  name: "EcoSolutions Ltd.",
  contact_email: "contact@ecosolutions.io",
  logo: null,
  created_at: "2024-03-15T09:00:00Z",
}

// --------------- PROJECTS ---------------
export const DEMO_PROJECTS = [
  {
    id: "proj-001",
    name: "Amazon Reforestation Survey",
    description: "Tracking biodiversity recovery across 5,000 hectares of replanted Amazon basin.",
    created_at: "2024-04-01T10:00:00Z",
  },
  {
    id: "proj-002",
    name: "Urban Air Quality Monitor",
    description: "Continuous PM2.5 and NO₂ monitoring across 12 city districts.",
    created_at: "2024-05-15T08:30:00Z",
  },
  {
    id: "proj-003",
    name: "Coastal Erosion Analysis",
    description: "Satellite-aided shoreline change detection along 200 km of coastline.",
    created_at: "2024-06-20T14:00:00Z",
  },
]

// --------------- RESOURCES (media) ---------------
export const DEMO_RESOURCES = {
  "proj-001": [
    {
      id: "res-101",
      name: "field_survey_report_q1.pdf",
      description: "Q1 field survey findings and biodiversity index scores.",
      visibility: "Private",
      file_size: 2457600,
      created_at: "2024-04-10T11:00:00Z",
      uploaded_by: { id: 1, first_name: "Alex", last_name: "Rivera" },
    },
    {
      id: "res-102",
      name: "drone_imagery_april.zip",
      description: "High-resolution drone imagery from April flyover.",
      visibility: "Public",
      file_size: 104857600,
      created_at: "2024-04-22T15:00:00Z",
      uploaded_by: { id: 2, first_name: "Sam", last_name: "Chen" },
    },
  ],
  "proj-002": [
    {
      id: "res-201",
      name: "sensor_calibration_notes.docx",
      description: "Calibration logs for all 48 sensors deployed.",
      visibility: "Private",
      file_size: 153600,
      created_at: "2024-05-20T09:00:00Z",
      uploaded_by: { id: 1, first_name: "Alex", last_name: "Rivera" },
    },
  ],
  "proj-003": [
    {
      id: "res-301",
      name: "erosion_baseline_map.png",
      description: "2023 baseline shoreline map for comparison.",
      visibility: "Public",
      file_size: 5242880,
      created_at: "2024-06-25T10:00:00Z",
      uploaded_by: { id: 3, first_name: "Jordan", last_name: "Patel" },
    },
  ],
}

// --------------- CSV FILES ---------------
const AIR_QUALITY_COLUMNS = ["Date", "District", "PM2.5 (µg/m³)", "NO₂ (ppb)", "AQI"]
const AIR_QUALITY_ROWS = [
  { "Date": "2024-05-01", "District": "Downtown", "PM2.5 (µg/m³)": 18.4, "NO₂ (ppb)": 42.1, "AQI": 67 },
  { "Date": "2024-05-01", "District": "Industrial", "PM2.5 (µg/m³)": 34.7, "NO₂ (ppb)": 88.3, "AQI": 102 },
  { "Date": "2024-05-02", "District": "Downtown", "PM2.5 (µg/m³)": 16.2, "NO₂ (ppb)": 38.5, "AQI": 58 },
  { "Date": "2024-05-02", "District": "Park District", "PM2.5 (µg/m³)": 9.1, "NO₂ (ppb)": 21.0, "AQI": 38 },
  { "Date": "2024-05-03", "District": "Industrial", "PM2.5 (µg/m³)": 41.2, "NO₂ (ppb)": 95.7, "AQI": 118 },
]

const BIODIVERSITY_COLUMNS = ["Plot ID", "Species Count", "Canopy Cover (%)", "Soil pH", "Observation Date"]
const BIODIVERSITY_ROWS = [
  { "Plot ID": "A-01", "Species Count": 47, "Canopy Cover (%)": 62, "Soil pH": 6.2, "Observation Date": "2024-04-05" },
  { "Plot ID": "A-02", "Species Count": 53, "Canopy Cover (%)": 71, "Soil pH": 5.9, "Observation Date": "2024-04-06" },
  { "Plot ID": "B-01", "Species Count": 38, "Canopy Cover (%)": 44, "Soil pH": 6.5, "Observation Date": "2024-04-07" },
  { "Plot ID": "B-02", "Species Count": 61, "Canopy Cover (%)": 80, "Soil pH": 6.1, "Observation Date": "2024-04-08" },
]

export const DEMO_CSV_FILES = {
  "proj-001": [
    {
      id: "csv-001",
      name: "biodiversity_index.csv",
      description: "Species and canopy measurements across survey plots.",
      file_size: 8192,
      created_at: "2024-04-12T09:00:00Z",
      uploaded_by: { id: 1, first_name: "Alex", last_name: "Rivera" },
      file_url: null,
      JSONData: { columns: BIODIVERSITY_COLUMNS, rows: BIODIVERSITY_ROWS },
    },
  ],
  "proj-002": [
    {
      id: "csv-002",
      name: "air_quality_may.csv",
      description: "Hourly AQI readings for May 2024.",
      file_size: 24576,
      created_at: "2024-06-01T10:00:00Z",
      uploaded_by: { id: 2, first_name: "Sam", last_name: "Chen" },
      file_url: null,
      JSONData: { columns: AIR_QUALITY_COLUMNS, rows: AIR_QUALITY_ROWS },
    },
  ],
  "proj-003": [],
}

// --------------- MEMBERS ---------------
export const DEMO_MEMBERS = [
  {
    id: 1,
    username: "demo_user",
    first_name: "Alex",
    last_name: "Rivera",
    email: "demo@ecowiser.io",
    role: "Owner",
  },
  {
    id: 2,
    username: "sam_chen",
    first_name: "Sam",
    last_name: "Chen",
    email: "sam@ecosolutions.io",
    role: "Admin",
  },
  {
    id: 3,
    username: "jordan_patel",
    first_name: "Jordan",
    last_name: "Patel",
    email: "jordan@ecosolutions.io",
    role: "Member",
  },
  {
    id: 4,
    username: "maya_singh",
    first_name: "Maya",
    last_name: "Singh",
    email: "maya@ecosolutions.io",
    role: "Member",
  },
]

// --------------- SUBSCRIPTION ---------------
export const DEMO_SUBSCRIPTION = {
  id: 7,
  subscription_tier: "Pro",
  current_cycle_start_date: "2024-06-01T00:00:00Z",
  current_cycle_end_date: "2024-07-01T00:00:00Z",
  next_subscription_tier: "Pro",
  auto_renew: true,
  created_at: "2024-01-15T09:00:00Z",
  tenant: 42,
}

// --------------- INVOICES ---------------
export const DEMO_INVOICES = [
  {
    invoice_id: "INV-2024-003",
    issued_at: "2024-06-01T00:00:00Z",
    billing_end_date: "2024-07-01T00:00:00Z",
    amount: "9.99",
  },
  {
    invoice_id: "INV-2024-002",
    issued_at: "2024-05-01T00:00:00Z",
    billing_end_date: "2024-06-01T00:00:00Z",
    amount: "9.99",
  },
  {
    invoice_id: "INV-2024-001",
    issued_at: "2024-04-01T00:00:00Z",
    billing_end_date: "2024-05-01T00:00:00Z",
    amount: "9.99",
  },
]
