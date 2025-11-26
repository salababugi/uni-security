import { useState, useRef } from 'react';
import { Camera, CheckCircle, XCircle, AlertTriangle, Phone, AlertOctagon, Video, VideoOff, Volume2, VolumeX, Laptop } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';
import { BackButton } from '@/components/BackButton';
import { useAuth } from '@/contexts/AuthContext';
import { mockDevices, mockUsers, mockTheftReports } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';
import { useInteractiveFeedback } from '@/hooks/useInteractiveFeedback';

type ScanResult = {
  status: 'success' | 'mismatch' | 'not_found';
  device?: typeof mockDevices[0];
  student?: typeof mockUsers[0];
};

export default function GuardDashboard() {
  const { user } = useAuth();
  const { toast } = useToast();
  const { triggerFeedback, triggerRipple } = useInteractiveFeedback();
  const [scanning, setScanning] = useState(false);
  const [manualInput, setManualInput] = useState('');
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [flashScreen, setFlashScreen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const scanButtonRef = useRef<HTMLButtonElement>(null);
  const alertAudioRef = useRef<HTMLAudioElement | null>(null);
  const successAudioRef = useRef<HTMLAudioElement | null>(null);

  const stolenDevices = mockTheftReports.filter(r => r.status === 'open');

  const playSound = (type: 'alert' | 'success') => {
    if (!soundEnabled) return;
    
    // In production, replace with actual audio files
    // const audio = type === 'alert' ? alertAudioRef.current : successAudioRef.current;
    // audio?.play();
    
    // Mock sound feedback
    console.log(`🔊 Playing ${type} sound`);
  };

  const handleScan = async (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerRipple(e);
    if (scanButtonRef.current) {
      triggerFeedback(scanButtonRef.current, 'neutral');
    }
    
    setScanning(true);
    setScanResult(null);

    // Simulate scanning delay
    setTimeout(() => {
      const value = manualInput || 'MBP-2023-XYZ123'; // Default to test device
      const device = mockDevices.find((d) => d.barcode === value || d.serialNumber === value);

      if (!device) {
        setScanResult({ status: 'not_found' });
        playSound('alert');
        toast({
          variant: 'destructive',
          title: 'Device Not Found',
          description: 'No registered device found with this code.',
        });
      } else {
        const student = mockUsers.find((u) => u.studentId === device.studentId);
        
        // Check if device is stolen
        const isStolen = stolenDevices.some(r => r.serialNumber === device.serialNumber);
        
        // Simulate random mismatch for demo (10% chance) or if stolen
        const isMismatch = isStolen || Math.random() < 0.1;
        
        setScanResult({
          status: isMismatch ? 'mismatch' : 'success',
          device,
          student,
        });

        if (isMismatch) {
          // Flash red screen
          setFlashScreen(true);
          setTimeout(() => setFlashScreen(false), 2000);
          
          // Play alert sound
          playSound('alert');
          
          toast({
            variant: 'destructive',
            title: '⚠️ SECURITY ALERT!',
            description: isStolen ? 'STOLEN DEVICE DETECTED!' : 'Device mismatch detected!',
          });
        } else {
          playSound('success');
          toast({
            title: '✔ Verification Successful',
            description: 'Device ownership confirmed.',
          });
        }
      }

      setScanning(false);
    }, 1500);
  };

  const toggleCamera = () => {
    setCameraActive(!cameraActive);
    if (!cameraActive) {
      toast({
        title: 'Camera Activated',
        description: 'Camera scanning mode enabled. (Mock camera)',
      });
    }
  };

  const handleCallSecurity = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerRipple(e);
    playSound('alert');
    toast({
      title: 'Security Called',
      description: 'Emergency notification sent to security team. (Mock action)',
    });
  };

  const handleCreateAlert = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerRipple(e);
    toast({
      title: 'Alert Created',
      description: 'Security alert logged in the system. (Mock action)',
    });
  };

  const resetScan = () => {
    setScanResult(null);
    setManualInput('');
  };

  return (
    <div className="min-h-screen bg-background relative">
      {/* Audio elements (hidden) */}
      <audio ref={alertAudioRef} src="/sounds/alert.mp3" preload="auto" />
      <audio ref={successAudioRef} src="/sounds/success.mp3" preload="auto" />
      
      {/* Red flash overlay for alerts */}
      <AnimatePresence>
        {flashScreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-destructive z-50 pointer-events-none"
          />
        )}
      </AnimatePresence>

      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <BackButton to="/" />
            <h1 className="text-3xl font-bold mb-2 mt-4">Guard Dashboard</h1>
            <p className="text-muted-foreground">Verify student devices and manage security</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSoundEnabled(!soundEnabled)}
            aria-label={soundEnabled ? 'Mute sounds' : 'Enable sounds'}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </Button>
        </div>

        {/* Active Alerts */}
        {stolenDevices.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Active Theft Alerts</AlertTitle>
              <AlertDescription>
                {stolenDevices.length} stolen device(s) reported. Check all devices carefully.
              </AlertDescription>
            </Alert>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Scanner Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-5 w-5" />
                  Device Scanner
                </CardTitle>
                <CardDescription>Scan QR code or enter device code manually</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Camera Toggle */}
                <div className="flex gap-2">
                  <Button
                    variant={cameraActive ? 'default' : 'outline'}
                    onClick={toggleCamera}
                    className="flex-1"
                  >
                    {cameraActive ? (
                      <>
                        <Video className="mr-2 h-4 w-4" />
                        Camera Active
                      </>
                    ) : (
                      <>
                        <VideoOff className="mr-2 h-4 w-4" />
                        Start Camera
                      </>
                    )}
                  </Button>
                </div>

                {/* Mock Camera View */}
                {cameraActive && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="aspect-video bg-muted rounded-lg flex items-center justify-center border-2 border-accent/20"
                  >
                    <div className="text-center">
                      <Camera className="h-16 w-16 mx-auto mb-4 text-muted-foreground animate-pulse" />
                      <p className="text-sm text-muted-foreground">Mock Camera Preview</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Position QR code in frame
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Manual Input */}
                <div className="space-y-2">
                  <Label htmlFor="manual-code">Or Enter Code Manually</Label>
                  <Input
                    id="manual-code"
                    placeholder="e.g., MBP-2023-XYZ123"
                    value={manualInput}
                    onChange={(e) => setManualInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !scanning && scanButtonRef.current?.click()}
                  />
                </div>

                {/* Scan Button */}
                <Button
                  ref={scanButtonRef}
                  onClick={handleScan}
                  disabled={scanning}
                  className="w-full"
                  size="lg"
                >
                  {scanning ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="mr-2"
                      >
                        <Camera className="h-5 w-5" />
                      </motion.div>
                      Scanning...
                    </>
                  ) : (
                    <>
                      <Camera className="mr-2 h-5 w-5" />
                      Scan Device
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Results Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Verification Result</CardTitle>
                <CardDescription>Device and student information</CardDescription>
              </CardHeader>
              <CardContent>
                <AnimatePresence mode="wait">
                  {!scanResult ? (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center py-12 text-center"
                    >
                      <Camera className="h-16 w-16 text-muted-foreground mb-4" />
                      <p className="text-muted-foreground">
                        Scan a device to see verification results
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="space-y-4"
                    >
                      {/* Status Badge */}
                      <div className="flex justify-center mb-4">
                        {scanResult.status === 'success' && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 200 }}
                          >
                            <Badge className="px-4 py-2 text-lg bg-success hover:bg-success/90">
                              <CheckCircle className="mr-2 h-5 w-5" />
                              ✔ Verified
                            </Badge>
                          </motion.div>
                        )}
                        {scanResult.status === 'mismatch' && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ repeat: 3, duration: 0.3 }}
                          >
                            <Badge variant="destructive" className="px-4 py-2 text-lg">
                              <AlertOctagon className="mr-2 h-5 w-5" />
                              ⚠️ MISMATCH
                            </Badge>
                          </motion.div>
                        )}
                        {scanResult.status === 'not_found' && (
                          <Badge variant="secondary" className="px-4 py-2 text-lg">
                            <XCircle className="mr-2 h-5 w-5" />
                            Not Found
                          </Badge>
                        )}
                      </div>

                      {/* Student & Device Info */}
                      {scanResult.student && scanResult.device && (
                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className="space-y-4"
                        >
                          <div className="grid grid-cols-2 gap-4">
                            {/* Student Photo */}
                            <div>
                              <p className="text-sm font-medium mb-2">Student</p>
                              <div className="aspect-square bg-muted rounded-lg flex items-center justify-center border-2 border-border">
                                <span className="text-4xl">{scanResult.student.name.charAt(0)}</span>
                              </div>
                            </div>

                            {/* Device Photo */}
                            <div>
                              <p className="text-sm font-medium mb-2">Device</p>
                              <div className="aspect-square bg-muted rounded-lg flex items-center justify-center border-2 border-border">
                                <Laptop className="h-12 w-12 text-muted-foreground" />
                              </div>
                            </div>
                          </div>

                          {/* Details */}
                          <div className="space-y-2 p-4 bg-muted/50 rounded-lg">
                            <div>
                              <p className="text-xs text-muted-foreground">Student Name</p>
                              <p className="font-medium">{scanResult.student.name}</p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Student ID</p>
                              <p className="font-medium">{scanResult.student.studentId}</p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Device</p>
                              <p className="font-medium">{scanResult.device.deviceName}</p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Serial Number</p>
                              <p className="font-medium font-mono text-sm">{scanResult.device.serialNumber}</p>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-2">
                            {scanResult.status === 'mismatch' && (
                              <Button
                                variant="destructive"
                                onClick={handleCallSecurity}
                                className="flex-1"
                              >
                                <Phone className="mr-2 h-4 w-4" />
                                Call Security
                              </Button>
                            )}
                            <Button
                              variant="outline"
                              onClick={resetScan}
                              className="flex-1"
                            >
                              Scan Next
                            </Button>
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
