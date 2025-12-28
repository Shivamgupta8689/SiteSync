import { Link } from 'react-router-dom'
import { TrendingUp, Users, Package, AlertCircle, Calendar, ArrowRight, Clock } from 'lucide-react'

export default function Dashboard({ user }) {
  const role = user?.role || 'engineer'

  const kpis = [
    { label: 'Active Projects', value: '12', icon: TrendingUp, color: 'bg-blue-500', link: '/projects' },
    { label: 'Workforce Today', value: '145', icon: Users, color: 'bg-green-500', link: '/attendance' },
    { label: 'Pending Materials', value: '8', icon: Package, color: 'bg-yellow-500', link: '/materials' },
    { label: 'Pending Approvals', value: '5', icon: AlertCircle, color: 'bg-red-500', link: '/materials' },
  ]

  const recentProjects = [
    { id: 1, name: 'Residential Complex A', progress: 65, status: 'on-track', location: 'Mumbai' },
    { id: 2, name: 'Commercial Tower B', progress: 42, status: 'delayed', location: 'Delhi' },
    { id: 3, name: 'Warehouse Project C', progress: 88, status: 'on-track', location: 'Bangalore' },
  ]

  const alerts = [
    { id: 1, type: 'warning', message: 'Material request pending approval', time: '2h ago' },
    { id: 2, type: 'info', message: 'DPR submitted for review', time: '5h ago' },
    { id: 3, type: 'success', message: 'Invoice #INV-2024-001 paid', time: '1d ago' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-4 pb-24">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">
            Welcome back, {user?.name || 'User'}! 👋
          </h1>
          <p className="text-gray-600 capitalize text-lg font-medium">{role.replace('-', ' ')}</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {kpis.map((kpi) => {
            const Icon = kpi.icon
            return (
              <Link
                key={kpi.label}
                to={kpi.link}
                className="kpi-card group"
              >
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <p className="text-xs text-gray-600 mb-2 font-medium uppercase tracking-wide">{kpi.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{kpi.value}</p>
                  </div>
                  <div className={`${kpi.color} p-4 rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={28} />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Quick Actions */}
        <div className="card-elevated mb-6">
          <h2 className="font-bold text-gray-900 mb-5 text-lg">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/dpr/create"
              className="flex items-center gap-3 p-4 bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl hover:from-primary-100 hover:to-blue-100 transition-all duration-300 border-2 border-primary-100 hover:border-primary-200 transform hover:scale-[1.02]"
            >
              <div className="p-2.5 bg-primary-500 rounded-lg">
                <Calendar className="text-white" size={22} />
              </div>
              <span className="text-sm font-semibold text-primary-900">Create DPR</span>
            </Link>
            <Link
              to="/attendance/mark"
              className="flex items-center gap-3 p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl hover:from-green-100 hover:to-emerald-100 transition-all duration-300 border-2 border-green-100 hover:border-green-200 transform hover:scale-[1.02]"
            >
              <div className="p-2.5 bg-green-500 rounded-lg">
                <Users className="text-white" size={22} />
              </div>
              <span className="text-sm font-semibold text-green-900">Mark Attendance</span>
            </Link>
            <Link
              to="/materials/request"
              className="flex items-center gap-3 p-4 bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl hover:from-yellow-100 hover:to-amber-100 transition-all duration-300 border-2 border-yellow-100 hover:border-yellow-200 transform hover:scale-[1.02]"
            >
              <div className="p-2.5 bg-yellow-500 rounded-lg">
                <Package className="text-white" size={22} />
              </div>
              <span className="text-sm font-semibold text-yellow-900">Request Material</span>
            </Link>
            <Link
              to="/invoices/create"
              className="flex items-center gap-3 p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl hover:from-purple-100 hover:to-indigo-100 transition-all duration-300 border-2 border-purple-100 hover:border-purple-200 transform hover:scale-[1.02]"
            >
              <div className="p-2.5 bg-purple-500 rounded-lg">
                <TrendingUp className="text-white" size={22} />
              </div>
              <span className="text-sm font-semibold text-purple-900">Create Invoice</span>
            </Link>
          </div>
        </div>

        {/* Recent Projects */}
        <div className="card-elevated mb-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-gray-900 text-lg">Recent Projects</h2>
            <Link to="/projects" className="text-sm text-primary-600 font-semibold flex items-center gap-1 hover:text-primary-700 transition-colors">
              View All <ArrowRight size={18} />
            </Link>
          </div>
          <div className="space-y-3">
            {recentProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="block p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl hover:from-gray-100 hover:to-gray-50 transition-all duration-300 border-2 border-gray-100 hover:border-gray-200 transform hover:scale-[1.01]"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900 text-base">{project.name}</h3>
                  <span className={project.status === 'on-track' ? 'status-approved' : 'status-delayed'}>
                    {project.status === 'on-track' ? 'On Track' : 'Delayed'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3 font-medium">
                  <span>{project.location}</span>
                </div>
                <div className="progress-bar mb-2">
                  <div
                    className="progress-fill"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 font-semibold">{project.progress}% Complete</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Alerts & Notifications */}
        <div className="card-elevated">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-gray-900 text-lg">Recent Alerts</h2>
            <div className="p-2 bg-gray-100 rounded-lg">
              <Clock className="text-gray-600" size={20} />
            </div>
          </div>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 rounded-xl border-l-4 shadow-sm ${
                  alert.type === 'warning'
                    ? 'bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-400'
                    : alert.type === 'info'
                    ? 'bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-400'
                    : 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-400'
                }`}
              >
                <p className="text-sm text-gray-900 mb-1.5 font-medium">{alert.message}</p>
                <p className="text-xs text-gray-500 font-medium">{alert.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

