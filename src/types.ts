
export type sampleType = "BLOOD" | "URINE" | "TISSUE";
export type SpecialityType = "BLOOD" | "URINE" | "TISSUE" | "GENERAL";
export type PriorityType = "STAT" | "URGENT" | "ROUTINE";

export interface Sample {
id: string;
type: sampleType;
priority: PriorityType;
analysisTime: number;
arrivalTime: string;
patientId: string;
}

export interface Technician {
  id: string;
  speciality: SpecialityType;
  startTime: string;
  endTime: string;
}

export interface Equipment {
  id: string;
  type: sampleType;
  available: boolean;
}

export interface InputData {
  samples: Sample[];
  technicians: Technician[]
  equipment: Equipment[]
}

export interface ScheduledAnalysis {
  sampleId: string;
  technicianId: string;
  equipmentId: string;
  startTime: string;
  endTime: string;
  priority: PriorityType
}

export interface Metrics {
  totalTime: number;
  efficiency: number;
  conflicts: number;
}

export interface AnalysisSchedule {
  schedule: ScheduledAnalysis[]
  metrics : Metrics
}
