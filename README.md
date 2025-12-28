# Quasar - Construction Field Management App

A mobile-first construction field management application designed for Indian construction sites. This is a frontend-only prototype built with React, Tailwind CSS, and React Router.

## 🚀 Features

### Core Modules

1. **Authentication Module**
   - Mobile number + OTP login
   - Role selection (Site Engineer, Project Manager, Owner/Admin)

2. **Project Management**
   - Project list with progress tracking
   - Create new projects
   - View project details and summary

3. **Daily Progress Report (DPR)**
   - Create DPR with work description
   - Labor count tracking
   - Material usage recording
   - Photo upload functionality
   - DPR history timeline

4. **Attendance Module**
   - GPS-based attendance marking
   - Worker list management
   - Status tracking (Present/Absent/Half Day)
   - Daily attendance summary

5. **Material Management**
   - Material request form
   - Request status tracking (Pending/Approved/Rejected)
   - Approval workflow UI
   - Material consumption summary

6. **Billing & Invoicing**
   - GST-ready invoice creation
   - Invoice list with status
   - Line items management
   - Invoice status (Draft/Sent/Paid)

7. **Dashboard**
   - Role-based KPI cards
   - Quick actions
   - Recent projects
   - Alerts & notifications

8. **Profile & Settings**
   - User profile management
   - Language selector (EN/HI)
   - App settings
   - Privacy & security

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## 🎨 Design Features

- **Mobile-first** responsive design
- **Offline-friendly** UI indicators
- **Touch-optimized** large buttons
- **Status color coding**:
  - 🟢 Green: Approved/Completed
  - 🟡 Yellow: Pending
  - 🔴 Red: Delayed/Rejected
- **Clean typography** (Inter/Roboto)
- **Modular component** architecture

## 📱 Usage

1. **Login**: Enter mobile number and OTP (any 6 digits work for demo)
2. **Select Role**: Choose your role (Engineer/Manager/Owner)
3. **Navigate**: Use bottom navigation to access different modules
4. **Create**: Use "New" buttons to create projects, DPRs, invoices, etc.

## 🗂️ Project Structure

```
src/
├── modules/
│   ├── Auth/          # Authentication screens
│   ├── Dashboard/     # Dashboard module
│   ├── Project/       # Project management
│   ├── DPR/           # Daily Progress Reports
│   ├── Attendance/    # Attendance tracking
│   ├── Material/      # Material management
│   ├── Billing/       # Invoicing & billing
│   └── Profile/       # User profile & settings
├── components/        # Reusable components
├── App.jsx           # Main app with routing
└── main.jsx          # Entry point
```

## 🎯 Key Features

- ✅ Mobile-first responsive design
- ✅ Role-based UI (Engineer/Manager/Owner)
- ✅ GPS location indicators
- ✅ Photo upload UI
- ✅ GST-ready invoice forms
- ✅ Status badges and indicators
- ✅ Offline sync indicators
- ✅ Clean, professional UI
- ✅ Modular, reusable components

## 📝 Notes

- This is a **frontend-only** prototype
- All data is stored in localStorage (demo purposes)
- No backend API integration
- OTP verification is simulated (any 6 digits work)
- GPS location is simulated with dummy coordinates

## 🚧 Future Enhancements

- Backend API integration
- Real GPS location services
- Image upload to cloud storage
- Push notifications
- Offline data synchronization
- Multi-language support (Hindi)
- Advanced reporting and analytics

## 📄 License

This project is created for demonstration purposes.

---

**Built with ❤️ for Indian Construction Sites**

