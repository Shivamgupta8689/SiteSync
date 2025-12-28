import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Login from './modules/Auth/Login'
import RoleSelection from './modules/Auth/RoleSelection'
import Dashboard from './modules/Dashboard/Dashboard'
import ProjectList from './modules/Project/ProjectList'
import ProjectView from './modules/Project/ProjectView'
import CreateProject from './modules/Project/CreateProject'
import DPRList from './modules/DPR/DPRList'
import CreateDPR from './modules/DPR/CreateDPR'
import AttendanceMark from './modules/Attendance/AttendanceMark'
import AttendanceList from './modules/Attendance/AttendanceList'
import MaterialList from './modules/Material/MaterialList'
import MaterialRequest from './modules/Material/MaterialRequest'
import InvoiceList from './modules/Billing/InvoiceList'
import CreateInvoice from './modules/Billing/CreateInvoice'
import Profile from './modules/Profile/Profile'
import BottomNav from './components/BottomNav'

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 pb-20">
        <Routes>
          <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/role-selection" />} />
          <Route path="/role-selection" element={user ? <RoleSelection user={user} onRoleSelect={handleLogin} /> : <Navigate to="/login" />} />
          
          {user && (
            <>
              <Route path="/" element={<Dashboard user={user} />} />
              <Route path="/dashboard" element={<Dashboard user={user} />} />
              
              <Route path="/projects" element={<ProjectList user={user} />} />
              <Route path="/projects/create" element={<CreateProject user={user} />} />
              <Route path="/projects/:id" element={<ProjectView user={user} />} />
              
              <Route path="/dpr" element={<DPRList user={user} />} />
              <Route path="/dpr/create" element={<CreateDPR user={user} />} />
              
              <Route path="/attendance" element={<AttendanceList user={user} />} />
              <Route path="/attendance/mark" element={<AttendanceMark user={user} />} />
              
              <Route path="/materials" element={<MaterialList user={user} />} />
              <Route path="/materials/request" element={<MaterialRequest user={user} />} />
              
              <Route path="/invoices" element={<InvoiceList user={user} />} />
              <Route path="/invoices/create" element={<CreateInvoice user={user} />} />
              
              <Route path="/profile" element={<Profile user={user} onLogout={handleLogout} />} />
            </>
          )}
          
          <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
        </Routes>
        
        {user && <BottomNav user={user} />}
      </div>
    </Router>
  )
}

export default App

