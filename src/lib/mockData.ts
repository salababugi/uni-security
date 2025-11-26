export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'guard' | 'student';
  studentId?: string;
  department?: string;
  photoUrl?: string;
}

export interface Device {
  id: string;
  studentId: string;
  deviceName: string;
  serialNumber: string;
  photoUrl?: string;
  status: 'active' | 'pending' | 'flagged';
  registeredAt: string;
  barcode: string;
}

export interface EntryLog {
  id: string;
  studentId: string;
  deviceId: string;
  type: 'entry' | 'exit';
  timestamp: string;
  guardId: string;
  status: 'success' | 'mismatch' | 'alert';
}

export interface Alert {
  id: string;
  studentId: string;
  deviceId: string;
  type: 'device_mismatch' | 'unauthorized_device' | 'multiple_attempts';
  description: string;
  createdAt: string;
  status: 'open' | 'resolved';
}

export interface TheftReport {
  id: string;
  studentId: string;
  deviceName: string;
  serialNumber: string;
  theftDateTime: string;
  location: string;
  description: string;
  reportedAt: string;
  status: 'open' | 'resolved';
  resolvedAt?: string;
}

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Admin',
    email: 'admin@unisecure.edu',
    role: 'admin',
  },
  {
    id: '2',
    name: 'John Guard',
    email: 'guard@unisecure.edu',
    role: 'guard',
  },
  {
    id: '3',
    name: 'Alex Student',
    email: 'alex.student@unisecure.edu',
    role: 'student',
    studentId: 'STU001',
    department: 'Computer Science',
    photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  },
];

export const mockDevices: Device[] = [
  {
    id: 'dev1',
    studentId: 'STU001',
    deviceName: 'MacBook Pro 2023',
    serialNumber: 'MBP-2023-XYZ123',
    photoUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
    status: 'active',
    registeredAt: '2024-01-15T10:00:00Z',
    barcode: 'MBP-2023-XYZ123',
  },
];

export const mockEntryLogs: EntryLog[] = [
  {
    id: 'log1',
    studentId: 'STU001',
    deviceId: 'dev1',
    type: 'entry',
    timestamp: '2024-03-10T08:30:00Z',
    guardId: '2',
    status: 'success',
  },
  {
    id: 'log2',
    studentId: 'STU001',
    deviceId: 'dev1',
    type: 'exit',
    timestamp: '2024-03-10T16:45:00Z',
    guardId: '2',
    status: 'success',
  },
  {
    id: 'log3',
    studentId: 'STU001',
    deviceId: 'dev1',
    type: 'entry',
    timestamp: '2024-03-11T09:00:00Z',
    guardId: '2',
    status: 'success',
  },
];

export const mockAlerts: Alert[] = [];

export const mockTheftReports: TheftReport[] = [
  {
    id: 'theft1',
    studentId: 'STU001',
    deviceName: 'MacBook Pro 2023',
    serialNumber: 'MBP-2023-XYZ123',
    theftDateTime: '2024-03-09T14:30:00Z',
    location: 'Library, Floor 3, Study Room B',
    description: 'I left my laptop on the desk for approximately 10 minutes to get some books. When I returned, it was gone. There were no witnesses that I am aware of.',
    reportedAt: '2024-03-09T15:00:00Z',
    status: 'open',
  },
];

