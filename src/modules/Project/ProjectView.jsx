import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, MapPin, Calendar, TrendingUp, Edit, FileText, Users, Package } from 'lucide-react'

export default function ProjectView({ user }) {
  const { id } = useParams()
  const navigate = useNavigate()

  // Dummy project data
  const project = {
    id: parseInt(id),
    name: 'Residential Complex A',
    location: 'Mumbai, Maharashtra',
    startDate: '2024-01-15',
    endDate: '2024-12-31',
    progress: 65,
    status: 'on-track',
    budget: '₹2.5 Cr',
    description: 'A modern residential complex with 200 units, parking facilities, and community amenities.',
    workforce: 145,
    materialsPending: 3,
    dprCount: 45,
  }

  const stats = [
    { label: 'DPR Reports', value: project.dprCount, icon: FileText, link: '/dpr' },
    { label: 'Workforce', value: project.workforce, icon: Users, link: '/attendance' },
    { label: 'Pending Materials', value: project.materialsPending, icon: Package, link: '/materials' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-4 pb-24">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/projects')}
            className="p-3 hover:bg-gray-100 rounded-xl transition-all duration-200 transform hover:scale-105"
          >
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <div className="flex-1">
            <h1 className="section-header">{project.name}</h1>
            <p className="section-subtitle">Project Details</p>
          </div>
          <button className="p-3 hover:bg-gray-100 rounded-xl transition-all duration-200 transform hover:scale-105">
            <Edit size={20} className="text-gray-700" />
          </button>
        </div>

        {/* Project Summary Card */}
        <div className="card-elevated mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className={project.status === 'on-track' ? 'status-approved' : 'status-delayed'}>
                {project.status === 'on-track' ? 'On Track' : 'Delayed'}
              </span>
            </div>
          </div>

          <div className="space-y-3 mb-5">
            <div className="flex items-center gap-3 text-gray-700 font-medium">
              <div className="p-2 bg-primary-100 rounded-lg">
                <MapPin size={18} className="text-primary-600" />
              </div>
              <span>{project.location}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700 font-medium">
              <div className="p-2 bg-primary-100 rounded-lg">
                <Calendar size={18} className="text-primary-600" />
              </div>
              <span>{project.startDate} - {project.endDate}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700 font-medium">
              <div className="p-2 bg-primary-100 rounded-lg">
                <TrendingUp size={18} className="text-primary-600" />
              </div>
              <span>Budget: {project.budget}</span>
            </div>
          </div>

          <div className="mb-5">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-600 font-semibold">Overall Progress</span>
              <span className="font-bold text-gray-900 text-lg">{project.progress}%</span>
            </div>
            <div className="progress-bar h-3">
              <div
                className="progress-fill h-3"
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>

          <p className="text-sm text-gray-600 leading-relaxed font-medium">{project.description}</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Link
                key={stat.label}
                to={stat.link}
                className="card text-center transform hover:scale-105 transition-all duration-300"
              >
                <div className="flex justify-center mb-3">
                  <div className="p-3 bg-gradient-to-br from-primary-100 to-blue-100 rounded-xl">
                    <Icon className="text-primary-600" size={24} />
                  </div>
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-xs text-gray-600 font-semibold uppercase tracking-wide">{stat.label}</p>
              </Link>
            )
          })}
        </div>

        {/* Recent Activity */}
        <div className="card-elevated">
          <h2 className="font-bold text-gray-900 mb-5 text-lg">Recent Activity</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-primary-50 to-blue-50 rounded-xl border-l-4 border-primary-500">
              <div className="w-3 h-3 bg-primary-600 rounded-full mt-1.5 shadow-sm" />
              <div className="flex-1">
                <p className="text-sm text-gray-900 font-semibold">DPR submitted for today</p>
                <p className="text-xs text-gray-500 mt-1 font-medium">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-l-4 border-green-500">
              <div className="w-3 h-3 bg-green-600 rounded-full mt-1.5 shadow-sm" />
              <div className="flex-1">
                <p className="text-sm text-gray-900 font-semibold">Material request approved</p>
                <p className="text-xs text-gray-500 mt-1 font-medium">5 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl border-l-4 border-yellow-500">
              <div className="w-3 h-3 bg-yellow-600 rounded-full mt-1.5 shadow-sm" />
              <div className="flex-1">
                <p className="text-sm text-gray-900 font-semibold">Attendance marked for 145 workers</p>
                <p className="text-xs text-gray-500 mt-1 font-medium">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

