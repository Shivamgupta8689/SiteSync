import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, Users, Package, Camera, Save } from 'lucide-react'

export default function CreateDPR({ user }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    workDescription: '',
    laborCount: '',
    materials: '',
    photos: [],
  })

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files)
    setFormData({
      ...formData,
      photos: [...formData.photos, ...files.map(f => ({ name: f.name, url: URL.createObjectURL(f) }))]
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('DPR created successfully!')
    navigate('/dpr')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-4 pb-24">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/dpr')}
            className="p-3 hover:bg-gray-100 rounded-xl transition-all duration-200 transform hover:scale-105"
          >
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <div>
            <h1 className="section-header">Create Daily Progress Report</h1>
            <p className="section-subtitle">Record today's construction activities</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="card-elevated space-y-6">
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2.5">
              <Calendar size={18} className="text-primary-500" />
              Date *
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2.5">
              Work Description *
            </label>
            <textarea
              value={formData.workDescription}
              onChange={(e) => setFormData({ ...formData, workDescription: e.target.value })}
              placeholder="Describe the work completed today..."
              rows={4}
              className="input-field resize-none"
              required
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2.5">
              <Users size={18} className="text-primary-500" />
              Labor Count *
            </label>
            <input
              type="number"
              value={formData.laborCount}
              onChange={(e) => setFormData({ ...formData, laborCount: e.target.value })}
              placeholder="Number of workers"
              min="0"
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2.5">
              <Package size={18} className="text-primary-500" />
              Materials Used
            </label>
            <input
              type="text"
              value={formData.materials}
              onChange={(e) => setFormData({ ...formData, materials: e.target.value })}
              placeholder="e.g., Cement, Steel, Sand, Aggregate"
              className="input-field"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2.5">
              <Camera size={18} className="text-primary-500" />
              Upload Site Photos
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary-400 hover:bg-primary-50/50 transition-all duration-200">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoUpload}
                className="hidden"
                id="photo-upload"
              />
              <label
                htmlFor="photo-upload"
                className="cursor-pointer flex flex-col items-center gap-3"
              >
                <div className="p-4 bg-primary-100 rounded-xl">
                  <Camera className="text-primary-600" size={36} />
                </div>
                <span className="text-sm text-gray-700 font-semibold">Tap to upload photos</span>
                <span className="text-xs text-gray-500">Multiple photos allowed</span>
              </label>
            </div>
            {formData.photos.length > 0 && (
              <div className="mt-4 grid grid-cols-3 gap-3">
                {formData.photos.map((photo, idx) => (
                  <div key={idx} className="relative aspect-square bg-gray-200 rounded-xl overflow-hidden shadow-md">
                    <img src={photo.url} alt={photo.name} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate('/dpr')}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary flex items-center justify-center gap-2"
            >
              <Save size={20} />
              Save DPR
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

