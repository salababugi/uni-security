import { useState } from 'react';
import { Laptop, Calendar, AlertTriangle, Plus, AlertOctagon, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Navbar } from '@/components/Navbar';
import { BackButton } from '@/components/BackButton';
import { BarcodeDisplay } from '@/components/BarcodeDisplay';
import { useAuth } from '@/contexts/AuthContext';
import { mockDevices, mockEntryLogs, mockAlerts } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';

export default function StudentDashboard() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [confirmStolenModal, setConfirmStolenModal] = useState(false);
  const [deviceToReport, setDeviceToReport] = useState<typeof mockDevices[0] | null>(null);
  const [theftReport, setTheftReport] = useState({
    deviceName: '',
    serialNumber: '',
    theftDate: '',
    theftTime: '',
    location: '',
    description: '',
  });

  // Filter data for current student
  const studentDevices = mockDevices.filter((d) => d.studentId === user?.studentId);
  const studentLogs = mockEntryLogs.filter((l) => l.studentId === user?.studentId);
  const studentAlerts = mockAlerts.filter((a) => a.studentId === user?.studentId);

  const handleDeviceChangeRequest = () => {
    toast({
      title: 'Request Submitted',
      description: 'Your device change request has been sent to admin. (Mock action)',
    });
  };

  const handleReportStolen = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Report Submitted',
      description: 'Your stolen laptop report has been sent to admin and security. (Mock action)',
    });
    setReportModalOpen(false);
    setTheftReport({
      deviceName: '',
      serialNumber: '',
      theftDate: '',
      theftTime: '',
      location: '',
      description: '',
    });
  };

  const openReportModal = (device?: typeof mockDevices[0]) => {
    if (device) {
      setTheftReport({
        ...theftReport,
        deviceName: device.deviceName,
        serialNumber: device.serialNumber,
      });
    }
    setReportModalOpen(true);
  };

  const handleReportStolenClick = (device: typeof mockDevices[0]) => {
    setDeviceToReport(device);
    setConfirmStolenModal(true);
  };

  const confirmReportStolen = () => {
    if (deviceToReport) {
      setTheftReport({
        ...theftReport,
        deviceName: deviceToReport.deviceName,
        serialNumber: deviceToReport.serialNumber,
      });
      setConfirmStolenModal(false);
      setReportModalOpen(true);
    }
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <BackButton to="/" />
          <h1 className="text-3xl font-bold mb-2 mt-4">Student Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {user?.name}! Manage your registered devices and view entry history.
          </p>
        </div>

        {/* Alerts */}
        {studentAlerts.length > 0 && (
          <Alert variant="destructive" className="mb-6">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Security Alert</AlertTitle>
            <AlertDescription>
              You have {studentAlerts.length} open security alert(s). Please contact security immediately.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col items-center">
                <img
                  src={user?.photoUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
                  alt={user?.name}
                  className="h-24 w-24 rounded-full mb-4 border-2 border-accent"
                />
                <h3 className="font-semibold text-lg">{user?.name}</h3>
                <p className="text-sm text-muted-foreground">ID: {user?.studentId}</p>
                <p className="text-sm text-muted-foreground">{user?.department}</p>
              </div>
              <div className="pt-4 border-t space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Entries:</span>
                  <span className="font-semibold">{studentLogs.filter((l) => l.type === 'entry').length}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Devices */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Registered Devices</CardTitle>
              <CardDescription>Your approved devices with QR codes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <AnimatePresence>
                {studentDevices.map((device, index) => (
                  <motion.div
                    key={device.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="transition-all"
                  >
                    <Card className="border-2 hover:shadow-lg hover:border-accent/50 transition-all">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex gap-4 flex-1">
                            <img
                              src={device.photoUrl}
                              alt={device.deviceName}
                              className="h-20 w-20 object-cover rounded-md border"
                            />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <Laptop className="h-4 w-4 text-muted-foreground" />
                                <h4 className="font-semibold">{device.deviceName}</h4>
                              </div>
                              <p className="text-sm text-muted-foreground mb-2 font-mono">
                                Serial: {device.serialNumber}
                              </p>
                              <Badge variant={device.status === 'active' ? 'default' : 'secondary'}>
                                {device.status}
                              </Badge>
                            </div>
                          </div>
                          <div className="flex flex-col gap-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="outline" size="sm" onClick={() => setSelectedDevice(device.id)}>
                                  View QR
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>{device.deviceName}</DialogTitle>
                                  <DialogDescription>
                                    Show this QR code to the guard at entry/exit
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="flex justify-center py-6">
                                  <BarcodeDisplay value={device.barcode} size={280} />
                                </div>
                              </DialogContent>
                            </Dialog>
                            <Button
                              variant="destructive"
                              size="sm"
                              className="gap-2 hover:scale-105 transition-transform"
                              onClick={() => handleReportStolenClick(device)}
                            >
                              <AlertOctagon className="h-4 w-4" />
                              Report Stolen
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>

              {studentDevices.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <Laptop className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No devices registered yet.</p>
                  <p className="text-sm mt-2">Contact admin to register your laptop.</p>
                </div>
              )}

              <div className="flex gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="flex-1 gap-2">
                      <Plus className="h-4 w-4" />
                      Request Device Change
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Request Device Change</DialogTitle>
                      <DialogDescription>
                        Submit a request to update or add a new device
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Alert>
                        <AlertDescription>
                          This feature requires backend implementation. Your request will be sent to the admin team.
                        </AlertDescription>
                      </Alert>
                      <Button onClick={handleDeviceChangeRequest} className="w-full">
                        Submit Request (Mock)
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                {/* Confirmation Modal */}
                <Dialog open={confirmStolenModal} onOpenChange={setConfirmStolenModal}>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2 text-destructive">
                        <AlertOctagon className="h-5 w-5" />
                        Report Device as Stolen?
                      </DialogTitle>
                      <DialogDescription>
                        This action will notify the security system and mark this device as stolen.
                        Are you sure you want to proceed?
                      </DialogDescription>
                    </DialogHeader>
                    <div className="flex gap-3 mt-4">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => setConfirmStolenModal(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        variant="destructive"
                        className="flex-1"
                        onClick={confirmReportStolen}
                      >
                        Yes, Report
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <Dialog open={reportModalOpen} onOpenChange={setReportModalOpen}>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Report Stolen Laptop</DialogTitle>
                      <DialogDescription>
                        File a theft report for your registered device
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleReportStolen} className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="report-device">Device Name *</Label>
                          <Input
                            id="report-device"
                            value={theftReport.deviceName}
                            onChange={(e) => setTheftReport({ ...theftReport, deviceName: e.target.value })}
                            placeholder="e.g., MacBook Pro 2023"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="report-serial">Serial Number *</Label>
                          <Input
                            id="report-serial"
                            value={theftReport.serialNumber}
                            onChange={(e) => setTheftReport({ ...theftReport, serialNumber: e.target.value })}
                            placeholder="e.g., MBP-2023-XYZ123"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="theft-date">Date of Theft *</Label>
                          <Input
                            id="theft-date"
                            type="date"
                            value={theftReport.theftDate}
                            onChange={(e) => setTheftReport({ ...theftReport, theftDate: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="theft-time">Approximate Time *</Label>
                          <Input
                            id="theft-time"
                            type="time"
                            value={theftReport.theftTime}
                            onChange={(e) => setTheftReport({ ...theftReport, theftTime: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="theft-location">Location *</Label>
                        <Input
                          id="theft-location"
                          value={theftReport.location}
                          onChange={(e) => setTheftReport({ ...theftReport, location: e.target.value })}
                          placeholder="e.g., Library, Building A, Room 203"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="theft-description">Description *</Label>
                        <Textarea
                          id="theft-description"
                          value={theftReport.description}
                          onChange={(e) => setTheftReport({ ...theftReport, description: e.target.value })}
                          placeholder="Provide details about the incident, any witnesses, or suspicious activity..."
                          rows={4}
                          required
                        />
                      </div>

                      <Alert variant="destructive">
                        <AlertOctagon className="h-4 w-4" />
                        <AlertTitle>Important</AlertTitle>
                        <AlertDescription>
                          Please also file a report with campus security immediately. This system report will be forwarded to admin and security teams.
                        </AlertDescription>
                      </Alert>

                      <div className="flex gap-3">
                        <Button type="button" variant="outline" onClick={() => setReportModalOpen(false)} className="flex-1">
                          Cancel
                        </Button>
                        <Button type="submit" variant="destructive" className="flex-1">
                          Submit Report (Mock)
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>

          {/* Entry/Exit Timeline */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Entry/Exit History
              </CardTitle>
              <CardDescription>Recent campus access logs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {studentLogs.length > 0 ? (
                  studentLogs
                    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                    .map((log) => {
                      const device = studentDevices.find((d) => d.id === log.deviceId);
                      return (
                        <div key={log.id} className="flex items-center gap-4 p-4 rounded-lg border">
                          <div
                            className={`h-3 w-3 rounded-full ${
                              log.status === 'success'
                                ? 'bg-success'
                                : log.status === 'alert'
                                ? 'bg-destructive'
                                : 'bg-warning'
                            }`}
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold capitalize">{log.type}</span>
                              <Badge variant={log.type === 'entry' ? 'default' : 'secondary'}>
                                {log.type}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {device?.deviceName} - {formatDateTime(log.timestamp)}
                            </p>
                          </div>
                          <Badge variant={log.status === 'success' ? 'outline' : 'destructive'}>
                            {log.status}
                          </Badge>
                        </div>
                      );
                    })
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No entry/exit records yet.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
