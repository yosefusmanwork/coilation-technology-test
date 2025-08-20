import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Patient } from 'src/app/models/patient.model';
import { of } from 'rxjs';
import { environment } from 'src/environments/environment';
// import {patients} from '../../../assets/api/patients'; // Assuming you have a local JSON file with patient data

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  constructor(private http: HttpClient) {}

  getPatients(): Observable<Patient[]> {
    // return of(patients)
    return this.http.get<Patient[]>(`${environment.apiBaseUrl}`);
  }
}
