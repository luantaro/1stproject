'use client'

import { useState } from 'react'
import { UserNutritionProfile, FormStep } from '@/types/nutrition'

interface NutritionFormProps {
  userName: string;
  onComplete: (profile: UserNutritionProfile) => void;
  onStepChange?: (step: number, total: number) => void;
}

const formSteps: FormStep[] = [
  {
    id: 'age',
    question: 'Bạn bao nhiêu tuổi?',
    type: 'input',
    field: 'age',
    placeholder: 'Ví dụ: 25',
    unit: 'tuổi'
  },
  {
    id: 'gender',
    question: 'Giới tính của bạn?',
    type: 'select',
    field: 'gender',
    options: [
      { value: 'nam', label: '👨 Nam' },
      { value: 'nữ', label: '👩 Nữ' }
    ]
  },
  {
    id: 'height',
    question: 'Chiều cao của bạn?',
    type: 'input',
    field: 'height',
    placeholder: 'Ví dụ: 170',
    unit: 'cm'
  },
  {
    id: 'weight',
    question: 'Cân nặng hiện tại?',
    type: 'input',
    field: 'weight',
    placeholder: 'Ví dụ: 65',
    unit: 'kg'
  },
  {
    id: 'activityLevel',
    question: 'Mức độ vận động hàng ngày?',
    type: 'select',
    field: 'activityLevel',
    options: [
      { value: 'ít vận động', label: '🛋️ Ít vận động (văn phòng, ít tập thể thao)' },
      { value: 'nhẹ', label: '🚶 Nhẹ (tập 1-3 lần/tuần)' },
      { value: 'vừa', label: '🏃 Vừa (tập 3-5 lần/tuần)' },
      { value: 'nặng', label: '💪 Nặng (tập 6-7 lần/tuần)' },
      { value: 'rất nặng', label: '🏋️ Rất nặng (vận động viên)' }
    ]
  },
  {
    id: 'goal',
    question: 'Mục tiêu của bạn là gì?',
    type: 'select',
    field: 'goal',
    options: [
      { value: 'giảm cân', label: '📉 Giảm cân' },
      { value: 'tăng cân', label: '📈 Tăng cân' },
      { value: 'duy trì', label: '⚖️ Duy trì cân nặng' },
      { value: 'tăng cơ', label: '💪 Tăng cơ bắp' }
    ]
  },
  {
    id: 'timeframe',
    question: 'Bạn muốn đạt mục tiêu trong bao lâu?',
    type: 'select',
    field: 'timeframe',
    options: [
      { value: '1 tháng', label: '⚡ 1 tháng' },
      { value: '3 tháng', label: '🎯 3 tháng' },
      { value: '6 tháng', label: '🏆 6 tháng' }
    ]
  },
  {
    id: 'allergies',
    question: 'Bạn có dị ứng thực phẩm nào không?',
    type: 'multi-select',
    field: 'allergies',
    options: [
      { value: 'hải sản', label: '🦐 Hải sản' },
      { value: 'sữa', label: '🥛 Sữa' },
      { value: 'trứng', label: '🥚 Trứng' },
      { value: 'đậu phộng', label: '🥜 Đậu phộng' },
      { value: 'gluten', label: '🌾 Gluten' },
      { value: 'không có', label: '✅ Không có' }
    ]
  }
]

export default function NutritionForm({ userName, onComplete, onStepChange }: NutritionFormProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<Partial<UserNutritionProfile>>({
    name: userName,
    foodPreferences: [],
    allergies: [],
    medicalConditions: []
  })

  const currentStepData = formSteps[currentStep]
  const isLastStep = currentStep === formSteps.length - 1

  const handleInputChange = (field: keyof UserNutritionProfile, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNext = () => {
    if (isLastStep) {
      onComplete(formData as UserNutritionProfile)
    } else {
      const nextStep = currentStep + 1
      setCurrentStep(nextStep)
      onStepChange?.(nextStep + 1, formSteps.length)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      const prevStep = currentStep - 1
      setCurrentStep(prevStep)
      onStepChange?.(prevStep + 1, formSteps.length)
    }
  }

  const isStepValid = () => {
    const field = currentStepData.field
    const value = formData[field]
    
    if (currentStepData.type === 'multi-select') {
      return Array.isArray(value) && value.length > 0
    }
    
    return value !== undefined && value !== null && value !== ''
  }

  const renderInput = () => {
    const field = currentStepData.field
    const value = formData[field]

    switch (currentStepData.type) {
      case 'input':
        return (
          <div className="space-y-3">
            <div className="relative">
              <input
                type="number"
                value={value || ''}
                onChange={(e) => handleInputChange(field, Number(e.target.value))}
                placeholder={currentStepData.placeholder}
                className="w-full px-4 py-3 bg-white/30 border border-white/20 rounded-xl placeholder-gray-500 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pastel-purple/50"
              />
              {currentStepData.unit && (
                <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600 text-sm">
                  {currentStepData.unit}
                </span>
              )}
            </div>
          </div>
        )

      case 'select':
        return (
          <div className="space-y-2">
            {currentStepData.options?.map((option) => (
              <button
                key={option.value}
                onClick={() => handleInputChange(field, option.value)}
                className={`w-full p-3 rounded-xl text-left transition-all ${
                  value === option.value
                    ? 'bg-pastel-purple/40 text-gray-800 border-2 border-pastel-purple/60'
                    : 'bg-white/20 hover:bg-white/30 text-gray-700 border border-white/20'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        )

      case 'multi-select':
        return (
          <div className="space-y-2">
            {currentStepData.options?.map((option) => {
              const currentValues = (value as string[]) || []
              const isSelected = currentValues.includes(option.value)
              
              return (
                <button
                  key={option.value}
                  onClick={() => {
                    let newValues: string[]
                    
                    if (option.value === 'không có') {
                      newValues = ['không có']
                    } else {
                      newValues = isSelected
                        ? currentValues.filter(v => v !== option.value)
                        : [...currentValues.filter(v => v !== 'không có'), option.value]
                    }
                    
                    handleInputChange(field, newValues)
                  }}
                  className={`w-full p-3 rounded-xl text-left transition-all ${
                    isSelected
                      ? 'bg-pastel-purple/40 text-gray-800 border-2 border-pastel-purple/60'
                      : 'bg-white/20 hover:bg-white/30 text-gray-700 border border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    {option.label}
                    {isSelected && (
                      <svg className="w-5 h-5 text-pastel-purple" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="glass rounded-2xl p-6 max-w-md mx-auto">
      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">Bước {currentStep + 1}/{formSteps.length}</span>
          <span className="text-sm text-gray-600">{Math.round(((currentStep + 1) / formSteps.length) * 100)}%</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-pastel-pink to-pastel-purple rounded-full h-2 transition-all duration-300"
            style={{ width: `${((currentStep + 1) / formSteps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          {currentStepData.question}
        </h3>
        {renderInput()}
      </div>

      {/* Navigation buttons */}
      <div className="flex gap-3">
        {currentStep > 0 && (
          <button
            onClick={handlePrevious}
            className="flex-1 py-3 px-4 bg-white/20 hover:bg-white/30 text-gray-700 rounded-xl transition-all"
          >
            ← Quay lại
          </button>
        )}
        
        <button
          onClick={handleNext}
          disabled={!isStepValid()}
          className="flex-1 py-3 px-4 bg-gradient-to-r from-pastel-pink to-pastel-purple text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isLastStep ? '🎯 Tạo thực đơn' : 'Tiếp theo →'}
        </button>
      </div>
    </div>
  )
}
