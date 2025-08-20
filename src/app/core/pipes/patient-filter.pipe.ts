import { Pipe, PipeTransform } from '@angular/core';
import { Patient } from 'src/app/models/patient.model';

@Pipe({
  name: 'patientFilter',
})
export class PatientFilterPipe implements PipeTransform {
  transform(patients: Patient[], searchTerm: string): any[] {
    if (!patients || !searchTerm) return patients;
    const term = searchTerm.toLowerCase();
    return patients.filter((patient) =>
      patient.name.toLowerCase().includes(term)
    );
  }
}
