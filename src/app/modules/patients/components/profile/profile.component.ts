import { Component, Input } from '@angular/core';
import { Patient } from 'src/app/models/patient.model';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent {

  @Input() patient: Patient | null = null;
}
