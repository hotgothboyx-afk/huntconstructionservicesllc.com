import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import { FileText, Download, Filter } from 'lucide-react';
import { QueryResult } from '../types';

export default function Reports() {
  const { students, certifications, attempts } = useData();
  const [selectedQuery, setSelectedQuery] = useState<string>('');
  const [queryResult, setQueryResult] = useState<QueryResult | null>(null);

  const queries = [
    { id: 'students-attempted', label: 'Students Who Attempted Certifications' },
    { id: 'students-earned', label: 'Students Who Earned Certifications' },
    { id: 'attempts-per-student', label: 'Attempts Per Student Per Certification' },
    { id: 'all-attempts', label: 'All Students and Attempted Certifications' },
    { id: 'all-completed', label: 'All Students and Completed Certifications' },
    { id: 'complete-summary', label: 'Complete Summary (Attempts & Completions)' },
    { id: 'by-certification', label: 'Summary by Certification Type' },
  ];

  const getStudentName = (studentId: string) => {
    return students.find(s => s.id === studentId)?.name || 'Unknown';
  };

  const getStudentId = (studentId: string) => {
    return students.find(s => s.id === studentId)?.studentId || 'Unknown';
  };

  const getCertificationName = (certId: string) => {
    return certifications.find(c => c.id === certId)?.name || 'Unknown';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const runQuery = (queryId: string) => {
    let result: QueryResult = { title: '', data: [], columns: [] };

    switch (queryId) {
      case 'students-attempted': {
        const studentIds = [...new Set(attempts.map(a => a.studentId))];
        result = {
          title: 'Students Who Attempted Certifications',
          columns: ['Student Name', 'Student ID', 'Total Attempts', 'Certifications Attempted'],
          data: studentIds.map(studentId => {
            const studentAttempts = attempts.filter(a => a.studentId === studentId);
            const uniqueCerts = new Set(studentAttempts.map(a => a.certificationId));
            return {
              'Student Name': getStudentName(studentId),
              'Student ID': getStudentId(studentId),
              'Total Attempts': studentAttempts.length,
              'Certifications Attempted': uniqueCerts.size,
            };
          }),
        };
        break;
      }

      case 'students-earned': {
        const passedAttempts = attempts.filter(a => a.passed);
        const studentIds = [...new Set(passedAttempts.map(a => a.studentId))];
        result = {
          title: 'Students Who Earned Certifications',
          columns: ['Student Name', 'Student ID', 'Certifications Earned', 'Latest Pass Date'],
          data: studentIds.map(studentId => {
            const studentPasses = passedAttempts.filter(a => a.studentId === studentId);
            const latestPass = studentPasses.sort((a, b) => 
              new Date(b.passDate || '').getTime() - new Date(a.passDate || '').getTime()
            )[0];
            return {
              'Student Name': getStudentName(studentId),
              'Student ID': getStudentId(studentId),
              'Certifications Earned': studentPasses.length,
              'Latest Pass Date': latestPass.passDate ? formatDate(latestPass.passDate) : '-',
            };
          }),
        };
        break;
      }

      case 'attempts-per-student': {
        const data: any[] = [];
        students.forEach(student => {
          const studentAttempts = attempts.filter(a => a.studentId === student.id);
          const certGroups = new Map<string, number>();
          
          studentAttempts.forEach(attempt => {
            const certName = getCertificationName(attempt.certificationId);
            certGroups.set(certName, (certGroups.get(certName) || 0) + 1);
          });

          certGroups.forEach((count, certName) => {
            data.push({
              'Student Name': student.name,
              'Student ID': student.studentId,
              'Certification': certName,
              'Number of Attempts': count,
            });
          });
        });

        result = {
          title: 'Attempts Per Student Per Certification',
          columns: ['Student Name', 'Student ID', 'Certification', 'Number of Attempts'],
          data,
        };
        break;
      }

      case 'all-attempts': {
        result = {
          title: 'All Students and Attempted Certifications',
          columns: ['Student Name', 'Student ID', 'Certification', 'Attempt Date', 'Status'],
          data: attempts.map(attempt => ({
            'Student Name': getStudentName(attempt.studentId),
            'Student ID': getStudentId(attempt.studentId),
            'Certification': getCertificationName(attempt.certificationId),
            'Attempt Date': formatDate(attempt.attemptDate),
            'Status': attempt.passed ? 'Passed' : 'Not Passed',
          })),
        };
        break;
      }

      case 'all-completed': {
        const completedAttempts = attempts.filter(a => a.passed);
        result = {
          title: 'All Students and Completed Certifications',
          columns: ['Student Name', 'Student ID', 'Certification', 'Pass Date'],
          data: completedAttempts.map(attempt => ({
            'Student Name': getStudentName(attempt.studentId),
            'Student ID': getStudentId(attempt.studentId),
            'Certification': getCertificationName(attempt.certificationId),
            'Pass Date': attempt.passDate ? formatDate(attempt.passDate) : '-',
          })),
        };
        break;
      }

      case 'complete-summary': {
        const studentIds = [...new Set([...students.map(s => s.id)])];
        result = {
          title: 'Complete Summary - Attempts and Completions',
          columns: ['Student Name', 'Student ID', 'Certifications Attempted', 'Certifications Completed', 'Latest Completion Date'],
          data: studentIds.map(studentId => {
            const studentAttempts = attempts.filter(a => a.studentId === studentId);
            const studentPasses = studentAttempts.filter(a => a.passed);
            const uniqueAttempted = new Set(studentAttempts.map(a => getCertificationName(a.certificationId)));
            const uniqueCompleted = studentPasses.map(a => getCertificationName(a.certificationId)).join(', ');
            const latestPass = studentPasses.sort((a, b) => 
              new Date(b.passDate || '').getTime() - new Date(a.passDate || '').getTime()
            )[0];

            return {
              'Student Name': getStudentName(studentId),
              'Student ID': getStudentId(studentId),
              'Certifications Attempted': Array.from(uniqueAttempted).join(', ') || 'None',
              'Certifications Completed': uniqueCompleted || 'None',
              'Latest Completion Date': latestPass?.passDate ? formatDate(latestPass.passDate) : '-',
            };
          }),
        };
        break;
      }

      case 'by-certification': {
        result = {
          title: 'Summary by Certification Type',
          columns: ['Certification', 'Vendor', 'Total Attempts', 'Total Passed', 'Pass Rate', 'Unique Students'],
          data: certifications.map(cert => {
            const certAttempts = attempts.filter(a => a.certificationId === cert.id);
            const certPasses = certAttempts.filter(a => a.passed);
            const uniqueStudents = new Set(certAttempts.map(a => a.studentId));
            const passRate = certAttempts.length > 0 
              ? `${((certPasses.length / certAttempts.length) * 100).toFixed(1)}%` 
              : '0%';
            
            return {
              'Certification': cert.name,
              'Vendor': cert.vendor,
              'Total Attempts': certAttempts.length,
              'Total Passed': certPasses.length,
              'Pass Rate': passRate,
              'Unique Students': uniqueStudents.size,
            };
          }),
        };
        break;
      }

      default:
        return;
    }

    setQueryResult(result);
  };

  const handleQueryChange = (value: string) => {
    setSelectedQuery(value);
    runQuery(value);
  };

  const exportToCSV = () => {
    if (!queryResult || queryResult.data.length === 0) return;

    const csvContent = [
      queryResult.columns.join(','),
      ...queryResult.data.map(row => 
        queryResult.columns.map(col => {
          const value = row[col]?.toString() || '';
          return value.includes(',') ? `"${value}"` : value;
        }).join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedQuery}-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Reports & Queries</h2>
        <p className="text-gray-600 mt-1">Generate reports based on certification tracking data</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Select Report
          </CardTitle>
          <CardDescription>
            Choose a report type to view certification tracking data
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Select value={selectedQuery} onValueChange={handleQueryChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select a report type" />
            </SelectTrigger>
            <SelectContent>
              {queries.map((query) => (
                <SelectItem key={query.id} value={query.id}>
                  {query.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {queryResult && (
            <div className="flex justify-end">
              <Button onClick={exportToCSV} variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export to CSV
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {queryResult && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              {queryResult.title}
            </CardTitle>
            <CardDescription>
              {queryResult.data.length} record{queryResult.data.length !== 1 ? 's' : ''} found
            </CardDescription>
          </CardHeader>
          <CardContent>
            {queryResult.data.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No data available for this report</p>
              </div>
            ) : (
              <div className="border rounded-lg overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      {queryResult.columns.map((column) => (
                        <TableHead key={column}>{column}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {queryResult.data.map((row, index) => (
                      <TableRow key={index}>
                        {queryResult.columns.map((column) => (
                          <TableCell key={column}>{row[column]}</TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Available Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">{queries.length}</p>
            <p className="text-sm text-gray-600 mt-1">Different report types available</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Records</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-purple-600">{attempts.length}</p>
            <p className="text-sm text-gray-600 mt-1">Certification attempts tracked</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data Coverage</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">
              {((new Set(attempts.map(a => a.studentId)).size / students.length) * 100).toFixed(0)}%
            </p>
            <p className="text-sm text-gray-600 mt-1">Students with recorded attempts</p>
          </CardContent>
        </Card>
      </div>

      {/* Report Requirements */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">Required Queries per RFP</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-blue-900">
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Number of students that attempted certifications</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Number of students that earned certifications</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Number of attempts per certification, per student</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>List of all student names, ID and certifications attempted</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>List of all students name, ID, and certification completed</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>List of all students name, ID, certifications attempted, and certifications completed with dates</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Additional report: Summary by Certification Type</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
