import { addDays, today } from "./dates";
import type { TrainingRequest } from "./types";

/** An invented squiggle, so the samples never carry a real signature. */
function squiggle(path: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="180" viewBox="0 0 600 180"><path d="${path}" fill="none" stroke="#1b3a8f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const inkA = squiggle("M120 120C170 20 210 20 200 100S260 150 300 80 350 60 360 110 430 120 480 70");
const inkB = squiggle("M130 70C180 150 220 140 240 70S300 40 290 110 350 140 400 60 440 100 490 90");
const inkC = squiggle("M110 100C150 40 190 50 180 110S250 120 270 50 320 130 370 100 420 50 470 110");

/** All names, civil IDs and phone numbers here are made up. */
export function createSeed(): TrainingRequest[] {
  const now = today();
  return [
    {
      id: "TR-1004",
      submittedOn: addDays(now, -1),
      name: { ar: "موظف تجريبي أول", en: "Sample Employee One" },
      civilId: "000000000001",
      phone: "00000001",
      department: "it",
      specialization: "computing",
      course: "security",
      days: 5,
      employeeSignature: inkA,
      manager: { ar: "مدير تجريبي أول", en: "Sample Manager One" },
      managerSignature: inkB,
    },
    {
      id: "TR-1003",
      submittedOn: addDays(now, -6),
      name: { ar: "موظف تجريبي ثانٍ", en: "Sample Employee Two" },
      civilId: "000000000002",
      phone: "00000002",
      department: "engineering",
      specialization: "engineering",
      course: "projects",
      days: 5,
      employeeSignature: inkC,
      manager: { ar: "مدير تجريبي ثانٍ", en: "Sample Manager Two" },
      managerSignature: inkA,
      decision: {
        outcome: "approved",
        officer: { ar: "مسؤول تدريب تجريبي", en: "Sample Training Officer" },
        signature: inkB,
        decidedOn: addDays(now, -4),
        venue: { ar: "قاعة التدريب التجريبية ١", en: "Sample Training Hall 1" },
        startDate: addDays(now, -1),
        endDate: addDays(now, 3),
      },
    },
    {
      id: "TR-1002",
      submittedOn: addDays(now, -12),
      name: { ar: "موظف تجريبي ثالث", en: "Sample Employee Three" },
      civilId: "000000000003",
      phone: "00000003",
      department: "service",
      specialization: "administration",
      course: "data",
      days: 4,
      employeeSignature: inkB,
      manager: { ar: "مدير تجريبي ثالث", en: "Sample Manager Three" },
      managerSignature: inkC,
      decision: {
        outcome: "rejected",
        officer: { ar: "مسؤول تدريب تجريبي", en: "Sample Training Officer" },
        signature: inkB,
        decidedOn: addDays(now, -10),
        reason: { ar: "التخصص لا يطابق متطلبات الدورة.", en: "The specialization does not match the course requirements." },
      },
    },
    {
      id: "TR-1001",
      submittedOn: addDays(now, -30),
      name: { ar: "موظف تجريبي رابع", en: "Sample Employee Four" },
      civilId: "000000000004",
      phone: "00000004",
      department: "finance",
      specialization: "accounting",
      course: "budget",
      days: 3,
      employeeSignature: inkA,
      manager: { ar: "مدير تجريبي رابع", en: "Sample Manager Four" },
      managerSignature: inkC,
      decision: {
        outcome: "approved",
        officer: { ar: "مسؤول تدريب تجريبي", en: "Sample Training Officer" },
        signature: inkB,
        decidedOn: addDays(now, -26),
        venue: { ar: "قاعة التدريب التجريبية ٢", en: "Sample Training Hall 2" },
        startDate: addDays(now, -20),
        endDate: addDays(now, -18),
      },
    },
  ];
}
