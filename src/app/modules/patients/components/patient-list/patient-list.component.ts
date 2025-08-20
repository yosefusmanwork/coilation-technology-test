import { Component, Input } from '@angular/core';
import { Patient } from 'src/app/models/patient.model';

@Component({
  selector: 'app-patient-list',
  templateUrl: './patient-list.component.html',
  styleUrls: ['./patient-list.component.scss'],
})
export class PatientListComponent {
  @Input() patients: Patient[] = [];
  @Input() selectedPatientId: number = 0;
  searchTerm: string = '';

  constructor() {}

  selectPatient(patientId: number): void {
    this.selectedPatientId = patientId;
  }
}
