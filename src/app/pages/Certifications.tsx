import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../components/ui/dialog';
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { Plus, Pencil, Trash2, Award, CheckCircle, XCircle, Calendar } from 'lucide-react';
import { Certification, CertificationAttempt } from '../types';
import { toast } from 'sonner';
import { Textarea } from '../components/ui/textarea';

export default function Certifications() {
  const { students, certifications, attempts, addCertification, updateCertification, deleteCertification, addAttempt, updateAttempt, deleteAttempt } = useData();
  const { user } = useAuth();
  const [isCertDialogOpen, setIsCertDialogOpen] = useState(false);
  const [isAttemptDialogOpen, setIsAttemptDialogOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<Certification | null>(null);
  const [editingAttempt, setEditingAttempt] = useState<CertificationAttempt | null>(null);
  const [certFormData, setCertFormData] = useState({
    name: '',
    vendor: '',
    description: '',
  });
  const [attemptFormData, setAttemptFormData] = useState({
    studentId: '',
    certificationId: '',
    attemptDate: '',
    passed: false,
    passDate: '',
  });

  const isAdmin = user?.role === 'admin';

  // Certification Management
  const handleOpenCertDialog = (cert?: Certification) => {
    if (cert) {
      setEditingCert(cert);
      setCertFormData({
        name: cert.name,
        vendor: cert.vendor,
        description: cert.description,
      });
    } else {
      setEditingCert(null);
      setCertFormData({
        name: '',
        vendor: '',
        description: '',
      });
    }
    setIsCertDialogOpen(true);
  };

  const handleCloseCertDialog = () => {
    setIsCertDialogOpen(false);
    setEditingCert(null);
  };

  const handleCertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCert) {
      updateCertification(editingCert.id, certFormData);
      toast.success('Certification updated successfully');
    } else {
      addCertification(certFormData);
      toast.success('Certification added successfully');
    }
    handleCloseCertDialog();
  };

  const handleDeleteCert = (cert: Certification) => {
    if (window.confirm(`Are you sure you want to delete ${cert.name}? This will also delete all related attempts.`)) {
      deleteCertification(cert.id);
      toast.success('Certification deleted successfully');
    }
  };

  // Attempt Management
  const handleOpenAttemptDialog = (attempt?: CertificationAttempt) => {
    if (attempt) {
      setEditingAttempt(attempt);
      setAttemptFormData({
        studentId: attempt.studentId,
        certificationId: attempt.certificationId,
        attemptDate: attempt.attemptDate,
        passed: attempt.passed,
        passDate: attempt.passDate || '',
      });
    } else {
      setEditingAttempt(null);
      setAttemptFormData({
        studentId: '',
        certificationId: '',
        attemptDate: new Date().toISOString().split('T')[0],
        passed: false,
        passDate: '',
      });
    }
    setIsAttemptDialogOpen(true);
  };

  const handleCloseAttemptDialog = () => {
    setIsAttemptDialogOpen(false);
    setEditingAttempt(null);
  };

  const handleAttemptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      ...attemptFormData,
      passDate: attemptFormData.passed ? attemptFormData.passDate : undefined,
    };
    
    if (editingAttempt) {
      updateAttempt(editingAttempt.id, data);
      toast.success('Certification attempt updated successfully');
    } else {
      addAttempt(data);
      toast.success('Certification attempt recorded successfully');
    }
    handleCloseAttemptDialog();
  };

  const handleDeleteAttempt = (attempt: CertificationAttempt) => {
    if (window.confirm('Are you sure you want to delete this certification attempt?')) {
      deleteAttempt(attempt.id);
      toast.success('Certification attempt deleted successfully');
    }
  };

  const getStudentName = (studentId: string) => {
    return students.find(s => s.id === studentId)?.name || 'Unknown';
  };

  const getCertificationName = (certId: string) => {
    return certifications.find(c => c.id === certId)?.name || 'Unknown';
  };

  const getCertificationAttempts = (certId: string) => {
    return attempts.filter(a => a.certificationId === certId);
  };

  const getCertificationPasses = (certId: string) => {
    return attempts.filter(a => a.certificationId === certId && a.passed).length;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Certifications</h2>
          <p className="text-gray-600 mt-1">Manage certifications and track student attempts</p>
        </div>
      </div>

      <Tabs defaultValue="attempts" className="space-y-6">
        <TabsList>
          <TabsTrigger value="attempts">Certification Attempts</TabsTrigger>
          <TabsTrigger value="catalog">Certification Catalog</TabsTrigger>
        </TabsList>

        {/* Attempts Tab */}
        <TabsContent value="attempts" className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-semibold">Certification Attempts</h3>
              <p className="text-sm text-gray-600 mt-1">Record and track student certification attempts</p>
            </div>
            {isAdmin && (
              <Button onClick={() => handleOpenAttemptDialog()}>
                <Plus className="w-4 h-4 mr-2" />
                Record Attempt
              </Button>
            )}
          </div>

          <Card>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Certification</TableHead>
                      <TableHead>Attempt Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Pass Date</TableHead>
                      {isAdmin && <TableHead className="text-right">Actions</TableHead>}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attempts.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={isAdmin ? 6 : 5} className="text-center py-8 text-gray-500">
                          No certification attempts recorded yet
                        </TableCell>
                      </TableRow>
                    ) : (
                      [...attempts]
                        .sort((a, b) => new Date(b.attemptDate).getTime() - new Date(a.attemptDate).getTime())
                        .map((attempt) => (
                          <TableRow key={attempt.id}>
                            <TableCell className="font-medium">
                              {getStudentName(attempt.studentId)}
                            </TableCell>
                            <TableCell>{getCertificationName(attempt.certificationId)}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2 text-gray-600">
                                <Calendar className="w-4 h-4" />
                                {formatDate(attempt.attemptDate)}
                              </div>
                            </TableCell>
                            <TableCell>
                              {attempt.passed ? (
                                <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  Passed
                                </Badge>
                              ) : (
                                <Badge variant="secondary" className="bg-red-100 text-red-700">
                                  <XCircle className="w-3 h-3 mr-1" />
                                  Not Passed
                                </Badge>
                              )}
                            </TableCell>
                            <TableCell className="text-gray-600">
                              {attempt.passDate ? formatDate(attempt.passDate) : '-'}
                            </TableCell>
                            {isAdmin && (
                              <TableCell className="text-right">
                                <div className="flex justify-end gap-2">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleOpenAttemptDialog(attempt)}
                                  >
                                    <Pencil className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleDeleteAttempt(attempt)}
                                  >
                                    <Trash2 className="w-4 h-4 text-red-600" />
                                  </Button>
                                </div>
                              </TableCell>
                            )}
                          </TableRow>
                        ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Catalog Tab */}
        <TabsContent value="catalog" className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-semibold">Certification Catalog</h3>
              <p className="text-sm text-gray-600 mt-1">Available certifications for students</p>
            </div>
            {isAdmin && (
              <Button onClick={() => handleOpenCertDialog()}>
                <Plus className="w-4 h-4 mr-2" />
                Add Certification
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert) => {
              const certAttempts = getCertificationAttempts(cert.id);
              const passes = getCertificationPasses(cert.id);
              const passRate = certAttempts.length > 0 
                ? ((passes / certAttempts.length) * 100).toFixed(0) 
                : '0';

              return (
                <Card key={cert.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Award className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{cert.name}</CardTitle>
                          <CardDescription>{cert.vendor}</CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600">{cert.description}</p>
                    <div className="flex items-center justify-between pt-2 border-t">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-gray-900">{certAttempts.length}</p>
                        <p className="text-xs text-gray-500">Attempts</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-green-600">{passes}</p>
                        <p className="text-xs text-gray-500">Passed</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-blue-600">{passRate}%</p>
                        <p className="text-xs text-gray-500">Pass Rate</p>
                      </div>
                    </div>
                    {isAdmin && (
                      <div className="flex gap-2 pt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => handleOpenCertDialog(cert)}
                        >
                          <Pencil className="w-4 h-4 mr-1" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 text-red-600 hover:text-red-700"
                          onClick={() => handleDeleteCert(cert)}
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          Delete
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* Certification Dialog */}
      <Dialog open={isCertDialogOpen} onOpenChange={setIsCertDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingCert ? 'Edit Certification' : 'Add New Certification'}
            </DialogTitle>
            <DialogDescription>
              {editingCert
                ? 'Update certification details below'
                : 'Enter the details for the new certification'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCertSubmit}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="certName">Certification Name *</Label>
                <Input
                  id="certName"
                  value={certFormData.name}
                  onChange={(e) => setCertFormData({ ...certFormData, name: e.target.value })}
                  placeholder="e.g., CompTIA A+"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="vendor">Vendor/Provider *</Label>
                <Input
                  id="vendor"
                  value={certFormData.vendor}
                  onChange={(e) => setCertFormData({ ...certFormData, vendor: e.target.value })}
                  placeholder="e.g., CompTIA"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={certFormData.description}
                  onChange={(e) => setCertFormData({ ...certFormData, description: e.target.value })}
                  placeholder="Brief description of the certification"
                  required
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleCloseCertDialog}>
                Cancel
              </Button>
              <Button type="submit">
                {editingCert ? 'Update' : 'Add'} Certification
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Attempt Dialog */}
      <Dialog open={isAttemptDialogOpen} onOpenChange={setIsAttemptDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingAttempt ? 'Edit Certification Attempt' : 'Record Certification Attempt'}
            </DialogTitle>
            <DialogDescription>
              {editingAttempt
                ? 'Update the certification attempt details'
                : 'Enter the details for the certification attempt'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAttemptSubmit}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="student">Student *</Label>
                <Select
                  value={attemptFormData.studentId}
                  onValueChange={(value) => setAttemptFormData({ ...attemptFormData, studentId: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a student" />
                  </SelectTrigger>
                  <SelectContent>
                    {students.map((student) => (
                      <SelectItem key={student.id} value={student.id}>
                        {student.name} ({student.studentId})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="certification">Certification *</Label>
                <Select
                  value={attemptFormData.certificationId}
                  onValueChange={(value) => setAttemptFormData({ ...attemptFormData, certificationId: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a certification" />
                  </SelectTrigger>
                  <SelectContent>
                    {certifications.map((cert) => (
                      <SelectItem key={cert.id} value={cert.id}>
                        {cert.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="attemptDate">Attempt Date *</Label>
                <Input
                  id="attemptDate"
                  type="date"
                  value={attemptFormData.attemptDate}
                  onChange={(e) => setAttemptFormData({ ...attemptFormData, attemptDate: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="passed">Result *</Label>
                <Select
                  value={attemptFormData.passed ? 'true' : 'false'}
                  onValueChange={(value) => {
                    const passed = value === 'true';
                    setAttemptFormData({ 
                      ...attemptFormData, 
                      passed,
                      passDate: passed ? attemptFormData.attemptDate : ''
                    });
                  }}
                  required
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Passed</SelectItem>
                    <SelectItem value="false">Not Passed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {attemptFormData.passed && (
                <div className="space-y-2">
                  <Label htmlFor="passDate">Pass Date *</Label>
                  <Input
                    id="passDate"
                    type="date"
                    value={attemptFormData.passDate}
                    onChange={(e) => setAttemptFormData({ ...attemptFormData, passDate: e.target.value })}
                    required
                  />
                </div>
              )}
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleCloseAttemptDialog}>
                Cancel
              </Button>
              <Button type="submit">
                {editingAttempt ? 'Update' : 'Record'} Attempt
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
