import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PatientsRoutingModule } from './patients-routing.module';
import { PatientsComponent } from './components/patient-page/patients.component';
import { PatientListComponent } from './components/patient-list/patient-list.component';
import { PatientFilterPipe } from 'src/app/core/pipes/patient-filter.pipe';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    PatientsComponent,
    PatientListComponent,
    PatientFilterPipe
  ],
  imports: [
    CommonModule,
    PatientsRoutingModule,
    FormsModule
  ]
})
export class PatientsModule { }
