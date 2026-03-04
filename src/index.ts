// console.log("Hello World!");

import { AnalysisSchedule, Sample, Technician } from "./types";

export function planifyLab(data: any): any {

  const analysisSchedule = {} as AnalysisSchedule;

  // Group samples by priority
  const statSamples: Sample[] = [];
  const urgentSamples: Sample[] = [];
  const routineSamples: Sample[] = [];
  const errorSamples: Sample[] = [];
  for (const sample of data.samples) {
    if (sample.priority === "STAT") {
      statSamples.push(sample);
    } else if (sample.priority === "URGENT") {
      urgentSamples.push(sample);
    } else if (sample.priority === "ROUTINE") {
      routineSamples.push(sample);
    }
    else {
      errorSamples.push(sample);
    }
  }
  console.log("statSamples", statSamples);
  console.log("urgentSamples", urgentSamples);
  console.log("routineSamples", routineSamples);
  console.log("errorSamples", errorSamples);

  // Sort groups by arrival time
  const statSamplesSorted = statSamples.sort((a,b) => a.arrivalTime.localeCompare(b.arrivalTime));
  const urgentSamplesSorted = urgentSamples.sort((a,b) => a.arrivalTime.localeCompare(b.arrivalTime));
  const routineSamplesSorted = routineSamples.sort((a,b) => a.arrivalTime.localeCompare(b.arrivalTime));
  const errorSamplesSorted = errorSamples.sort((a,b) => a.arrivalTime.localeCompare(b.arrivalTime));
  console.log("statSamplesSorted", statSamplesSorted);
  console.log("urgentSamplesSorted", urgentSamplesSorted);
  console.log("routineSamplesSorted", routineSamplesSorted);
  console.log("errorSamplesSorted", errorSamplesSorted);

  // Sort technicians by start time
  const techniciansSorted = data.technicians.sort((a,b) => a.startTime.localeCompare(b.startTime));

  for (const sample of statSamplesSorted) {
    const sampleAnalysisEndTime = sample.arrivalTime +
    // find the list of compatible technicians
    const compatibleTechnicians = techniciansSorted.filter((technician) => technician.speciality === sample.type);
    // find the first available
    const firstAvailableTechnician = compatibleTechnicians.find((technician) => sample.arrivalTime => technician.startTime && sample.arrival technician.endTime );
  }


  return analysisSchedule;
}
