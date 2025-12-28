import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Package, Save } from 'lucide-react'

export default function MaterialRequest({ user }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    material: '',
    quantity: '',
    unit: 'bags',
    project: '',
    priority: 'medium',
    notes: '',
  })

  const units = ['bags', 'kg', 'tons', 'trucks', 'pieces', 'liters']
  const projects = [
    'Residential Complex A',
    'Commercial Tower B',
    'Warehouse Project C',
    'Apartment Complex D',
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Material request submitted successfully!')
    navigate('/materials')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-4 pb-24">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/materials')}
            className="p-3 hover:bg-gray-100 rounded-xl transition-all duration-200 transform hover:scale-105"
          >
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <div>
            <h1 className="section-header">Request Material</h1>
            <p className="section-subtitle">Submit a new material procurement request</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="card-elevated space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2.5">
              <Package className="inline mr-2" size={18} />
              Material Name *
            </label>
            <input
              type="text"
              value={formData.material}
              onChange={(e) => setFormData({ ...formData, material: e.target.value })}
              placeholder="e.g., Cement (50kg bags), Steel Bars (TMT)"
              className="input-field"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2.5">
                Quantity *
              </label>
              <input
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                placeholder="0"
                min="0"
                step="0.01"
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2.5">
                Unit *
              </label>
              <select
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                className="input-field"
                required
              >
                {units.map(unit => (
                  <option key={unit} value={unit}>{unit}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2.5">
              Project *
            </label>
            <select
              value={formData.project}
              onChange={(e) => setFormData({ ...formData, project: e.target.value })}
              className="input-field"
              required
            >
              <option value="">Select a project</option>
              {projects.map(project => (
                <option key={project} value={project}>{project}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2.5">
              Priority
            </label>
            <div className="flex gap-3">
              {['low', 'medium', 'high'].map(priority => (
                <button
                  key={priority}
                  type="button"
                  onClick={() => setFormData({ ...formData, priority })}
                  className={`flex-1 px-4 py-3.5 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 ${
                    formData.priority === priority
                      ? priority === 'high'
                        ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg shadow-red-500/30'
                        : priority === 'medium'
                        ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white shadow-lg shadow-yellow-500/30'
                        : 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/30'
                      : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300 shadow-sm'
                  }`}
                >
                  {priority.charAt(0).toUpperCase() + priority.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2.5">
              Additional Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Any additional information or special requirements..."
              rows={3}
              className="input-field resize-none"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate('/materials')}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary flex items-center justify-center gap-2"
            >
              <Save size={20} />
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

