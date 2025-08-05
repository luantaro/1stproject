'use client'

import React from 'react'

interface ErrorBoundaryProps {
  children: React.ReactNode
  fallback?: React.ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error?: Error
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('🚨 Error Boundary caught an error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white/70 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/20">
            <div className="text-center space-y-4">
              <div className="text-6xl">😔</div>
              <h2 className="text-2xl font-bold text-gray-800">Oops! Có lỗi xảy ra</h2>
              <p className="text-gray-600">
                Ứng dụng gặp sự cố không mong muốn. Vui lòng tải lại trang.
              </p>
              <div className="space-y-3 pt-4">
                <button 
                  onClick={() => window.location.reload()}
                  className="w-full bg-gradient-to-r from-pink-400 to-purple-400 text-white py-3 px-6 rounded-xl font-medium hover:shadow-lg transition-all duration-300"
                >
                  🔄 Tải lại trang
                </button>
                <button 
                  onClick={() => this.setState({ hasError: false })}
                  className="w-full bg-gradient-to-r from-blue-400 to-cyan-400 text-white py-3 px-6 rounded-xl font-medium hover:shadow-lg transition-all duration-300"
                >
                  ↩️ Thử lại
                </button>
              </div>
              {this.state.error && (
                <details className="mt-4 text-left">
                  <summary className="text-sm text-gray-500 cursor-pointer hover:text-gray-700">
                    Chi tiết lỗi (cho nhà phát triển)
                  </summary>
                  <pre className="mt-2 text-xs text-red-600 bg-red-50 p-3 rounded-lg overflow-auto max-h-32">
                    {this.state.error.toString()}
                  </pre>
                </details>
              )}
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
