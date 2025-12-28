import { Link } from 'react-router-dom'
import { Plus, Calendar, Users, MapPin, CheckCircle, XCircle, Clock } from 'lucide-react'

export default function AttendanceList({ user }) {
  const attendanceRecords = [
    {
      id: 1,
      date: '2024-12-15',
      totalWorkers: 145,
      present: 138,
      absent: 5,
      halfDay: 2,
      location: 'Site A - Block 1',
      markedBy: 'Rajesh Kumar'
    },
    {
      id: 2,
      date: '2024-12-14',
      totalWorkers: 145,
      present: 142,
      absent: 2,
      halfDay: 1,
      location: 'Site A - Block 1',
      markedBy: 'Rajesh Kumar'
    },
    {
      id: 3,
      date: '2024-12-13',
      totalWorkers: 145,
      present: 140,
      absent: 3,
      halfDay: 2,
      location: 'Site A - Block 1',
      markedBy: 'Rajesh Kumar'
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-4 pb-24">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="section-header">Attendance Records</h1>
            <p className="section-subtitle">Track daily workforce attendance</p>
          </div>
          <Link
            to="/attendance/mark"
            className="btn-primary flex items-center gap-2 shadow-lg"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">Mark Attendance</span>
          </Link>
        </div>

        {/* Attendance Cards */}
        <div className="space-y-4">
          {attendanceRecords.map((record) => (
            <Link
              key={record.id}
              to={`/attendance/${record.id}`}
              className="block card transform hover:scale-[1.01] transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl">
                    <Calendar className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">{record.date}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mt-1.5 font-medium">
                      <MapPin size={16} className="text-primary-500" />
                      <span>{record.location}</span>
                    </div>
                  </div>
                </div>
                <span className="status-approved">Completed</span>
              </div>

              <div className="grid grid-cols-4 gap-3 mb-4">
                <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-100">
                  <CheckCircle className="text-green-600 mx-auto mb-2" size={24} />
                  <p className="text-2xl font-bold text-gray-900">{record.present}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-1">Present</p>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-red-50 to-rose-50 rounded-xl border-2 border-red-100">
                  <XCircle className="text-red-600 mx-auto mb-2" size={24} />
                  <p className="text-2xl font-bold text-gray-900">{record.absent}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-1">Absent</p>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl border-2 border-yellow-100">
                  <Clock className="text-yellow-600 mx-auto mb-2" size={24} />
                  <p className="text-2xl font-bold text-gray-900">{record.halfDay}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-1">Half Day</p>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border-2 border-gray-200">
                  <Users className="text-gray-600 mx-auto mb-2" size={24} />
                  <p className="text-2xl font-bold text-gray-900">{record.totalWorkers}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-1">Total</p>
                </div>
              </div>

              <div className="pt-4 border-t-2 border-gray-100 text-sm text-gray-600 font-semibold">
                Marked by: <span className="text-gray-900">{record.markedBy}</span>
              </div>
            </Link>
          ))}
        </div>

        {attendanceRecords.length === 0 && (
          <div className="card text-center py-12">
            <p className="text-gray-500 mb-4">No attendance records found</p>
            <Link to="/attendance/mark" className="btn-primary inline-flex items-center gap-2">
              <Plus size={20} />
              Mark First Attendance
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

