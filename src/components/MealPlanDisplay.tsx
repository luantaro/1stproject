'use client'

import { WeeklyMealPlan, UserNutritionProfile } from '@/types/nutrition'

interface MealPlanDisplayProps {
  mealPlan: WeeklyMealPlan
  userName: string
  userProfile: UserNutritionProfile
  nutritionAnalysis: {
    bmr: number
    tdee: number
    targetCalories: number
    macroDistribution: {
      protein: number
      carbs: number
      fat: number
    }
    personalizedTips: string[]
  }
}

export default function MealPlanDisplay({ 
  mealPlan, 
  userName, 
  userProfile, 
  nutritionAnalysis 
}: MealPlanDisplayProps) {
  // Validation - Return loading/error states if data is invalid
  if (!mealPlan) {
    return (
      <div className="bg-yellow-50/80 backdrop-blur-sm rounded-xl p-6 border border-yellow-200/50 text-center">
        <div className="text-3xl mb-3">⏳</div>
        <h3 className="font-semibold text-yellow-800">Đang tải thực đơn...</h3>
        <p className="text-sm text-yellow-600 mt-2">Vui lòng chờ trong giây lát.</p>
      </div>
    )
  }

  if (!nutritionAnalysis) {
    return (
      <div className="bg-red-50/80 backdrop-blur-sm rounded-xl p-6 border border-red-200/50 text-center">
        <div className="text-3xl mb-3">❌</div>
        <h3 className="font-semibold text-red-800">Thiếu thông tin dinh dưỡng</h3>
        <p className="text-sm text-red-600 mt-2">Không thể hiển thị thực đơn do thiếu dữ liệu dinh dưỡng.</p>
      </div>
    )
  }

  const days = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật']
  const mealTypes = [
    { key: 'breakfast' as const, name: '🌅 Sáng', icon: '🥐' },
    { key: 'lunch' as const, name: '☀️ Trưa', icon: '🍽️' },
    { key: 'dinner' as const, name: '🌙 Tối', icon: '🍲' },
    { key: 'snacks' as const, name: '🍎 Phụ', icon: '🥨' }
  ]

  return (
    <div className="w-full space-y-6">
      {/* Header với thông tin dinh dưỡng */}
      <div className="bg-gradient-to-r from-green-400/20 to-blue-400/20 backdrop-blur-md rounded-2xl p-6 border border-white/30">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            🎉 Thực đơn 7 ngày cho {userName}
          </h2>
        </div>

        {/* Thông tin dinh dưỡng tổng quan */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white/40 backdrop-blur-sm rounded-xl p-4 text-center">
            <div className="text-2xl mb-2">🔥</div>
            <div className="text-lg font-bold text-gray-800">{nutritionAnalysis.bmr}</div>
            <div className="text-sm text-gray-600">BMR (calo/ngày)</div>
          </div>
          <div className="bg-white/40 backdrop-blur-sm rounded-xl p-4 text-center">
            <div className="text-2xl mb-2">⚡</div>
            <div className="text-lg font-bold text-gray-800">{nutritionAnalysis.tdee}</div>
            <div className="text-sm text-gray-600">TDEE (calo/ngày)</div>
          </div>
          <div className="bg-white/40 backdrop-blur-sm rounded-xl p-4 text-center">
            <div className="text-2xl mb-2">🎯</div>
            <div className="text-lg font-bold text-gray-800">{nutritionAnalysis.targetCalories}</div>
            <div className="text-sm text-gray-600">Mục tiêu (calo/ngày)</div>
          </div>
        </div>

        {/* Phân bố macro */}
        <div className="bg-white/30 backdrop-blur-sm rounded-xl p-4">
          <h3 className="font-semibold text-gray-800 mb-3 text-center">📊 Phân bố Macronutrients</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-blue-600">
                {nutritionAnalysis?.targetCalories && nutritionAnalysis?.macroDistribution?.protein 
                  ? Math.round(nutritionAnalysis.targetCalories * (nutritionAnalysis.macroDistribution.protein / 100) / 4)
                  : 0}g
              </div>
              <div className="text-sm text-gray-600">Protein</div>
              <div className="text-xs text-gray-500">
                {nutritionAnalysis?.macroDistribution?.protein || 0}%
              </div>
            </div>
            <div>
              <div className="text-lg font-bold text-green-600">
                {nutritionAnalysis?.targetCalories && nutritionAnalysis?.macroDistribution?.carbs 
                  ? Math.round(nutritionAnalysis.targetCalories * (nutritionAnalysis.macroDistribution.carbs / 100) / 4)
                  : 0}g
              </div>
              <div className="text-sm text-gray-600">Carbs</div>
              <div className="text-xs text-gray-500">
                {nutritionAnalysis?.macroDistribution?.carbs || 0}%
              </div>
            </div>
            <div>
              <div className="text-lg font-bold text-yellow-600">
                {nutritionAnalysis?.targetCalories && nutritionAnalysis?.macroDistribution?.fat 
                  ? Math.round(nutritionAnalysis.targetCalories * (nutritionAnalysis.macroDistribution.fat / 100) / 9)
                  : 0}g
              </div>
              <div className="text-sm text-gray-600">Fat</div>
              <div className="text-xs text-gray-500">
                {nutritionAnalysis?.macroDistribution?.fat || 0}%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Thực đơn theo ngày */}
      <div className="space-y-4">
        {days.map((day, dayIndex) => (
          <div key={dayIndex} className="bg-white/40 backdrop-blur-md rounded-2xl border border-white/30 overflow-hidden">
            <div className="bg-gradient-to-r from-pastel-pink/30 to-pastel-purple/30 p-4">
              <h3 className="font-bold text-gray-800 text-lg text-center">
                📅 {day}
              </h3>
            </div>
            
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {mealTypes.map((mealType) => {
                  const meal = mealPlan[dayIndex]?.[mealType.key]
                  return (
                    <div key={mealType.key} className="bg-white/50 rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <span className="text-lg">{mealType.icon}</span>
                        <h4 className="font-semibold text-gray-800">{mealType.name}</h4>
                      </div>
                      
                      {meal ? (
                        <div className="space-y-2">
                          {mealType.key === 'snacks' ? (
                            // Handle snacks array
                            Array.isArray(meal) ? (
                              meal.length > 0 ? (
                                <div className="space-y-2">
                                  {meal.map((snack, index) => (
                                    <div key={index} className="border-b pb-2 last:border-0">
                                      <div className="font-medium text-gray-800">{snack.name}</div>
                                      <div className="text-sm text-gray-600">
                                        🔥 {snack.calories} calo
                                      </div>
                                      <div className="text-xs text-gray-500 grid grid-cols-3 gap-1">
                                        <span>P: {snack.protein}g</span>
                                        <span>C: {snack.carbs}g</span>
                                        <span>F: {snack.fat}g</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div className="text-sm text-gray-400 italic">
                                  Không có snack
                                </div>
                              )
                            ) : (
                              <div className="text-sm text-gray-400 italic">
                                Chưa có món ăn
                              </div>
                            )
                          ) : (
                            // Handle single meal
                            !Array.isArray(meal) ? (
                              <>
                                <div className="font-medium text-gray-800">{meal.name}</div>
                                <div className="text-sm text-gray-600">
                                  🔥 {meal.calories} calo
                                </div>
                                <div className="text-xs text-gray-500 grid grid-cols-3 gap-1">
                                  <span>P: {meal.protein}g</span>
                                  <span>C: {meal.carbs}g</span>
                                  <span>F: {meal.fat}g</span>
                                </div>
                                
                                {meal.ingredients && meal.ingredients.length > 0 && (
                                  <div className="mt-2">
                                    <div className="text-xs text-gray-600 font-medium mb-1">Nguyên liệu:</div>
                                    <div className="text-xs text-gray-500">
                                      {meal.ingredients.slice(0, 3).join(', ')}
                                      {meal.ingredients.length > 3 && '...'}
                                    </div>
                                  </div>
                                )}
                              </>
                            ) : (
                              <div className="text-sm text-gray-400 italic">
                                Lỗi định dạng dữ liệu
                              </div>
                            )
                          )}
                        </div>
                      ) : (
                        <div className="text-sm text-gray-400 italic">
                          Chưa có món ăn
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lời khuyên dinh dưỡng */}
      {nutritionAnalysis.personalizedTips && nutritionAnalysis.personalizedTips.length > 0 && (
        <div className="bg-gradient-to-r from-yellow-400/20 to-orange-400/20 backdrop-blur-md rounded-2xl p-6 border border-white/30">
          <h3 className="font-bold text-gray-800 text-lg mb-4 text-center">
            💡 Lời khuyên dinh dưỡng cá nhân
          </h3>
          <div className="space-y-2">
            {nutritionAnalysis.personalizedTips.map((tip: string, index: number) => (
              <div key={index} className="flex items-start space-x-2 bg-white/30 rounded-lg p-3">
                <span className="text-yellow-500 font-bold">{index + 1}.</span>
                <p className="text-gray-700 text-sm">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Ghi chú */}
      <div className="bg-white/30 backdrop-blur-sm rounded-xl p-4 text-center">
        <p className="text-sm text-gray-600">
           Bạn có thể điều chỉnh khẩu phần theo sở thích và tình trạng sức khỏe
        </p>
      </div>
    </div>
  )
}
