# UniSecure Developer Handoff Documentation

## Project Overview
**UniSecure** is a Smart Student Entry & Laptop Security System designed for university campuses. This document provides all the information needed to implement the backend functionality in Cursor or any IDE.

**Current Status**: Frontend is complete and production-ready. All UI interactions, animations, and mock flows are implemented. Backend integration is required.

---

## Technology Stack

### Frontend (Complete)
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Routing**: React Router v6
- **State Management**: React Context API (Auth, Theme)

### Backend (To Implement)
- **Recommended**: FastAPI (Python) or Node.js/Express
- **Database**: PostgreSQL
- **Authentication**: JWT tokens
- **File Storage**: S3 or local filesystem
- **Real-time**: WebSockets (optional for guard alerts)

---

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn components
│   ├── BackButton.tsx
│   ├── BarcodeDisplay.tsx
│   ├── NavLink.tsx
│   └── Navbar.tsx
├── contexts/           # React contexts
│   ├── AuthContext.tsx
│   └── ThemeContext.tsx
├── hooks/              # Custom React hooks
│   ├── use-toast.ts
│   ├── use-mobile.tsx
│   └── useInteractiveFeedback.ts
├── lib/                # Utilities and mock data
│   ├── mockData.ts     # Mock data for development
│   └── utils.ts
├── pages/              # Main application pages
│   ├── Landing.tsx
│   ├── Login.tsx
│   ├── AdminDashboard.tsx
│   ├── StudentDashboard.tsx
│   ├── GuardDashboard.tsx
│   └── NotFound.tsx
└── App.tsx             # Main app component with routing
```

---

## API Endpoints Required

### Authentication
```
POST /api/auth/login
Request: { email: string, password: string }
Response: { token: string, user: User }

POST /api/auth/logout
Headers: { Authorization: "Bearer {token}" }
Response: { message: string }

GET /api/auth/me
Headers: { Authorization: "Bearer {token}" }
Response: { user: User }
```

### Users
```
GET /api/users
Response: { users: User[] }

GET /api/users/:id
Response: { user: User }

POST /api/users
Request: { name, email, studentId, role, photo? }
Response: { user: User }

PATCH /api/users/:id
Request: { partial User fields }
Response: { user: User }

DELETE /api/users/:id
Response: { message: string }
```

### Devices
```
GET /api/devices
Query: ?studentId={id}
Response: { devices: Device[] }

GET /api/devices/:id
Response: { device: Device }

POST /api/devices
Request: { studentId, deviceName, brand, serialNumber, barcode, studentPhoto?, laptopPhoto? }
Response: { device: Device }

PATCH /api/devices/:id
Request: { partial Device fields }
Response: { device: Device }

DELETE /api/devices/:id
Response: { message: string }

POST /api/devices/:id/approve
Response: { device: Device }
```

### Entry/Exit Logging
```
POST /api/scan
Request: { code: string (barcode/serialNumber), guardId: string }
Response: { 
  status: 'match' | 'mismatch' | 'not_found',
  device?: Device,
  student?: User,
  isStolen?: boolean
}

GET /api/entry-logs
Query: ?studentId={id}&startDate={date}&endDate={date}
Response: { logs: EntryLog[] }

POST /api/entry-logs
Request: { studentId, deviceId, type: 'entry'|'exit', guardId }
Response: { log: EntryLog }
```

### Alerts
```
GET /api/alerts
Query: ?studentId={id}&status={status}
Response: { alerts: Alert[] }

POST /api/alerts
Request: { studentId, deviceId, type, severity, message }
Response: { alert: Alert }

PATCH /api/alerts/:id
Request: { status: 'open'|'resolved' }
Response: { alert: Alert }
```

### Theft Reports
```
GET /api/theft-reports
Query: ?status={status}
Response: { reports: TheftReport[] }

