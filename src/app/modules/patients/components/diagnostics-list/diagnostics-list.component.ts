import { Component, Input } from '@angular/core';
import { Diagnostic } from 'src/app/models/patient.model';

@Component({
  selector: 'app-diagnostics-list',
  templateUrl: './diagnostics-list.component.html',
  styleUrls: ['./diagnostics-list.component.scss'],
})
export class DiagnosticsListComponent {
  @Input() diagnostics: Diagnostic[] = [];
}
