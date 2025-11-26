import { useState } from 'react';
import { Users, Laptop, Activity, FileCode, Plus, Upload, AlertTriangle, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Navbar } from '@/components/Navbar';
import { BackButton } from '@/components/BackButton';
import { BarcodeDisplay } from '@/components/BarcodeDisplay';
import { mockUsers, mockDevices, mockEntryLogs, mockApiEndpoints, databaseSchema, mockTheftReports } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';

export default function AdminDashboard() {
  const { toast } = useToast();
  const [selectedStudent, setSelectedStudent] = useState('');
  const [deviceName, setDeviceName] = useState('');
  const [serialNumber, setSerialNumber] = useState('');
  const [generatedBarcode, setGeneratedBarcode] = useState('');
  const [showHandoff, setShowHandoff] = useState(false);
  const [studentPhoto, setStudentPhoto] = useState<string | null>(null);
  const [studentPhotoFile, setStudentPhotoFile] = useState<File | null>(null);
  const [laptopPhoto, setLaptopPhoto] = useState<string | null>(null);
  const [laptopPhotoFile, setLaptopPhotoFile] = useState<File | null>(null);

  const stats = [
    {
      title: 'Total Students',
      value: mockUsers.filter((u) => u.role === 'student').length,
      icon: Users,
      color: 'text-accent',
    },
    {
      title: 'Registered Devices',
      value: mockDevices.length,
      icon: Laptop,
      color: 'text-success',
    },
    {
      title: 'Today\'s Entries',
      value: mockEntryLogs.filter((l) => l.type === 'entry').length,
      icon: Activity,
      color: 'text-primary',
    },
  ];

  const handleGenerateBarcode = () => {
    if (!serialNumber) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter a serial number first.',
      });
      return;
    }
    setGeneratedBarcode(serialNumber);
    toast({
      title: '✔ Barcode Generated',
      description: 'QR code has been generated successfully. (Mock)',
    });
  };

  const handleRegisterDevice = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedStudent || !deviceName || !serialNumber) {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Please fill in all required fields.',
      });
      return;
    }

    toast({
      title: '✔ Device Registered (Mock)',
      description: 'Device ready for backend integration → POST /api/devices',
    });
  };

  const handleApproveDevice = (deviceId: string) => {
    toast({
      title: 'Backend Required',
      description: `Approval would call: POST /api/devices/${deviceId}/approve`,
    });
  };

  const handleExportHandoff = () => {
    const handoffData = {
      mockApiEndpoints,
      databaseSchema,
      instructions: 'Push this code to GitHub and implement backend in Cursor',
    };
    
    console.log('Handoff Data:', handoffData);
    toast({
      title: 'Handoff Data Logged',
      description: 'Check console for API endpoints and database schema.',
    });
  };

  const handleStudentPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
        toast({
          variant: 'destructive',
          title: 'Invalid File Type',
          description: 'Please upload only .jpg, .jpeg, or .png files.',
        });
        return;
      }
      setStudentPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setStudentPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeStudentPhoto = () => {
    setStudentPhoto(null);
    setStudentPhotoFile(null);
  };

  const handleLaptopPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
        toast({
          variant: 'destructive',
          title: 'Invalid File Type',
          description: 'Please upload only .jpg, .jpeg, or .png files.',
        });
        return;
      }
      setLaptopPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLaptopPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLaptopPhoto = () => {
    setLaptopPhoto(null);
    setLaptopPhotoFile(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <BackButton to="/" />
        <div className="flex justify-between items-start mb-8 mt-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage users, devices, and system configuration</p>
          </div>
          <Button variant="outline" onClick={() => setShowHandoff(!showHandoff)} className="gap-2">
            <FileCode className="h-4 w-4" />
            {showHandoff ? 'Hide' : 'Show'} Developer Handoff
          </Button>
        </div>

        {/* Developer Handoff Panel */}
        {showHandoff && (
          <Card className="mb-6 border-accent">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileCode className="h-5 w-5" />
                Developer Handoff Notes
              </CardTitle>
              <CardDescription>Backend implementation guide for Cursor</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertDescription>
                  <strong>Next Steps:</strong> Push this frontend code to GitHub and implement the backend APIs in Cursor.
                </AlertDescription>
              </Alert>

              <div>
                <h4 className="font-semibold mb-2">API Endpoints to Implement:</h4>
                <div className="space-y-2 text-sm font-mono bg-muted p-4 rounded-lg max-h-48 overflow-y-auto">
                  {Object.entries(mockApiEndpoints).map(([category, endpoints]) => (
                    <div key={category}>
                      <p className="font-bold text-accent capitalize">{category}:</p>
                      {endpoints.map((ep, i) => (
                        <p key={i} className="ml-4">
                          {ep.method} {ep.endpoint} - {ep.description}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Database Tables Required:</h4>
                <div className="space-y-2 text-sm font-mono bg-muted p-4 rounded-lg max-h-48 overflow-y-auto">
                  {Object.entries(databaseSchema).map(([table, schema]) => (
                    <div key={table}>
                      <p className="font-bold text-accent">{table}:</p>
                      {Object.entries(schema).map(([field, type]) => (
                        <p key={field} className="ml-4">
                          {field}: {type}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <Button onClick={handleExportHandoff} className="w-full gap-2">
                <FileCode className="h-4 w-4" />
                Export Handoff Data (Console)
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="register" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="register">Register Device</TabsTrigger>
            <TabsTrigger value="devices">Manage Devices</TabsTrigger>
            <TabsTrigger value="users">Manage Users</TabsTrigger>
            <TabsTrigger value="reports">Theft Reports</TabsTrigger>
          </TabsList>

          {/* Device Registration */}
          <TabsContent value="register">
            <Card>
              <CardHeader>
                <CardTitle>Register New Device</CardTitle>
                <CardDescription>Add a new laptop to the system for a student</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleRegisterDevice} className="space-y-6">
                  <Alert>
                    <AlertDescription>
                      <strong>Note:</strong> Form validation works, but save action requires backend implementation.
                    </AlertDescription>
                  </Alert>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="student">Select Student *</Label>
                        <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                          <SelectTrigger id="student">
                            <SelectValue placeholder="Choose a student" />
                          </SelectTrigger>
                          <SelectContent>
                            {mockUsers
                              .filter((u) => u.role === 'student')
                              .map((student) => (
                                <SelectItem key={student.id} value={student.studentId || ''}>
                                  {student.name} ({student.studentId})
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="device-name">Device Name *</Label>
                        <Input
                          id="device-name"
                          placeholder="e.g., MacBook Pro 2023"
                          value={deviceName}
                          onChange={(e) => setDeviceName(e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="serial">Serial Number *</Label>
                        <Input
                          id="serial"
                          placeholder="e.g., MBP-2023-XYZ123"
                          value={serialNumber}
                          onChange={(e) => setSerialNumber(e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="student-photo">Student Photo *</Label>
                        <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-accent transition-colors">
                          {studentPhoto ? (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="relative inline-block"
                            >
                              <img
                                src={studentPhoto}
                                alt="Student"
                                className="h-32 w-32 rounded-full object-cover border-4 border-accent mx-auto"
                              />
                              <Button
                                type="button"
                                variant="destructive"
                                size="icon"
                                className="absolute -top-2 -right-2 h-8 w-8 rounded-full"
                                onClick={removeStudentPhoto}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </motion.div>
                          ) : (
                            <>
                              <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                              <p className="text-sm text-muted-foreground mb-2">Upload student photo</p>
                              <p className="text-xs text-muted-foreground mb-2">JPG, JPEG, or PNG only</p>
                              <Input
                                id="student-photo"
                                type="file"
                                accept=".jpg,.jpeg,.png"
                                onChange={handleStudentPhotoUpload}
                                className="hidden"
                              />
                              <Button
                                variant="outline"
                                size="sm"
                                type="button"
                                onClick={() => document.getElementById('student-photo')?.click()}
                              >
                                Choose File
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="laptop-photo">Laptop Photo *</Label>
                        <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-accent transition-colors">
                          {laptopPhoto ? (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="relative inline-block"
                            >
                              <img
                                src={laptopPhoto}
                                alt="Laptop"
                                className="h-32 w-48 rounded-md object-cover border-4 border-accent mx-auto"
                              />
                              <Button
                                type="button"
                                variant="destructive"
                                size="icon"
                                className="absolute -top-2 -right-2 h-8 w-8 rounded-full"
                                onClick={removeLaptopPhoto}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </motion.div>
                          ) : (
                            <>
                              <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                              <p className="text-sm text-muted-foreground mb-2">Upload laptop photo</p>
                              <p className="text-xs text-muted-foreground mb-2">JPG, JPEG, or PNG only</p>
                              <Input
                                id="laptop-photo"
                                type="file"
                                accept=".jpg,.jpeg,.png"
                                onChange={handleLaptopPhotoUpload}
                                className="hidden"
                              />
                              <Button
                                variant="outline"
                                size="sm"
                                type="button"
                                onClick={() => document.getElementById('laptop-photo')?.click()}
                              >
                                Choose File
                              </Button>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Generate Barcode/QR Code</Label>
                        <Button
                          type="button"
                          variant="outline"
                          className="w-full gap-2"
                          onClick={handleGenerateBarcode}
                        >
                          <Plus className="h-4 w-4" />
                          Generate QR Code
                        </Button>
                      </div>

                      {generatedBarcode && (
                        <div className="border rounded-lg p-4 bg-muted/50">
                          <BarcodeDisplay value={generatedBarcode} size={220} />
                        </div>
                      )}
                    </div>
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Register Device (Requires Backend)
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Manage Devices */}
          <TabsContent value="devices">
            <Card>
              <CardHeader>
                <CardTitle>Registered Devices</CardTitle>
                <CardDescription>View and manage all registered devices</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Device</TableHead>
                      <TableHead>Serial Number</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockDevices.map((device) => {
                      const student = mockUsers.find((u) => u.studentId === device.studentId);
                      return (
                        <TableRow key={device.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{student?.name}</p>
                              <p className="text-sm text-muted-foreground">{device.studentId}</p>
                            </div>
                          </TableCell>
                          <TableCell>{device.deviceName}</TableCell>
                          <TableCell className="font-mono text-sm">{device.serialNumber}</TableCell>
                          <TableCell>
                            <Badge variant={device.status === 'active' ? 'default' : 'secondary'}>
                              {device.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {device.status === 'pending' && (
                              <Button
                                size="sm"
                                onClick={() => handleApproveDevice(device.id)}
                              >
                                Approve
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Manage Users */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>View and manage system users</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Student ID</TableHead>
                      <TableHead>Department</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Badge>{user.role}</Badge>
                        </TableCell>
                        <TableCell>{user.studentId || '-'}</TableCell>
                        <TableCell>{user.department || '-'}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <Alert className="mt-4">
                  <AlertDescription>
                    User creation/editing requires backend implementation. Would call: POST /api/users
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Theft Reports */}
          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>Stolen Laptop Reports</CardTitle>
                <CardDescription>Review and manage theft reports from students</CardDescription>
              </CardHeader>
              <CardContent>
                {mockTheftReports.length > 0 ? (
                  <div className="space-y-4">
                    {mockTheftReports.map((report) => {
                      const student = mockUsers.find((u) => u.studentId === report.studentId);
                      return (
                        <Card key={report.id} className="border-2">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex gap-4">
                                <img
                                  src={student?.photoUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
                                  alt={student?.name}
                                  className="h-16 w-16 rounded-full border-2"
                                />
                                <div>
                                  <h4 className="font-semibold text-lg">{student?.name}</h4>
                                  <p className="text-sm text-muted-foreground">ID: {report.studentId}</p>
                                  <Badge variant={report.status === 'open' ? 'destructive' : 'default'} className="mt-1">
                                    {report.status}
                                  </Badge>
                                </div>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {new Date(report.reportedAt).toLocaleDateString()}
                              </p>
                            </div>
                            
                            <div className="grid md:grid-cols-2 gap-4 mb-4">
                              <div>
                                <p className="text-sm font-semibold text-muted-foreground">Device</p>
                                <p className="font-medium">{report.deviceName}</p>
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-muted-foreground">Serial Number</p>
                                <p className="font-mono text-sm">{report.serialNumber}</p>
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-muted-foreground">Date & Time of Theft</p>
                                <p>{new Date(report.theftDateTime).toLocaleString()}</p>
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-muted-foreground">Location</p>
                                <p>{report.location}</p>
                              </div>
                            </div>

                            <div className="mb-4">
                              <p className="text-sm font-semibold text-muted-foreground mb-1">Description</p>
                              <p className="text-sm bg-muted p-3 rounded-md">{report.description}</p>
                            </div>

                            {report.status === 'open' && (
                              <div className="flex gap-3">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => toast({
                                    title: 'Backend Required',
                                    description: 'Would call: PUT /api/theft-reports/' + report.id + '/resolve',
                                  })}
                                >
                                  Mark as Resolved
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => toast({
                                    title: 'Backend Required',
                                    description: 'Would call: POST /api/alerts with theft report data',
                                  })}
                                >
                                  Create Security Alert
                                </Button>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <AlertTriangle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No theft reports submitted yet.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
