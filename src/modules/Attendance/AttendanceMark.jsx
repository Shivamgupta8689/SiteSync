import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, MapPin, Navigation, Users, CheckCircle, XCircle, Clock, Save } from 'lucide-react'

export default function AttendanceMark({ user }) {
  const navigate = useNavigate()
  const [location, setLocation] = useState({ lat: 19.0760, lng: 72.8777, address: 'Mumbai, Maharashtra' })
  const [workers, setWorkers] = useState([
    { id: 1, name: 'Ramesh Kumar', status: 'present' },
    { id: 2, name: 'Suresh Singh', status: 'present' },
    { id: 3, name: 'Amit Patel', status: 'absent' },
    { id: 4, name: 'Vikram Mehta', status: 'present' },
    { id: 5, name: 'Rajesh Shah', status: 'half-day' },
  ])

  const handleStatusChange = (workerId, status) => {
    setWorkers(workers.map(w => w.id === workerId ? { ...w, status } : w))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Attendance marked successfully!')
    navigate('/attendance')
  }

  const getStatusCounts = () => {
    return {
      present: workers.filter(w => w.status === 'present').length,
      absent: workers.filter(w => w.status === 'absent').length,
      halfDay: workers.filter(w => w.status === 'half-day').length,
    }
  }

  const counts = getStatusCounts()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-4 pb-24">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/attendance')}
            className="p-3 hover:bg-gray-100 rounded-xl transition-all duration-200 transform hover:scale-105"
          >
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <div>
            <h1 className="section-header">Mark Attendance</h1>
            <p className="section-subtitle">Record today's workforce attendance</p>
          </div>
        </div>

        {/* GPS Location Card */}
        <div className="card-elevated mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <Navigation className="text-primary-600" size={20} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">GPS Location</h3>
              <p className="text-sm text-gray-600 flex items-center gap-1">
                <MapPin size={14} />
                {location.address}
              </p>
            </div>
            <span className="status-approved">Verified</span>
          </div>
          <button className="w-full btn-secondary text-sm">
            Refresh Location
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="card text-center">
            <CheckCircle className="text-green-600 mx-auto mb-2" size={24} />
            <p className="text-2xl font-bold text-gray-900">{counts.present}</p>
            <p className="text-xs text-gray-600">Present</p>
          </div>
          <div className="card text-center">
            <XCircle className="text-red-600 mx-auto mb-2" size={24} />
            <p className="text-2xl font-bold text-gray-900">{counts.absent}</p>
            <p className="text-xs text-gray-600">Absent</p>
          </div>
          <div className="card text-center">
            <Clock className="text-yellow-600 mx-auto mb-2" size={24} />
            <p className="text-2xl font-bold text-gray-900">{counts.halfDay}</p>
            <p className="text-xs text-gray-600">Half Day</p>
          </div>
        </div>

        {/* Worker List */}
        <form onSubmit={handleSubmit} className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2">
              <Users size={20} />
              Worker List ({workers.length})
            </h2>
          </div>

          <div className="space-y-3 mb-6">
            {workers.map((worker) => (
              <div
                key={worker.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <span className="font-medium text-gray-900">{worker.name}</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleStatusChange(worker.id, 'present')}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      worker.status === 'present'
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Present
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStatusChange(worker.id, 'half-day')}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      worker.status === 'half-day'
                        ? 'bg-yellow-500 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Half Day
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStatusChange(worker.id, 'absent')}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      worker.status === 'absent'
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Absent
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={() => navigate('/attendance')}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary flex items-center justify-center gap-2"
            >
              <Save size={20} />
              Save Attendance
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