POST /api/theft-reports
Request: { 
  studentId, 
  deviceName, 
  serialNumber, 
  theftDate, 
  theftTime, 
  location, 
  description 
}
Response: { report: TheftReport }

PATCH /api/theft-reports/:id
Request: { status: 'open'|'investigating'|'resolved'|'closed' }
Response: { report: TheftReport }
```

---

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  student_id VARCHAR(50) UNIQUE NOT NULL,
  role VARCHAR(20) CHECK (role IN ('student', 'guard', 'admin')) NOT NULL,
  photo_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Devices Table
```sql
CREATE TABLE devices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES users(id) ON DELETE CASCADE,
  device_name VARCHAR(255) NOT NULL,
  brand VARCHAR(100) NOT NULL,
  serial_number VARCHAR(100) UNIQUE NOT NULL,
  barcode VARCHAR(100) UNIQUE NOT NULL,
  student_photo_url VARCHAR(500),
  laptop_photo_url VARCHAR(500),
  status VARCHAR(20) CHECK (status IN ('pending', 'approved', 'rejected')) DEFAULT 'pending',
  is_stolen BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Entry Logs Table
```sql
CREATE TABLE entry_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES users(id) ON DELETE CASCADE,
  device_id UUID REFERENCES devices(id) ON DELETE CASCADE,
  guard_id UUID REFERENCES users(id),
  type VARCHAR(10) CHECK (type IN ('entry', 'exit')) NOT NULL,
  timestamp TIMESTAMP DEFAULT NOW(),
  location VARCHAR(255),
  verification_status VARCHAR(20) CHECK (verification_status IN ('success', 'mismatch', 'stolen')),
  notes TEXT
);
```

### Alerts Table
```sql
CREATE TABLE alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES users(id) ON DELETE CASCADE,
  device_id UUID REFERENCES devices(id) ON DELETE SET NULL,
  type VARCHAR(50) NOT NULL,
  severity VARCHAR(20) CHECK (severity IN ('low', 'medium', 'high', 'critical')) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(20) CHECK (status IN ('open', 'resolved')) DEFAULT 'open',
  created_at TIMESTAMP DEFAULT NOW(),
  resolved_at TIMESTAMP
);
```

