import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { Patient } from 'src/app/models/patient.model';

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  constructor(private http: HttpClient) {}

  getPatients(): Observable<Patient[]> {
    const token = btoa(`${'Yosed'}:${'1122333'}`);

    // Set headers
    const headers = new HttpHeaders({
      Authorization: `Basic ${token}`,
      'Content-Type': 'application/json',
    });

    // Make the HTTP GET request
    return this.http.get<Patient[]>(`${environment.apiBaseUrl}`, {
      headers,
    });
  }
}
