'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface AuthPageProps {}

export default function LoginPage({}: AuthPageProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register' | 'forgot'>('login')
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: ''
  })
  const router = useRouter()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate login/register
    if (activeTab === 'login') {
      // Redirect to chat page after successful login
      router.push('/chat')
    } else if (activeTab === 'register') {
      // Handle registration
      setActiveTab('login')
    } else {
      // Handle forgot password
      alert('Link đặt lại mật khẩu đã được gửi đến email của bạn!')
    }
  }

  const handleQuickLogin = () => {
    // Quick login without form validation for testing
    router.push('/chat')
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-pastel-pink rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-pastel-blue rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-pastel-purple rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Main auth container */}
      <div className="relative z-10 w-full max-w-md">
        <div className="glass rounded-3xl p-8 shadow-2xl border border-white/20">
          {/* Logo and title */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-pastel-pink to-pastel-purple rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl">🥗</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">AI Nutrition Coach</h1>
            <p className="text-gray-600 text-sm">Huấn luyện viên dinh dưỡng thông minh của bạn</p>
          </div>

          {/* Tab buttons */}
          <div className="flex bg-white/20 rounded-2xl p-1 mb-6">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'login' 
                  ? 'bg-white/40 text-gray-800 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Đăng nhập
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'register' 
                  ? 'bg-white/40 text-gray-800 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Đăng ký
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {activeTab === 'register' && (
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Họ và tên"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/30 border border-white/20 rounded-xl placeholder-gray-500 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pastel-purple/50 transition-all"
                  required
                />
              </div>
            )}

            {activeTab !== 'forgot' && (
              <>
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/30 border border-white/20 rounded-xl placeholder-gray-500 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pastel-purple/50 transition-all"
                    required
                  />
                </div>

                <div>
                  <input
                    type="password"
                    name="password"
                    placeholder="Mật khẩu"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/30 border border-white/20 rounded-xl placeholder-gray-500 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pastel-purple/50 transition-all"
                    required
                  />
                </div>

                {activeTab === 'register' && (
                  <div>
                    <input
                      type="password"
                      name="confirmPassword"
                      placeholder="Xác nhận mật khẩu"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/30 border border-white/20 rounded-xl placeholder-gray-500 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pastel-purple/50 transition-all"
                      required
                    />
                  </div>
                )}
              </>
            )}

            {activeTab === 'forgot' && (
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Nhập email để đặt lại mật khẩu"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/30 border border-white/20 rounded-xl placeholder-gray-500 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pastel-purple/50 transition-all"
                  required
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-pastel-pink to-pastel-purple text-white font-medium rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 animate-glow"
            >
              {activeTab === 'login' && 'Đăng nhập'}
              {activeTab === 'register' && 'Tạo tài khoản'}
              {activeTab === 'forgot' && 'Gửi link đặt lại'}
            </button>
          </form>

          {/* Quick Login Button for Testing */}
          <div className="mt-4">
            <button
              onClick={handleQuickLogin}
              className="w-full py-2 bg-gradient-to-r from-pastel-green to-pastel-yellow text-gray-800 font-medium rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 border border-white/30"
            >
              🚀 Đăng nhập nhanh (Test)
            </button>
            <p className="text-xs text-gray-500 text-center mt-1">
              Bỏ qua form để test tính năng chat
            </p>
          </div>

          {/* Forgot password link */}
          {activeTab === 'login' && (
            <div className="text-center mt-4">
              <button
                onClick={() => setActiveTab('forgot')}
                className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
              >
                Quên mật khẩu?
              </button>
            </div>
          )}

          {/* Back to login from forgot password */}
          {activeTab === 'forgot' && (
            <div className="text-center mt-4">
              <button
                onClick={() => setActiveTab('login')}
                className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
              >
                ← Quay lại đăng nhập
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
