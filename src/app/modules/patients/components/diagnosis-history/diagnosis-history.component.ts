import { Component, Input, SimpleChanges, ViewChild } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { DiagnosisHistory } from 'src/app/models/patient.model';
@Component({
  selector: 'app-diagnosis-history',
  templateUrl: './diagnosis-history.component.html',
  styleUrls: ['./diagnosis-history.component.scss'],
})

export class DiagnosisHistoryComponent {

  @Input() diagnosisHistory: DiagnosisHistory[] = [];
  @ViewChild(BaseChartDirective) chart: BaseChartDirective | undefined;
  // Line Chart Options
  lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        data: [120, 122, 118, 121, 119, 117],
        borderColor: '#C26EB4',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        pointBackgroundColor: '#C26EB4',
        pointBorderColor: '#fff',
        tension: 0.4,
        fill: false,
      },
      {
        data: [80, 82, 78, 79, 77, 76],
        label: 'Diastolic',
        borderColor: '#8C6FE6',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        pointBackgroundColor: '#8C6FE6',
        pointBorderColor: '#fff',
        tension: 0.4,
        fill: false,
      },
    ],
  };

  lineChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    plugins: {
      
      legend: { display: false }, // now show legend since we have 2 datasets
    },
    scales: {
      y: { beginAtZero: false },
    },
  };

  ngOnChanges(changes: SimpleChanges) {
    if (changes['diagnosisHistory'] && this.diagnosisHistory && this.diagnosisHistory.length) {
      // Example: update chart data based on new diagnosisHistory
      this.lineChartData.labels = this.diagnosisHistory.map(d => d.month);
      this.lineChartData.datasets[0].data = this.diagnosisHistory.map(d => d.blood_pressure.systolic.value);
      this.lineChartData.datasets[1].data = this.diagnosisHistory.map(d => d.blood_pressure.diastolic.value);
      this.chart?.update();
    }
  }
}
