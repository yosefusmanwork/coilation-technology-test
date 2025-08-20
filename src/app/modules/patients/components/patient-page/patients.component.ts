import { Component, OnInit } from '@angular/core';
import { PatientService } from 'src/app/core/services/patient.service';
import { Patient } from 'src/app/models/patient.model';

@Component({
  selector: 'app-patients',
  templateUrl: './patients.component.html',
  styleUrls: ['./patients.component.scss']
})
export class PatientsComponent implements OnInit {
  patients: Patient[] = [];
  activePatientId: number = 0;



  constructor( private patientService: PatientService){}

  ngOnInit(): void {
    this.getPatients();
  }

  getPatients(): void {
    this.patientService.getPatients().subscribe({
      next: (data: Patient[]) => {
        this.patients = data;

        // Select First Patient By Default
        if(this.patients.length > 0){ 
          this.activePatientId = this.patients[0].id;
        }
        
      },
      error: (error) => {
        alert('Error fetching patients ', );
      }
    }
    );
  }

}
