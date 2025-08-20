// Nested interfaces first
export interface BloodPressure {
  systolic: {
    value: number;
    levels: string;
  };
  diastolic: {
    value: number;
    levels: string;
  };
}

export interface HeartRate {
  value: number;
  levels: string;
}

export interface RespiratoryRate {
  value: number;
  levels: string;
}

export interface Temperature {
  value: number;
  levels: string;
}

export interface DiagnosisHistory {
  month: string;
  year: number;
  blood_pressure: BloodPressure;
  heart_rate: HeartRate;
  respiratory_rate: RespiratoryRate;
  temperature: Temperature;
}

export interface Diagnostic {
  name: string;
  description: string;
  status: string;
}

// Main patient interface
export interface Patient {
  id:number,
  name: string;
  gender: string;
  age: number;
  profile_picture: string;
  date_of_birth: string;
  phone_number: string;
  emergency_contact: string;
  insurance_type: string;
  diagnosis_history: DiagnosisHistory[];
  diagnostic_list: Diagnostic[];
  lab_results: string[];
}
