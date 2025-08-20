import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PatientsRoutingModule } from './patients-routing.module';
import { PatientsComponent } from './components/patient-page/patients.component';
import { PatientListComponent } from './components/patient-list/patient-list.component';
import { PatientFilterPipe } from 'src/app/core/pipes/patient-filter.pipe';
import { FormsModule } from '@angular/forms';
import { DiagnosticsListComponent } from './components/diagnostics-list/diagnostics-list.component';
import { LabResultsComponent } from './components/lab-results/lab-results.component';
import { ProfileComponent } from './components/profile/profile.component';
import { DiagnosisHistoryComponent } from './components/diagnosis-history/diagnosis-history.component';
import { NgChartsModule } from 'ng2-charts'; 
@NgModule({
  declarations: [
    PatientsComponent,
    PatientListComponent,
    PatientFilterPipe,
    DiagnosticsListComponent,
    LabResultsComponent,
    ProfileComponent,
    DiagnosisHistoryComponent
  ],
  imports: [
    CommonModule,
    PatientsRoutingModule,
    FormsModule,
    NgChartsModule
    
  ]
})
export class PatientsModule { }
