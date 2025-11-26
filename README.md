# UniSecure - Smart Student Entry & Laptop Security System

A comprehensive campus security solution for tracking and verifying student laptops at entry/exit points.

## 🎯 Overview

UniSecure is a production-ready frontend application that provides:
- **Student Portal**: Device registration, QR code generation, theft reporting
- **Guard Interface**: Real-time device scanning and verification with alerts
- **Admin Dashboard**: User management, device approval, security monitoring

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📱 Demo Accounts

Use these credentials to test different user roles:

### Student
- Email: `john@unisecure.edu`
- Password: `password123`

### Security Guard
- Email: `guard@unisecure.edu`
- Password: `password123`

### Admin
- Email: `admin@unisecure.edu`
- Password: `password123`

## 🛠️ Tech Stack

- **Framework**: React 18 + TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Routing**: React Router v6
- **Build Tool**: Vite

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn components
│   ├── BackButton.tsx
│   ├── BarcodeDisplay.tsx
│   ├── NavLink.tsx
│   └── Navbar.tsx
├── contexts/           # React contexts (Auth, Theme)
├── hooks/              # Custom hooks
├── lib/                # Utilities and mock data
├── pages/              # Main application pages
│   ├── Landing.tsx
│   ├── Login.tsx
│   ├── AdminDashboard.tsx
│   ├── StudentDashboard.tsx
│   ├── GuardDashboard.tsx
│   └── NotFound.tsx
└── App.tsx             # Main app with routing
```

## 🎨 Design System

The project uses a carefully crafted design system with semantic tokens defined in `src/index.css`:

- **Primary Colors**: Navy blue and green (brand colors)
- **Typography**: Poppins font family
- **Animations**: Subtle micro-interactions throughout
- **Theme**: Full dark mode support

## ✨ Key Features

### Interactive Feedback System
- Green ambient glow on interactions
- Ripple effects for touch interactions
- Success/error animations
- Keyboard-accessible focus states

### Guard Dashboard
- Camera-based QR scanning (mocked)
- Real-time verification results
- Audio alerts for mismatches
- Flash screen warnings

### Student Dashboard
- Device registration with photo uploads
- QR code generation
- Report stolen devices
- View entry/exit history

### Admin Dashboard
- User management
- Device approval workflow
- Theft report monitoring
- Developer handoff panel

## 🔧 Environment Variables

Create a `.env` file for backend integration:

```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_UPLOAD_BASE_URL=http://localhost:8000/uploads
```

## 🔒 Security Features

- JWT-ready authentication context
- Role-based access control (Student, Guard, Admin)
- Secure file upload validation
- Input sanitization
- ARIA labels for accessibility
- WCAG AA contrast compliance

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📦 Building for Production

```bash
# Build optimized bundle
npm run build

# Preview production build
npm run preview
```

## 🚀 Deployment

The frontend can be deployed to:
- Vercel (recommended)
- Netlify
- AWS Amplify
- GitHub Pages
- Any static hosting service

## 🔗 Backend Integration

See [DEVELOPER_HANDOFF.md](./DEVELOPER_HANDOFF.md) for:
- API endpoint specifications
- Database schema
- Integration instructions
- Security considerations

## 📚 Documentation

- **Components**: All components are documented with inline comments
- **Mock Data**: See `src/lib/mockData.ts` for data structures
- **API Contract**: See `DEVELOPER_HANDOFF.md` for backend requirements

## 🎯 Next Steps

1. **Backend Development**: Implement APIs according to `DEVELOPER_HANDOFF.md`
2. **Authentication**: Replace mock auth with JWT tokens
3. **File Storage**: Set up S3 or similar for photo uploads
4. **Database**: Implement PostgreSQL schema
5. **WebSockets**: Add real-time guard alerts (optional)

## 🤝 Contributing

This is a university project. For questions or suggestions:
1. Review the code structure and mock data
2. Check `DEVELOPER_HANDOFF.md` for integration details
3. Test all user flows in the preview

## 📄 License

This project is part of a university curriculum and is provided as-is for educational purposes.

---

**Ready for Backend Integration!** 🎉

Frontend is production-ready. Open in Cursor and start implementing the backend according to `DEVELOPER_HANDOFF.md`.
