import { Doctor, Appointment, Stat } from "@/types";

export const DOCTORS: Doctor[] = [
  {
    id: 1,
    name: "Dr. Prakash Das",
    specialty: "Sr. Psychologist",
    qual: "MBBS, MS (Surgeon)",
    hospital: "Apollo Hospital, Mumbai",
    exp: "7+",
    rating: 4.8,
    reviews: 4942,
    patients: "5,000+",
    available: true,
    hours: "09:30 AM – 07:00 PM",
    about:
      "Dr. Prakash Das practices about 7+ years in all aspects of psychology, including cognitive behavioral therapy and mental health interventions. He has helped thousands of patients overcome anxiety, depression, and trauma.",
    service: "Medicare",
    specialization: "Psychology",
    consulting: "Monday to Friday",
    consultTime: "10 AM To 5 PM",
    emoji: "👨‍⚕️",
    color: "#e8f8fa",
  },
  {
    id: 2,
    name: "Dr. Kumar Das",
    specialty: "Cardiologist",
    qual: "MBBS, MD (Internal Medicine)",
    hospital: "Dombivali Heart Clinic",
    exp: "10+",
    rating: 4.9,
    reviews: 6120,
    patients: "8,000+",
    available: true,
    hours: "09:30 AM – 05:00 PM",
    about:
      "15+ years of experience in all aspects of cardiology, including non-invasive and interventional cardiology procedures. Specializes in complex coronary interventions and structural heart disease.",
    service: "Medicare",
    specialization: "Cardiology",
    consulting: "Monday to Friday",
    consultTime: "10 PM To 5 PM",
    emoji: "👨‍⚕️",
    color: "#fef3e8",
  },
  {
    id: 3,
    name: "Dr. Ananya Sharma",
    specialty: "Ophthalmologist",
    qual: "MBBS, MS (Surgeon)",
    hospital: "Sankara Netralaya, Chennai",
    exp: "12+",
    rating: 4.9,
    reviews: 3210,
    patients: "9,000+",
    available: true,
    hours: "10:00 AM – 06:00 PM",
    about:
      "Specializing in corneal surgeries and laser vision correction. 12+ years of expertise in treating complex eye conditions including glaucoma, cataracts, and retinal disorders.",
    service: "Medicare",
    specialization: "Ophthalmology",
    consulting: "Monday to Saturday",
    consultTime: "09 AM To 5 PM",
    emoji: "👩‍⚕️",
    color: "#f0eaff",
  },
  {
    id: 4,
    name: "Dr. Rahul Mehta",
    specialty: "Orthopedic Surgeon",
    qual: "MBBS, MS (Ortho)",
    hospital: "Max Hospital, Delhi",
    exp: "9+",
    rating: 4.7,
    reviews: 2890,
    patients: "4,500+",
    available: false,
    hours: "11:00 AM – 07:00 PM",
    about:
      "Expert in joint replacement and sports medicine. Focuses on minimally invasive surgical techniques for knee, hip, and shoulder injuries with faster recovery times.",
    service: "Private",
    specialization: "Orthopedics",
    consulting: "Tuesday to Sunday",
    consultTime: "11 AM To 7 PM",
    emoji: "👨‍⚕️",
    color: "#e8f5e9",
  },
  {
    id: 5,
    name: "Dr. Priya Nair",
    specialty: "Dermatologist",
    qual: "MBBS, DVD",
    hospital: "SkinCare Plus, Bangalore",
    exp: "6+",
    rating: 4.6,
    reviews: 1870,
    patients: "3,200+",
    available: true,
    hours: "10:30 AM – 06:30 PM",
    about:
      "Expertise in clinical and cosmetic dermatology, treating conditions like acne, eczema, psoriasis, and performing advanced skin procedures including laser treatments.",
    service: "Private",
    specialization: "Dermatology",
    consulting: "Monday to Saturday",
    consultTime: "10 AM To 6 PM",
    emoji: "👩‍⚕️",
    color: "#fce4ec",
  },
  {
    id: 6,
    name: "Dr. Arjun Singh",
    specialty: "Neurologist",
    qual: "MBBS, DM (Neurology)",
    hospital: "NIMHANS, Bangalore",
    exp: "14+",
    rating: 4.8,
    reviews: 3340,
    patients: "6,000+",
    available: true,
    hours: "09:00 AM – 05:00 PM",
    about:
      "Senior neurologist with 14 years of experience treating epilepsy, stroke, Parkinson's disease, and neurodegenerative disorders. Pioneer in deep brain stimulation therapies.",
    service: "Medicare",
    specialization: "Neurology",
    consulting: "Monday to Friday",
    consultTime: "09 AM To 4 PM",
    emoji: "👨‍⚕️",
    color: "#e3f2fd",
  },
];

export const SLOTS_MORNING = [
  "09:30 AM–09:45AM",
  "10:00 AM–10:15AM",
  "10:30 AM–10:45AM",
  "11:00 AM–11:15AM",
  "11:30 AM–11:45AM",
  "12:00 PM–12:15PM",
  "12:30 PM–12:45PM",
  "01:00 PM–01:15PM",
];

export const SLOTS_EVENING = [
  "05:00 PM–05:15PM",
  "05:30 PM–05:45PM",
  "06:00 PM–06:15PM",
  "06:30 PM–06:45PM",
];

export const DISABLED_SLOTS = new Set(["12:30 PM–12:45PM", "11:00 AM–11:15AM"]);

export const DAYS = [
  { n: 13, d: "MON" },
  { n: 14, d: "TUE" },
  { n: 16, d: "WED" },
  { n: 17, d: "THU" },
  { n: 18, d: "FRI" },
  { n: 19, d: "SAT" },
];

export const RECENT_APPOINTMENTS: Appointment[] = [
  { patient: "Maria Gonzalez", doctor: "Dr. Kumar Das",     time: "9:00 AM",  type: "Cardiology",    status: "Confirmed",   avatar: "MG" },
  { patient: "John Smith",     doctor: "Dr. Prakash Das",   time: "10:30 AM", type: "Psychology",    status: "Pending",     avatar: "JS" },
  { patient: "Aisha Khan",     doctor: "Dr. Ananya Sharma", time: "11:00 AM", type: "Ophthalmology", status: "Confirmed",   avatar: "AK" },
  { patient: "Robert Chen",    doctor: "Dr. Arjun Singh",   time: "2:00 PM",  type: "Neurology",     status: "In Progress", avatar: "RC" },
  { patient: "Leila Patel",    doctor: "Dr. Priya Nair",    time: "3:30 PM",  type: "Dermatology",   status: "Confirmed",   avatar: "LP" },
];

export const DASHBOARD_STATS: Stat[] = [
  { label: "Total Patients",     value: "2,847", change: "+12%",   icon: "🧑‍🤝‍🧑", color: "#4EC8D4", bg: "#e6f8fa" },
  { label: "Appointments Today", value: "48",    change: "+5",     icon: "📅",      color: "#3db87a", bg: "#e6f7ee" },
  { label: "Active Doctors",     value: "24",    change: "6 leave",icon: "👨‍⚕️",  color: "#f5a623", bg: "#fef8ec" },
  { label: "Avg. Wait Time",     value: "9 min", change: "−3 min", icon: "⏱️",     color: "#a855f7", bg: "#f5f0ff" },
];

export const SPECIALTIES = [
  "All",
  "Sr. Psychologist",
  "Cardiologist",
  "Ophthalmologist",
  "Orthopedic Surgeon",
  "Dermatologist",
  "Neurologist",
];