// Mock API endpoints documentation
export const mockApiEndpoints = {
  authentication: [
    { method: 'POST', endpoint: '/api/auth/login', description: 'User login' },
    { method: 'POST', endpoint: '/api/auth/logout', description: 'User logout' },
    { method: 'POST', endpoint: '/api/auth/reset-password', description: 'Password reset request' },
  ],
  users: [
    { method: 'GET', endpoint: '/api/users', description: 'List all users' },
    { method: 'GET', endpoint: '/api/users/:id', description: 'Get user by ID' },
    { method: 'POST', endpoint: '/api/users', description: 'Create new user (admin only)' },
    { method: 'PUT', endpoint: '/api/users/:id', description: 'Update user' },
    { method: 'DELETE', endpoint: '/api/users/:id', description: 'Delete user (admin only)' },
  ],
  devices: [
    { method: 'GET', endpoint: '/api/devices', description: 'List all devices' },
    { method: 'GET', endpoint: '/api/devices/:id', description: 'Get device by ID' },
    { method: 'POST', endpoint: '/api/devices', description: 'Register new device' },
    { method: 'PUT', endpoint: '/api/devices/:id', description: 'Update device' },
    { method: 'DELETE', endpoint: '/api/devices/:id', description: 'Delete device' },
    { method: 'POST', endpoint: '/api/devices/:id/approve', description: 'Approve pending device (admin only)' },
  ],
  entry: [
    { method: 'POST', endpoint: '/api/entry/scan', description: 'Scan device barcode/QR code' },
    { method: 'POST', endpoint: '/api/entry/verify', description: 'Verify device and create entry/exit log' },
    { method: 'GET', endpoint: '/api/entry/logs', description: 'Get entry/exit logs' },
    { method: 'GET', endpoint: '/api/entry/logs/:studentId', description: 'Get logs for specific student' },
  ],
  alerts: [
    { method: 'GET', endpoint: '/api/alerts', description: 'List all alerts' },
    { method: 'POST', endpoint: '/api/alerts', description: 'Create new alert' },
    { method: 'PUT', endpoint: '/api/alerts/:id', description: 'Update alert status' },
  ],
  theftReports: [
    { method: 'GET', endpoint: '/api/theft-reports', description: 'List all theft reports' },
    { method: 'GET', endpoint: '/api/theft-reports/:id', description: 'Get theft report by ID' },
    { method: 'POST', endpoint: '/api/theft-reports', description: 'Submit new theft report' },
    { method: 'PUT', endpoint: '/api/theft-reports/:id', description: 'Update theft report status' },
    { method: 'PUT', endpoint: '/api/theft-reports/:id/resolve', description: 'Mark report as resolved' },
  ],
};

// Expected database schema
export const databaseSchema = {
  users: {
    id: 'UUID PRIMARY KEY',
    email: 'VARCHAR(255) UNIQUE NOT NULL',
    name: 'VARCHAR(255) NOT NULL',
    role: "ENUM('admin', 'guard', 'student') NOT NULL",
    student_id: 'VARCHAR(50) UNIQUE',
    department: 'VARCHAR(255)',
    photo_url: 'TEXT',
    created_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
    updated_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
  },
  devices: {
    id: 'UUID PRIMARY KEY',
    student_id: 'VARCHAR(50) NOT NULL REFERENCES users(student_id)',
    device_name: 'VARCHAR(255) NOT NULL',
    serial_number: 'VARCHAR(255) UNIQUE NOT NULL',
    photo_url: 'TEXT',
    status: "ENUM('active', 'pending', 'flagged') DEFAULT 'pending'",
    barcode: 'TEXT NOT NULL',
    registered_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
  },
  entry_logs: {
    id: 'UUID PRIMARY KEY',
    student_id: 'VARCHAR(50) NOT NULL REFERENCES users(student_id)',
    device_id: 'UUID NOT NULL REFERENCES devices(id)',
    type: "ENUM('entry', 'exit') NOT NULL",
    timestamp: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
    guard_id: 'UUID NOT NULL REFERENCES users(id)',
    status: "ENUM('success', 'mismatch', 'alert') NOT NULL",
  },
  alerts: {
    id: 'UUID PRIMARY KEY',
    student_id: 'VARCHAR(50) NOT NULL REFERENCES users(student_id)',
    device_id: 'UUID REFERENCES devices(id)',
    type: "ENUM('device_mismatch', 'unauthorized_device', 'multiple_attempts') NOT NULL",
    description: 'TEXT NOT NULL',
    created_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
    status: "ENUM('open', 'resolved') DEFAULT 'open'",
    resolved_at: 'TIMESTAMP',
    resolved_by: 'UUID REFERENCES users(id)',
  },
  theft_reports: {
    id: 'UUID PRIMARY KEY',
    student_id: 'VARCHAR(50) NOT NULL REFERENCES users(student_id)',
    device_name: 'VARCHAR(255) NOT NULL',
    serial_number: 'VARCHAR(255) NOT NULL',
    theft_date_time: 'TIMESTAMP NOT NULL',
    location: 'VARCHAR(500) NOT NULL',
    description: 'TEXT NOT NULL',
    reported_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
    status: "ENUM('open', 'resolved') DEFAULT 'open'",
    resolved_at: 'TIMESTAMP',
    resolved_by: 'UUID REFERENCES users(id)',
  },
};
