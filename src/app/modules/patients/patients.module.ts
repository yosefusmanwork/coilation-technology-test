import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PatientsRoutingModule } from './patients-routing.module';
import { PatientsComponent } from './components/patient-page/patients.component';
import { PatientListComponent } from './components/patient-list/patient-list.component';


@NgModule({
  declarations: [
    PatientsComponent,
    PatientListComponent
  ],
  imports: [
    CommonModule,
    PatientsRoutingModule
  ]
})
export class PatientsModule { }
