import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Student, Certification, CertificationAttempt } from '../types';

interface DataContextType {
  students: Student[];
  certifications: Certification[];
  attempts: CertificationAttempt[];
  addStudent: (student: Omit<Student, 'id'>) => void;
  updateStudent: (id: string, student: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  addCertification: (cert: Omit<Certification, 'id'>) => void;
  updateCertification: (id: string, cert: Partial<Certification>) => void;
  deleteCertification: (id: string) => void;
  addAttempt: (attempt: Omit<CertificationAttempt, 'id'>) => void;
  updateAttempt: (id: string, attempt: Partial<CertificationAttempt>) => void;
  deleteAttempt: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Mock initial data
const INITIAL_STUDENTS: Student[] = [
  {
    id: '1',
    name: 'James Martinez',
    studentId: 'PGCC001234',
    email: 'jmartinez@student.pgcc.edu',
    enrollmentDate: '2024-08-15',
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    studentId: 'PGCC001567',
    email: 'sjohnson@student.pgcc.edu',
    enrollmentDate: '2024-08-20',
  },
  {
    id: '3',
    name: 'Michael Chen',
    studentId: 'PGCC001892',
    email: 'mchen@student.pgcc.edu',
    enrollmentDate: '2024-09-01',
  },
  {
    id: '4',
    name: 'Ashley Williams',
    studentId: 'PGCC002145',
    email: 'awilliams@student.pgcc.edu',
    enrollmentDate: '2024-09-05',
  },
  {
    id: '5',
    name: 'David Brown',
    studentId: 'PGCC002398',
    email: 'dbrown@student.pgcc.edu',
    enrollmentDate: '2025-01-15',
  },
];

const INITIAL_CERTIFICATIONS: Certification[] = [
  {
    id: '1',
    name: 'CompTIA A+',
    vendor: 'CompTIA',
    description: 'Entry-level IT certification covering hardware, software, and troubleshooting',
  },
  {
    id: '2',
    name: 'CompTIA Network+',
    vendor: 'CompTIA',
    description: 'Networking fundamentals certification',
  },
  {
    id: '3',
    name: 'CompTIA Security+',
    vendor: 'CompTIA',
    description: 'Foundational cybersecurity certification',
  },
  {
    id: '4',
    name: 'AWS Certified Cloud Practitioner',
    vendor: 'Amazon Web Services',
    description: 'Foundational AWS cloud certification',
  },
  {
    id: '5',
    name: 'Cisco CCNA',
    vendor: 'Cisco',
    description: 'Cisco Certified Network Associate',
  },
  {
    id: '6',
    name: 'Microsoft Azure Fundamentals',
    vendor: 'Microsoft',
    description: 'Azure cloud platform fundamentals',
  },
  {
    id: '7',
    name: 'OSHA 10-Hour Construction',
    vendor: 'OSHA',
    description: 'Construction safety certification',
  },
];

const INITIAL_ATTEMPTS: CertificationAttempt[] = [
  {
    id: '1',
    studentId: '1',
    certificationId: '1',
    attemptDate: '2024-12-10',
    passed: true,
    passDate: '2024-12-10',
  },
  {
    id: '2',
    studentId: '1',
    certificationId: '2',
    attemptDate: '2025-02-15',
    passed: true,
    passDate: '2025-02-15',
  },
  {
    id: '3',
    studentId: '2',
    certificationId: '1',
    attemptDate: '2024-12-12',
    passed: false,
  },
  {
    id: '4',
    studentId: '2',
    certificationId: '1',
    attemptDate: '2025-01-20',
    passed: true,
    passDate: '2025-01-20',
  },
  {
    id: '5',
    studentId: '3',
    certificationId: '4',
    attemptDate: '2025-02-01',
    passed: true,
    passDate: '2025-02-01',
  },
  {
    id: '6',
    studentId: '3',
    certificationId: '5',
    attemptDate: '2025-03-10',
    passed: false,
  },
  {
    id: '7',
    studentId: '4',
    certificationId: '3',
    attemptDate: '2025-01-25',
    passed: true,
    passDate: '2025-01-25',
  },
  {
    id: '8',
    studentId: '5',
    certificationId: '7',
    attemptDate: '2025-03-05',
    passed: true,
    passDate: '2025-03-05',
  },
];

export function DataProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(() => {
    const stored = localStorage.getItem('students');
    return stored ? JSON.parse(stored) : INITIAL_STUDENTS;
  });

  const [certifications, setCertifications] = useState<Certification[]>(() => {
    const stored = localStorage.getItem('certifications');
    return stored ? JSON.parse(stored) : INITIAL_CERTIFICATIONS;
  });

  const [attempts, setAttempts] = useState<CertificationAttempt[]>(() => {
    const stored = localStorage.getItem('attempts');
    return stored ? JSON.parse(stored) : INITIAL_ATTEMPTS;
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('certifications', JSON.stringify(certifications));
  }, [certifications]);

  useEffect(() => {
    localStorage.setItem('attempts', JSON.stringify(attempts));
  }, [attempts]);

  const addStudent = (student: Omit<Student, 'id'>) => {
    const newStudent = { ...student, id: Date.now().toString() };
    setStudents(prev => [...prev, newStudent]);
  };

  const updateStudent = (id: string, student: Partial<Student>) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, ...student } : s));
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    // Also delete related attempts
    setAttempts(prev => prev.filter(a => a.studentId !== id));
  };

  const addCertification = (cert: Omit<Certification, 'id'>) => {
    const newCert = { ...cert, id: Date.now().toString() };
    setCertifications(prev => [...prev, newCert]);
  };

  const updateCertification = (id: string, cert: Partial<Certification>) => {
    setCertifications(prev => prev.map(c => c.id === id ? { ...c, ...cert } : c));
  };

  const deleteCertification = (id: string) => {
    setCertifications(prev => prev.filter(c => c.id !== id));
    // Also delete related attempts
    setAttempts(prev => prev.filter(a => a.certificationId !== id));
  };

  const addAttempt = (attempt: Omit<CertificationAttempt, 'id'>) => {
    const newAttempt = { ...attempt, id: Date.now().toString() };
    setAttempts(prev => [...prev, newAttempt]);
  };

  const updateAttempt = (id: string, attempt: Partial<CertificationAttempt>) => {
    setAttempts(prev => prev.map(a => a.id === id ? { ...a, ...attempt } : a));
  };

  const deleteAttempt = (id: string) => {
    setAttempts(prev => prev.filter(a => a.id !== id));
  };

  return (
    <DataContext.Provider
      value={{
        students,
        certifications,
        attempts,
        addStudent,
        updateStudent,
        deleteStudent,
        addCertification,
        updateCertification,
        deleteCertification,
        addAttempt,
        updateAttempt,
        deleteAttempt,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
}
