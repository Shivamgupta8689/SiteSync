import { useNavigate } from 'react-router-dom'
import { HardHat, Briefcase, Crown, Check } from 'lucide-react'

export default function RoleSelection({ user, onRoleSelect }) {
  const navigate = useNavigate()

  const roles = [
    {
      id: 'engineer',
      name: 'Site Engineer',
      icon: HardHat,
      color: 'bg-blue-500',
      description: 'Daily progress, attendance, and site management'
    },
    {
      id: 'manager',
      name: 'Project Manager',
      icon: Briefcase,
      color: 'bg-green-500',
      description: 'Project oversight, approvals, and reporting'
    },
    {
      id: 'owner',
      name: 'Owner / Admin',
      icon: Crown,
      color: 'bg-yellow-500',
      description: 'Full access to all projects and analytics'
    }
  ]

  const handleRoleSelect = (roleId) => {
    const updatedUser = { ...user, role: roleId }
    onRoleSelect(updatedUser)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-4 pt-12">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight">Select Your Role</h1>
          <p className="text-gray-600 text-lg">Choose how you'll use Quasar</p>
        </div>

        <div className="space-y-4">
          {roles.map((role) => {
            const Icon = role.icon
            return (
              <button
                key={role.id}
                onClick={() => handleRoleSelect(role.id)}
                className="w-full card text-left group transform hover:scale-[1.02] transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className={`${role.color} p-4 rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={28} />
                  </div>
                  <div className="flex-1 pt-1">
                    <h3 className="font-bold text-lg text-gray-900 mb-2">{role.name}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{role.description}</p>
                  </div>
                  <div className="pt-1">
                    <Check className="text-primary-600" size={24} />
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        <div className="mt-8 p-5 bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl border-2 border-primary-200 shadow-sm">
          <p className="text-sm text-primary-800 font-medium">
            <strong className="font-bold">Note:</strong> You can change your role later in settings
          </p>
        </div>
      </div>
    </div>
  )
}

