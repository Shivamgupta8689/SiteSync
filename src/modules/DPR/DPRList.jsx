import { Link } from 'react-router-dom'
import { Plus, Calendar, Image, FileText } from 'lucide-react'

export default function DPRList({ user }) {
  const dprs = [
    {
      id: 1,
      date: '2024-12-15',
      workDescription: 'Foundation work completed for Block A',
      laborCount: 45,
      materials: 'Cement, Steel, Sand',
      photos: 8,
      status: 'submitted'
    },
    {
      id: 2,
      date: '2024-12-14',
      workDescription: 'Concrete pouring for columns',
      laborCount: 38,
      materials: 'Cement, Aggregate',
      photos: 12,
      status: 'submitted'
    },
    {
      id: 3,
      date: '2024-12-13',
      workDescription: 'Steel reinforcement work',
      laborCount: 32,
      materials: 'Steel bars, Binding wire',
      photos: 6,
      status: 'draft'
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-4 pb-24">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="section-header">Daily Progress Reports</h1>
            <p className="section-subtitle">Track daily construction activities</p>
          </div>
          <Link
            to="/dpr/create"
            className="btn-primary flex items-center gap-2 shadow-lg"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">New DPR</span>
          </Link>
        </div>

        {/* DPR Cards */}
        <div className="space-y-4">
          {dprs.map((dpr) => (
            <Link
              key={dpr.id}
              to={`/dpr/${dpr.id}`}
              className="block card transform hover:scale-[1.01] transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-primary-100 to-blue-100 rounded-xl">
                    <Calendar className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">{dpr.date}</h3>
                    <p className="text-sm text-gray-600 font-medium">{dpr.workDescription}</p>
                  </div>
                </div>
                <span className={dpr.status === 'submitted' ? 'status-approved' : 'status-pending'}>
                  {dpr.status === 'submitted' ? 'Submitted' : 'Draft'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t-2 border-gray-100">
                <div className="flex items-center gap-2 text-sm text-gray-700 font-semibold">
                  <div className="p-1.5 bg-green-100 rounded-lg">
                    <FileText size={16} className="text-green-600" />
                  </div>
                  <span>{dpr.laborCount} Workers</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700 font-semibold">
                  <div className="p-1.5 bg-purple-100 rounded-lg">
                    <Image size={16} className="text-purple-600" />
                  </div>
                  <span>{dpr.photos} Photos</span>
                </div>
                <div className="text-sm text-gray-700 font-semibold truncate">
                  {dpr.materials}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {dprs.length === 0 && (
          <div className="card text-center py-12">
            <p className="text-gray-500 mb-4">No DPRs found</p>
            <Link to="/dpr/create" className="btn-primary inline-flex items-center gap-2">
              <Plus size={20} />
              Create First DPR
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

