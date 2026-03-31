// Core data types for the certification tracker

export interface User {
  username: string;
  role: 'admin' | 'viewer';
}

export interface Student {
  id: string;
  name: string;
  studentId: string;
  email: string;
  enrollmentDate: string;
}

export interface Certification {
  id: string;
  name: string;
  vendor: string;
  description: string;
}

export interface CertificationAttempt {
  id: string;
  studentId: string;
  certificationId: string;
  attemptDate: string;
  passed: boolean;
  passDate?: string;
}

export interface QueryResult {
  title: string;
  data: any[];
  columns: string[];
}
