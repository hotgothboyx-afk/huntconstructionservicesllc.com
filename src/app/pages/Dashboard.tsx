import React from 'react';
import { useData } from '../contexts/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { 
  Users, 
  Award, 
  CheckCircle, 
  XCircle,
  TrendingUp,
  Calendar
} from 'lucide-react';

export default function Dashboard() {
  const { students, certifications, attempts } = useData();

  // Calculate statistics
  const totalStudents = students.length;
  const totalCertifications = certifications.length;
  const studentsWithAttempts = new Set(attempts.map(a => a.studentId)).size;
  const studentsWithPasses = new Set(
    attempts.filter(a => a.passed).map(a => a.studentId)
  ).size;
  const totalAttempts = attempts.length;
  const totalPasses = attempts.filter(a => a.passed).length;
  const passRate = totalAttempts > 0 ? ((totalPasses / totalAttempts) * 100).toFixed(1) : '0';

  // Recent activity
  const recentAttempts = [...attempts]
    .sort((a, b) => new Date(b.attemptDate).getTime() - new Date(a.attemptDate).getTime())
    .slice(0, 5);

  const getStudentName = (studentId: string) => {
    return students.find(s => s.id === studentId)?.name || 'Unknown';
  };

  const getCertificationName = (certId: string) => {
    return certifications.find(c => c.id === certId)?.name || 'Unknown';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const stats = [
    {
      title: 'Total Students',
      value: totalStudents,
      icon: Users,
      color: 'bg-blue-500',
      description: `${studentsWithAttempts} with certification attempts`,
    },
    {
      title: 'Total Certifications',
      value: totalCertifications,
      icon: Award,
      color: 'bg-purple-500',
      description: 'Available certification programs',
    },
    {
      title: 'Certifications Earned',
      value: totalPasses,
      icon: CheckCircle,
      color: 'bg-green-500',
      description: `${studentsWithPasses} students earned certifications`,
    },
    {
      title: 'Pass Rate',
      value: `${passRate}%`,
      icon: TrendingUp,
      color: 'bg-orange-500',
      description: `${totalAttempts} total attempts`,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-600 mt-1">Overview of certification tracking statistics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-3xl font-bold mt-2 text-gray-900">{stat.value}</p>
                    <p className="text-sm text-gray-500 mt-1">{stat.description}</p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Recent Certification Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          {recentAttempts.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No certification attempts recorded yet</p>
          ) : (
            <div className="space-y-4">
              {recentAttempts.map((attempt) => (
                <div
                  key={attempt.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${
                      attempt.passed ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {attempt.passed ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {getStudentName(attempt.studentId)}
                      </p>
                      <p className="text-sm text-gray-600">
                        {getCertificationName(attempt.certificationId)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-medium ${
                      attempt.passed ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {attempt.passed ? 'Passed' : 'Not Passed'}
                    </p>
                    <p className="text-sm text-gray-500">
                      {formatDate(attempt.attemptDate)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Top Certifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {certifications.slice(0, 3).map((cert) => {
                const attemptCount = attempts.filter(a => a.certificationId === cert.id).length;
                return (
                  <div key={cert.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{cert.name}</p>
                      <p className="text-sm text-gray-500">{cert.vendor}</p>
                    </div>
                    <span className="text-sm font-medium text-blue-600">
                      {attemptCount} attempts
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Students</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {students.slice(0, 3).map((student) => {
                const studentAttempts = attempts.filter(a => a.studentId === student.id).length;
                return (
                  <div key={student.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{student.name}</p>
                      <p className="text-sm text-gray-500">{student.studentId}</p>
                    </div>
                    <span className="text-sm font-medium text-purple-600">
                      {studentAttempts} attempts
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Success Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Students Certified</span>
                  <span className="font-medium">{studentsWithPasses} / {studentsWithAttempts}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ 
                      width: `${studentsWithAttempts > 0 ? (studentsWithPasses / studentsWithAttempts) * 100 : 0}%` 
                    }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Overall Pass Rate</span>
                  <span className="font-medium">{passRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${passRate}%` }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
