import { useNavigate } from 'react-router-dom'
import { User, Smartphone, Briefcase, LogOut, Settings, Globe, Bell, Shield } from 'lucide-react'

export default function Profile({ user, onLogout }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    onLogout()
    navigate('/login')
  }

  const roleLabels = {
    engineer: 'Site Engineer',
    manager: 'Project Manager',
    owner: 'Owner / Admin'
  }

  const settingsItems = [
    { icon: Bell, label: 'Notifications', action: () => alert('Notifications settings') },
    { icon: Globe, label: 'Language', action: () => alert('Language selector') },
    { icon: Settings, label: 'App Settings', action: () => alert('App settings') },
    { icon: Shield, label: 'Privacy & Security', action: () => alert('Privacy settings') },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-4 pb-24">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="section-header">Profile</h1>
          <p className="section-subtitle">Manage your account settings</p>
        </div>

        {/* Profile Card */}
        <div className="card-elevated mb-6">
          <div className="flex items-center gap-5 mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-primary-500/30">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{user?.name || 'User'}</h2>
              <p className="text-gray-600 flex items-center gap-2 mt-2 font-semibold">
                <Briefcase size={18} className="text-primary-500" />
                {roleLabels[user?.role] || 'User'}
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-5 border-t-2 border-gray-100">
            <div className="flex items-center gap-3 text-gray-700 font-semibold">
              <div className="p-2 bg-primary-100 rounded-lg">
                <Smartphone size={18} className="text-primary-600" />
              </div>
              <span className="text-sm">{user?.phone || '+91 9876543210'}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700 font-semibold">
              <div className="p-2 bg-primary-100 rounded-lg">
                <User size={18} className="text-primary-600" />
              </div>
              <span className="text-sm">User ID: {user?.id || 'N/A'}</span>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="card-elevated mb-6">
          <h3 className="font-bold text-gray-900 mb-5 text-lg">Settings</h3>
          <div className="space-y-2">
            {settingsItems.map((item, idx) => {
              const Icon = item.icon
              return (
                <button
                  key={idx}
                  onClick={item.action}
                  className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-all duration-200 text-left transform hover:scale-[1.01]"
                >
                  <div className="p-3 bg-gradient-to-br from-gray-100 to-gray-50 rounded-xl">
                    <Icon className="text-gray-700" size={22} />
                  </div>
                  <span className="text-gray-900 font-semibold">{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Language Selector */}
        <div className="card-elevated mb-6">
          <h3 className="font-bold text-gray-900 mb-5 text-lg">Language</h3>
          <div className="flex gap-3">
            <button className="flex-1 px-5 py-3.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl font-semibold shadow-lg shadow-primary-500/30">
              English
            </button>
            <button className="flex-1 px-5 py-3.5 bg-white text-gray-700 rounded-xl font-semibold border-2 border-gray-200 hover:border-gray-300 transition-colors shadow-sm">
              हिंदी
            </button>
          </div>
        </div>

        {/* App Info */}
        <div className="card-elevated mb-6">
          <h3 className="font-bold text-gray-900 mb-5 text-lg">App Information</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
              <span className="text-gray-600 font-semibold">Version</span>
              <span className="font-bold text-gray-900">1.0.0</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
              <span className="text-gray-600 font-semibold">Build</span>
              <span className="font-bold text-gray-900">2024.12.15</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-xl border-2 border-green-100">
              <span className="text-gray-600 font-semibold">Offline Mode</span>
              <span className="font-bold text-green-600">Enabled</span>
            </div>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full card-elevated hover:shadow-xl transition-all duration-300 flex items-center gap-4 p-5 text-red-600 transform hover:scale-[1.01] border-2 border-red-100 hover:border-red-200"
        >
          <div className="p-2.5 bg-red-100 rounded-xl">
            <LogOut size={22} />
          </div>
          <span className="font-bold text-lg">Logout</span>
        </button>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>Quasar Construction Field Management</p>
          <p className="mt-1">© 2024 All rights reserved</p>
        </div>
      </div>
    </div>
  )
}