### Theft Reports Table
```sql
CREATE TABLE theft_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES users(id) ON DELETE CASCADE,
  device_name VARCHAR(255) NOT NULL,
  serial_number VARCHAR(100) NOT NULL,
  theft_date DATE NOT NULL,
  theft_time TIME NOT NULL,
  location VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  status VARCHAR(20) CHECK (status IN ('open', 'investigating', 'resolved', 'closed')) DEFAULT 'open',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

---

## Row Level Security (RLS) Policies

### Students
- Can view only their own records (users, devices, entry_logs, alerts, theft_reports)
- Can insert their own theft reports
- Cannot modify device approval status

### Guards
- Can view all students and devices
- Can insert entry_logs when scanning
- Can create alerts
- Cannot modify users or devices directly

### Admins
- Full CRUD access to all tables
- Can approve/reject device registrations
- Can manage all users and assign roles

---

## File Upload Requirements

### Student Photos
- Max size: 5MB
- Formats: .jpg, .jpeg, .png
- Storage path: `/uploads/students/{studentId}/{filename}`
- Generate thumbnail: 200x200px

### Laptop Photos
- Max size: 5MB
- Formats: .jpg, .jpeg, .png
- Storage path: `/uploads/devices/{deviceId}/{filename}`
- Generate thumbnail: 400x300px

---

## Frontend Integration Points

### AuthContext (`src/contexts/AuthContext.tsx`)
Replace mock authentication with real API calls:
- `login()` → POST /api/auth/login
- `logout()` → POST /api/auth/logout
- Load user from token on app init → GET /api/auth/me

### Mock Data (`src/lib/mockData.ts`)
Replace all mock data arrays with API calls:
- `mockUsers` → GET /api/users
- `mockDevices` → GET /api/devices
- `mockEntryLogs` → GET /api/entry-logs
- `mockAlerts` → GET /api/alerts
- `mockTheftReports` → GET /api/theft-reports

### Dashboard Pages
Update form submissions and data fetching:
- **AdminDashboard**: Device registration → POST /api/devices (with photo uploads)
- **StudentDashboard**: Report stolen → POST /api/theft-reports
- **GuardDashboard**: Scan device → POST /api/scan

---

## Environment Variables

### Backend
```env
DATABASE_URL=postgresql://user:password@localhost:5432/unisecure
JWT_SECRET=your-secure-jwt-secret-key-here
JWT_EXPIRATION=24h
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880
ALLOWED_ORIGINS=http://localhost:5173,https://yourdomain.com
```

### Frontend
```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_UPLOAD_BASE_URL=http://localhost:8000/uploads
```

---

## Security Considerations

1. **Authentication**: Implement JWT with HttpOnly cookies or secure token storage
2. **Password Hashing**: Use bcrypt with minimum 12 rounds
3. **Input Validation**: Validate all inputs on backend (email format, serial numbers, etc.)
4. **File Uploads**: Validate file types, sanitize filenames, use virus scanning
5. **SQL Injection**: Use parameterized queries or ORM
6. **CORS**: Whitelist only production domains
7. **Rate Limiting**: Implement on login and scan endpoints
8. **HTTPS**: Enforce in production
9. **API Keys**: Store in environment variables, never in code

---

## Implementation Steps

### Phase 1: Setup (1-2 days)
1. Set up backend project (FastAPI/Express)
2. Configure PostgreSQL database
3. Set up environment variables
4. Install required dependencies
5. Configure CORS and security middleware

### Phase 2: Authentication (2-3 days)
1. Implement user model and password hashing
2. Create login/logout endpoints
3. Implement JWT token generation and validation
4. Add authentication middleware
5. Test with frontend AuthContext

### Phase 3: Core APIs (3-4 days)
1. Implement Users CRUD endpoints
2. Implement Devices CRUD endpoints
3. Add file upload handling for photos
4. Implement entry logs endpoints
5. Create scan endpoint with verification logic

### Phase 4: Security Features (2-3 days)
1. Implement alerts system
2. Create theft reports endpoints
3. Add device status management
4. Implement RLS policies or authorization middleware
5. Add real-time notifications (optional)

### Phase 5: Testing & Deployment (2-3 days)
1. Write unit tests for critical endpoints
2. Integration testing with frontend
3. Set up CI/CD pipeline
4. Deploy backend (Railway, Render, AWS, etc.)
5. Configure production environment variables
6. Update frontend to use production API

---

## Next Steps

1. **Clone this repository** to your local machine
2. **Open in Cursor** or your preferred IDE
3. **Create backend directory**: `mkdir backend && cd backend`
4. **Initialize backend project**:
   - FastAPI: `pip install fastapi uvicorn sqlalchemy psycopg2-binary python-jose passlib`
   - Express: `npm init && npm install express pg jsonwebtoken bcrypt cors`
5. **Set up database**: Run SQL schema from this document
6. **Implement endpoints**: Start with authentication, then core APIs
7. **Test with frontend**: Update `VITE_API_BASE_URL` in frontend `.env`
8. **Deploy**: Use Railway, Render, or your preferred platform

---

## Support Resources

- **Frontend Codebase**: All components are documented with inline comments
- **Mock Data**: See `src/lib/mockData.ts` for expected data structures
- **UI Components**: shadcn/ui documentation at https://ui.shadcn.com
- **Design System**: See `src/index.css` for color tokens and theme

---

## Contact & Questions

For questions about frontend implementation or clarifications on expected behavior:
- Review component source code in `src/pages/`
- Check mock data structures in `src/lib/mockData.ts`
- Test all user flows in the live preview

**Ready to build!** The frontend is production-ready and waiting for backend integration.
