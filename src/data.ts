export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: string;
  condition: string;
  last: string;
  status: string;
  initials: string;
};

export type Appointment = {
  id: string;
  patient: string;
  doctor: string;
  dept: string;
  time: string;
  status: string;
  initials: string;
};

export type ChartPoint = {
  day: string;
  patients: number;
  visits: number;
};

export const patients: Patient[] = [
  {
    id: "PT-1001",
    name: "Olivia Rhye",
    age: 29,
    gender: "Female",
    condition: "Hypertension",
    last: "Dec 12, 2026",
    status: "Active",
    initials: "OR",
  },
  {
    id: "PT-1002",
    name: "Phoenix Baker",
    age: 34,
    gender: "Male",
    condition: "Type 2 diabetes",
    last: "Dec 11, 2026",
    status: "Follow-up",
    initials: "PB",
  },
  {
    id: "PT-1003",
    name: "Lana Steiner",
    age: 42,
    gender: "Female",
    condition: "Asthma",
    last: "Dec 10, 2026",
    status: "Active",
    initials: "LS",
  },
  {
    id: "PT-1004",
    name: "Demi Wilkinson",
    age: 26,
    gender: "Female",
    condition: "Migraine",
    last: "Dec 08, 2026",
    status: "Inactive",
    initials: "DW",
  },
  {
    id: "PT-1005",
    name: "Candice Wu",
    age: 51,
    gender: "Female",
    condition: "Arthritis",
    last: "Dec 07, 2026",
    status: "Active",
    initials: "CW",
  },
];
export const appointments: Appointment[] = [
  {
    id: "AP-2101",
    patient: "Olivia Rhye",
    doctor: "Dr. Emily Carter",
    dept: "Cardiology",
    time: "09:00 AM",
    status: "Confirmed",
    initials: "OR",
  },
  {
    id: "AP-2102",
    patient: "Phoenix Baker",
    doctor: "Dr. James Wilson",
    dept: "Endocrinology",
    time: "09:30 AM",
    status: "Pending",
    initials: "PB",
  },
  {
    id: "AP-2103",
    patient: "Lana Steiner",
    doctor: "Dr. Sophia Lee",
    dept: "Pulmonology",
    time: "10:15 AM",
    status: "Confirmed",
    initials: "LS",
  },
  {
    id: "AP-2104",
    patient: "Demi Wilkinson",
    doctor: "Dr. Michael Chen",
    dept: "Neurology",
    time: "11:00 AM",
    status: "Completed",
    initials: "DW",
  },
];
export const chart: ChartPoint[] = [
  { day: "Mon", patients: 42, visits: 31 },
  { day: "Tue", patients: 56, visits: 39 },
  { day: "Wed", patients: 48, visits: 35 },
  { day: "Thu", patients: 69, visits: 48 },
  { day: "Fri", patients: 61, visits: 44 },
  { day: "Sat", patients: 38, visits: 26 },
  { day: "Sun", patients: 24, visits: 18 },
];
