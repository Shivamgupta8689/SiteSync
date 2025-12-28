import { Link } from 'react-router-dom'
import { Plus, MapPin, Calendar, TrendingUp } from 'lucide-react'

export default function ProjectList({ user }) {
  const projects = [
    {
      id: 1,
      name: 'Residential Complex A',
      location: 'Mumbai, Maharashtra',
      startDate: '2024-01-15',
      endDate: '2024-12-31',
      progress: 65,
      status: 'on-track',
      budget: '₹2.5 Cr'
    },
    {
      id: 2,
      name: 'Commercial Tower B',
      location: 'Delhi, NCR',
      startDate: '2024-03-01',
      endDate: '2025-06-30',
      progress: 42,
      status: 'delayed',
      budget: '₹5.8 Cr'
    },
    {
      id: 3,
      name: 'Warehouse Project C',
      location: 'Bangalore, Karnataka',
      startDate: '2023-11-10',
      endDate: '2024-08-15',
      progress: 88,
      status: 'on-track',
      budget: '₹1.2 Cr'
    },
    {
      id: 4,
      name: 'Apartment Complex D',
      location: 'Pune, Maharashtra',
      startDate: '2024-05-20',
      endDate: '2025-11-30',
      progress: 28,
      status: 'on-track',
      budget: '₹3.9 Cr'
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-4 pb-24">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="section-header">Projects</h1>
            <p className="section-subtitle">Manage all your construction projects</p>
          </div>
          <Link
            to="/projects/create"
            className="btn-primary flex items-center gap-2 shadow-lg"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">New Project</span>
          </Link>
        </div>

        {/* Project Cards */}
        <div className="space-y-4">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="block card transform hover:scale-[1.01] transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{project.name}</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2 font-medium">
                      <MapPin size={18} className="text-primary-500" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 font-medium">
                      <Calendar size={18} className="text-primary-500" />
                      <span>{project.startDate} - {project.endDate}</span>
                    </div>
                  </div>
                </div>
                <span className={project.status === 'on-track' ? 'status-approved' : 'status-delayed'}>
                  {project.status === 'on-track' ? 'On Track' : 'Delayed'}
                </span>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600 font-medium">Progress</span>
                  <span className="font-bold text-gray-900">{project.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t-2 border-gray-100">
                <div className="flex items-center gap-2 text-sm text-gray-700 font-semibold">
                  <div className="p-1.5 bg-primary-100 rounded-lg">
                    <TrendingUp size={16} className="text-primary-600" />
                  </div>
                  <span>Budget: {project.budget}</span>
                </div>
                <span className="text-sm text-primary-600 font-bold">View Details →</span>
              </div>
            </Link>
          ))}
        </div>

        {projects.length === 0 && (
          <div className="card text-center py-12">
            <p className="text-gray-500 mb-4">No projects found</p>
            <Link to="/projects/create" className="btn-primary inline-flex items-center gap-2">
              <Plus size={20} />
              Create First Project
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

