import { Component, OnInit } from '@angular/core';
import { PatientService } from 'src/app/core/services/patient.service';

@Component({
  selector: 'app-patients',
  templateUrl: './patients.component.html',
  styleUrls: ['./patients.component.scss']
})
export class PatientsComponent implements OnInit {
  patients: any[] = [];



  constructor( private patientService: PatientService){}

  ngOnInit(): void {
    this.getPatients();
  }

  getPatients(): void {
    
    this.patientService.getPatients().subscribe(
      (data: any[]) => {
        this.patients = data;
        console.log(this.patients)
      },
      (error: any) => {
        console.error('Error fetching patients:', error);
      }
    );
  }

}
