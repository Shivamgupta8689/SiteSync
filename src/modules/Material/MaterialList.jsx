import { Link } from 'react-router-dom'
import { Plus, Package, Clock, CheckCircle, XCircle } from 'lucide-react'

export default function MaterialList({ user }) {
  const requests = [
    {
      id: 1,
      material: 'Cement (50kg bags)',
      quantity: 100,
      unit: 'bags',
      project: 'Residential Complex A',
      requestedBy: 'Rajesh Kumar',
      date: '2024-12-14',
      status: 'pending',
      priority: 'high'
    },
    {
      id: 2,
      material: 'Steel Bars (TMT)',
      quantity: 5000,
      unit: 'kg',
      project: 'Commercial Tower B',
      requestedBy: 'Amit Patel',
      date: '2024-12-13',
      status: 'approved',
      priority: 'high'
    },
    {
      id: 3,
      material: 'Sand (Fine)',
      quantity: 50,
      unit: 'trucks',
      project: 'Warehouse Project C',
      requestedBy: 'Vikram Mehta',
      date: '2024-12-12',
      status: 'rejected',
      priority: 'medium'
    },
    {
      id: 4,
      material: 'Aggregate (20mm)',
      quantity: 30,
      unit: 'trucks',
      project: 'Residential Complex A',
      requestedBy: 'Rajesh Kumar',
      date: '2024-12-11',
      status: 'approved',
      priority: 'medium'
    },
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="text-green-600" size={18} />
      case 'rejected':
        return <XCircle className="text-red-600" size={18} />
      default:
        return <Clock className="text-yellow-600" size={18} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-4 pb-24">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="section-header">Material Requests</h1>
            <p className="section-subtitle">Manage material procurement</p>
          </div>
          <Link
            to="/materials/request"
            className="btn-primary flex items-center gap-2 shadow-lg"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">New Request</span>
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button className="px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl text-sm font-semibold whitespace-nowrap shadow-lg shadow-primary-500/30">
            All
          </button>
          <button className="px-5 py-2.5 bg-white text-gray-700 rounded-xl text-sm font-semibold whitespace-nowrap border-2 border-gray-200 hover:border-gray-300 transition-colors shadow-sm">
            Pending
          </button>
          <button className="px-5 py-2.5 bg-white text-gray-700 rounded-xl text-sm font-semibold whitespace-nowrap border-2 border-gray-200 hover:border-gray-300 transition-colors shadow-sm">
            Approved
          </button>
          <button className="px-5 py-2.5 bg-white text-gray-700 rounded-xl text-sm font-semibold whitespace-nowrap border-2 border-gray-200 hover:border-gray-300 transition-colors shadow-sm">
            Rejected
          </button>
        </div>

        {/* Request Cards */}
        <div className="space-y-4">
          {requests.map((request) => (
            <div
              key={request.id}
              className="card transform hover:scale-[1.01] transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="p-3 bg-gradient-to-br from-primary-100 to-blue-100 rounded-xl">
                    <Package className="text-primary-600" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900 mb-2">{request.material}</h3>
                    <p className="text-sm text-gray-700 font-semibold mb-1">
                      Quantity: <span className="text-gray-900">{request.quantity} {request.unit}</span>
                    </p>
                    <p className="text-sm text-gray-600 font-medium">
                      Project: {request.project}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {getStatusIcon(request.status)}
                  <span className={request.status === 'approved' ? 'status-approved' : request.status === 'rejected' ? 'status-rejected' : 'status-pending'}>
                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t-2 border-gray-100">
                <div className="text-sm text-gray-600 font-semibold">
                  Requested by: <span className="text-gray-900">{request.requestedBy}</span>
                </div>
                <div className="text-sm text-gray-600 font-semibold">
                  {request.date}
                </div>
              </div>

              {user?.role === 'manager' || user?.role === 'owner' ? (
                <div className="flex gap-3 mt-4 pt-4 border-t-2 border-gray-100">
                  {request.status === 'pending' && (
                    <>
                      <button className="flex-1 btn-primary text-sm py-2.5">Approve</button>
                      <button className="flex-1 btn-secondary text-sm py-2.5">Reject</button>
                    </>
                  )}
                </div>
              ) : null}
            </div>
          ))}
        </div>

        {requests.length === 0 && (
          <div className="card text-center py-12">
            <p className="text-gray-500 mb-4">No material requests found</p>
            <Link to="/materials/request" className="btn-primary inline-flex items-center gap-2">
              <Plus size={20} />
              Create First Request
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

