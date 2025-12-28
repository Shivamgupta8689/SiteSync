import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Smartphone, ArrowRight, Shield } from 'lucide-react'

export default function Login({ onLogin }) {
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState('phone') // 'phone' or 'otp'
  const navigate = useNavigate()

  const handlePhoneSubmit = (e) => {
    e.preventDefault()
    if (phone.length === 10) {
      setStep('otp')
    }
  }

  const handleOtpSubmit = (e) => {
    e.preventDefault()
    if (otp.length === 6) {
      onLogin({ phone, id: '1', name: 'User' })
      navigate('/role-selection')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10 animate-fade-in">
        <div className="w-24 h-24 mb-6 rounded-3xl overflow-hidden 
                bg-white shadow-2xl shadow-primary-900/30 
                transform hover:scale-105 transition-transform duration-300 inline-flex items-center justify-center"> 

  <img
    src="/logo2.png"
    alt="SiteSync Logo"
    className="w-full h-full object-cover"
  />
</div>

          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">SiteSync</h1>
          <p className="text-primary-100 text-lg font-medium">Construction Field Management</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl shadow-primary-900/20 p-8 backdrop-blur-sm border border-white/20">
          {step === 'phone' ? (
            <form onSubmit={handlePhoneSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Smartphone className="h-5 w-5 text-primary-500" />
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="Enter 10-digit mobile number"
                    className="input-field pl-12 text-lg"
                    maxLength={10}
                    required
                  />
                </div>
                <p className="mt-2 text-xs text-gray-500">We'll send an OTP to this number</p>
              </div>

              <button
                type="submit"
                className="w-full btn-primary flex items-center justify-center gap-2"
                disabled={phone.length !== 10}
              >
                Send OTP
                <ArrowRight size={20} />
              </button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter OTP
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  className="input-field text-center text-3xl font-mono tracking-[0.5em] font-bold"
                  maxLength={6}
                  required
                />
                <p className="mt-2 text-xs text-gray-500 text-center">
                  OTP sent to +91 {phone}
                </p>
                <button
                  type="button"
                  onClick={() => setStep('phone')}
                  className="mt-2 text-sm text-primary-600 hover:text-primary-700"
                >
                  Change number
                </button>
              </div>

              <button
                type="submit"
                className="w-full btn-primary flex items-center justify-center gap-2"
                disabled={otp.length !== 6}
              >
                Verify & Login
                <ArrowRight size={20} />
              </button>

              <div className="text-center">
                <button
                  type="button"
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  Resend OTP
                </button>
              </div>
            </form>
          )}
        </div>

        <p className="text-center text-primary-100 text-sm mt-6">
          Secure login with OTP verification
        </p>
      </div>
    </div>
  )
}

