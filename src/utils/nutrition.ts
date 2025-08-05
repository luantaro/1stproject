import { UserNutritionProfile, WeeklyMealPlan, DayMealPlan, Meal } from '@/types/nutrition'

export class NutritionCalculator {
  // Tính BMR (Basal Metabolic Rate)
  static calculateBMR(profile: UserNutritionProfile): number {
    const { age, gender, weight, height } = profile

    if (gender === 'nam') {
      return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
    } else {
      return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age)
    }
  }

  // Tính TDEE (Total Daily Energy Expenditure)
  static calculateTDEE(bmr: number, activityLevel: string): number {
    const multipliers: Record<string, number> = {
      'ít vận động': 1.2,
      'nhẹ': 1.375,
      'vừa': 1.55,
      'nặng': 1.725,
      'rất nặng': 1.9
    }
    return Math.round(bmr * multipliers[activityLevel])
  }

  // Tính calo mục tiêu
  static calculateTargetCalories(tdee: number, goal: string, timeframe?: string): number {
    let baseAdjustment = 0

    // Điều chỉnh cơ bản theo mục tiêu
    switch (goal) {
      case 'giảm cân':
        baseAdjustment = -500 // Mặc định giảm 0.5kg/tuần
        break
      case 'tăng cân':
        baseAdjustment = 500 // Mặc định tăng 0.5kg/tuần
        break
      case 'tăng cơ':
        baseAdjustment = 300 // Tăng cơ nhẹ nhàng
        break
      default:
        baseAdjustment = 0 // Duy trì
    }

    // Điều chỉnh theo thời gian đạt mục tiêu
    if (timeframe) {
      const timeMultiplier = {
        '1 tháng': 1.5,  // Tích cực hơn - tăng deficit/surplus 50%
        '3 tháng': 1.0,  // Chuẩn - giữ nguyên
        '6 tháng': 0.7   // Nhẹ nhàng - giảm deficit/surplus 30%
      }
      
      const multiplier = timeMultiplier[timeframe as keyof typeof timeMultiplier] || 1.0
      baseAdjustment = Math.round(baseAdjustment * multiplier)
    }

    const targetCalories = tdee + baseAdjustment
    return Math.max(1200, Math.min(4000, targetCalories)) // Giới hạn an toàn
  }

  // Tính phân bổ macro
  static calculateMacros(calories: number, goal: string, timeframe?: string) {
    let proteinPercent = 0.25
    let carbPercent = 0.45
    let fatPercent = 0.30

    switch (goal) {
      case 'giảm cân':
        proteinPercent = 0.35
        carbPercent = 0.35
        fatPercent = 0.30
        break
      case 'tăng cơ':
        proteinPercent = 0.30
        carbPercent = 0.40
        fatPercent = 0.30
        break
    }

    // Với 1 tháng, tăng protein để bảo vệ cơ bắp
    if (timeframe === '1 tháng') {
      proteinPercent = Math.min(proteinPercent + 0.05, 0.45) // Tăng protein thêm 5%
      carbPercent = Math.max(carbPercent - 0.05, 0.25) // Giảm carbs tương ứng
    }

    return {
      protein: Math.round((calories * proteinPercent) / 4), // 4 calo/g protein
      carbs: Math.round((calories * carbPercent) / 4), // 4 calo/g carbs
      fat: Math.round((calories * fatPercent) / 9) // 9 calo/g fat
    }
  }
}

// Database thực phẩm Việt Nam mẫu
const vietnameseMeals = {
  breakfast: [
    {
      name: 'Phở gà',
      calories: 350,
      protein: 25,
      carbs: 45,
      fat: 8,
      ingredients: ['Bánh phở', 'Thịt gà', 'Hành lá', 'Ngò gai', 'Giá đỗ']
    },
    {
      name: 'Bánh mì thịt nướng',
      calories: 380,
      protein: 18,
      carbs: 45,
      fat: 12,
      ingredients: ['Bánh mì', 'Thịt nướng', 'Pate', 'Dưa chua', 'Ngò']
    },
    {
      name: 'Cháo gà',
      calories: 300,
      protein: 20,
      carbs: 40,
      fat: 6,
      ingredients: ['Gạo', 'Thịt gà', 'Hành phi', 'Rau răm']
    },
    {
      name: 'Xôi gà',
      calories: 420,
      protein: 22,
      carbs: 55,
      fat: 10,
      ingredients: ['Gạo nếp', 'Thịt gà', 'Lạc rang', 'Hành phi']
    }
  ],
  lunch: [
    {
      name: 'Cơm gà nướng',
      calories: 520,
      protein: 35,
      carbs: 60,
      fat: 12,
      ingredients: ['Cơm gạo lứt', 'Gà nướng', 'Rau muống xào', 'Canh chua']
    },
    {
      name: 'Bún bò Huế',
      calories: 480,
      protein: 28,
      carbs: 55,
      fat: 15,
      ingredients: ['Bún', 'Thịt bò', 'Chả lụa', 'Rau thơm', 'Tôm khô']
    },
    {
      name: 'Cơm tấm sườn nướng',
      calories: 550,
      protein: 32,
      carbs: 58,
      fat: 18,
      ingredients: ['Cơm tấm', 'Sườn nướng', 'Bì', 'Dưa chua', 'Nước mắm']
    },
    {
      name: 'Mì Quảng',
      calories: 500,
      protein: 30,
      carbs: 50,
      fat: 16,
      ingredients: ['Mì Quảng', 'Tôm', 'Thịt heo', 'Trứng cút', 'Rau sống']
    }
  ],
  dinner: [
    {
      name: 'Canh chua cá',
      calories: 350,
      protein: 25,
      carbs: 30,
      fat: 10,
      ingredients: ['Cá tra', 'Cà chua', 'Dứa', 'Đậu bắp', 'Me chua']
    },
    {
      name: 'Gỏi cuốn tôm thịt',
      calories: 320,
      protein: 22,
      carbs: 35,
      fat: 8,
      ingredients: ['Bánh tráng', 'Tôm', 'Thịt luộc', 'Bún', 'Rau sống']
    },
    {
      name: 'Cháo tôm',
      calories: 280,
      protein: 18,
      carbs: 35,
      fat: 6,
      ingredients: ['Gạo', 'Tôm', 'Thịt bằm', 'Hành phi', 'Ngò']
    },
    {
      name: 'Salad gà nướng',
      calories: 300,
      protein: 28,
      carbs: 20,
      fat: 12,
      ingredients: ['Gà nướng', 'Bắp cải', 'Cà rốt', 'Dưa leo', 'Nước mắm']
    }
  ],
  snacks: [
    {
      name: 'Sữa chua',
      calories: 80,
      protein: 4,
      carbs: 12,
      fat: 2,
      ingredients: ['Sữa chua không đường']
    },
    {
      name: 'Chuối',
      calories: 90,
      protein: 1,
      carbs: 23,
      fat: 0,
      ingredients: ['Chuối tiêu']
    },
    {
      name: 'Hạnh nhân',
      calories: 160,
      protein: 6,
      carbs: 6,
      fat: 14,
      ingredients: ['Hạnh nhân rang']
    }
  ]
}

export class MealPlanGenerator {
  static generateWeeklyPlan(profile: UserNutritionProfile): WeeklyMealPlan {
    const bmr = NutritionCalculator.calculateBMR(profile)
    const tdee = NutritionCalculator.calculateTDEE(bmr, profile.activityLevel)
    const targetCalories = NutritionCalculator.calculateTargetCalories(tdee, profile.goal, profile.timeframe)
    const macros = NutritionCalculator.calculateMacros(targetCalories, profile.goal, profile.timeframe)

    const week: DayMealPlan[] = Array.from({ length: 7 }, (_, dayIndex) => 
      this.generateDayPlan(dayIndex + 1, targetCalories, macros, profile)
    )

    // Convert array to indexed object as expected by WeeklyMealPlan type
    const weeklyPlan = week.reduce((acc, dayPlan, index) => {
      acc[index] = dayPlan
      return acc
    }, {} as { [dayIndex: number]: DayMealPlan })

    return {
      ...weeklyPlan,
      tips: this.generatePersonalizedTips(profile, bmr, tdee, targetCalories)
    }
  }

  private static generateDayPlan(
    day: number, 
    targetCalories: number, 
    macros: any, 
    profile: UserNutritionProfile
  ): DayMealPlan {
    // Phân bổ calo: Sáng 25%, Trưa 35%, Tối 30%, Snack 10%
    const calorieDistribution = {
      breakfast: Math.round(targetCalories * 0.25),
      lunch: Math.round(targetCalories * 0.35),
      dinner: Math.round(targetCalories * 0.30),
      snacks: Math.round(targetCalories * 0.10)
    }

    const breakfast = this.selectMeal('breakfast', calorieDistribution.breakfast, profile)
    const lunch = this.selectMeal('lunch', calorieDistribution.lunch, profile)
    const dinner = this.selectMeal('dinner', calorieDistribution.dinner, profile)
    const snacks = this.selectSnacks(calorieDistribution.snacks, profile)

    const totalCalories = breakfast.calories + lunch.calories + dinner.calories + 
                         snacks.reduce((sum, snack) => sum + snack.calories, 0)

    return {
      day,
      date: this.getDateString(day - 1),
      breakfast,
      lunch,
      dinner,
      snacks,
      totalCalories,
      macros: {
        protein: breakfast.protein + lunch.protein + dinner.protein + 
                snacks.reduce((sum, snack) => sum + snack.protein, 0),
        carbs: breakfast.carbs + lunch.carbs + dinner.carbs + 
               snacks.reduce((sum, snack) => sum + snack.carbs, 0),
        fat: breakfast.fat + lunch.fat + dinner.fat + 
             snacks.reduce((sum, snack) => sum + snack.fat, 0)
      }
    }
  }

  private static selectMeal(mealType: keyof typeof vietnameseMeals, targetCalories: number, profile: UserNutritionProfile): Meal {
    const mealOptions = vietnameseMeals[mealType as keyof typeof vietnameseMeals]
    
    // Filter based on allergies
    let filteredMeals = mealOptions.filter(meal => {
      if (profile.allergies.includes('hải sản')) {
        return !meal.ingredients.some(ingredient => 
          ingredient.toLowerCase().includes('tôm') || 
          ingredient.toLowerCase().includes('cua') ||
          ingredient.toLowerCase().includes('cá')
        )
      }
      return true
    })

    // Filter based on timeframe and goal
    if (profile.timeframe === '1 tháng') {
      if (profile.goal === 'giảm cân') {
        // Ưu tiên món ít calo, nhiều protein
        filteredMeals = filteredMeals.filter(meal => 
          meal.calories <= targetCalories + 50 && meal.protein >= 15
        ).sort((a, b) => (b.protein / b.calories) - (a.protein / a.calories))
      } else if (profile.goal === 'tăng cân') {
        // Ưu tiên món nhiều calo, cân bằng macro
        filteredMeals = filteredMeals.filter(meal => 
          meal.calories >= targetCalories - 100
        ).sort((a, b) => b.calories - a.calories)
      }
    } else if (profile.timeframe === '6 tháng') {
      // Ưu tiên sự đa dạng, không quá khắt khe
      filteredMeals = filteredMeals.sort(() => Math.random() - 0.5) // Random để tăng đa dạng
    }

    // Select meal closest to target calories from filtered list
    if (filteredMeals.length === 0) filteredMeals = mealOptions // Fallback

    return filteredMeals.reduce((closest, meal) => 
      Math.abs(meal.calories - targetCalories) < Math.abs(closest.calories - targetCalories) 
        ? meal 
        : closest
    )
  }

  private static selectSnacks(targetCalories: number, profile: UserNutritionProfile): Meal[] {
    const snackOptions = vietnameseMeals.snacks
    const selectedSnacks: Meal[] = []
    let remainingCalories = targetCalories

    while (remainingCalories > 50 && selectedSnacks.length < 3) {
      const suitableSnacks = snackOptions.filter(snack => 
        snack.calories <= remainingCalories && 
        !selectedSnacks.includes(snack)
      )
      
      if (suitableSnacks.length === 0) break
      
      const selectedSnack = suitableSnacks[Math.floor(Math.random() * suitableSnacks.length)]
      selectedSnacks.push(selectedSnack)
      remainingCalories -= selectedSnack.calories
    }

    return selectedSnacks
  }

  private static calculateHealthScore(profile: UserNutritionProfile): number {
    let score = 7 // Base score
    
    if (profile.goal === 'duy trì') score += 1
    if (profile.activityLevel !== 'ít vận động') score += 1
    if (!profile.allergies.includes('không có')) score += 1
    
    return Math.min(score, 10)
  }

  private static generateShoppingList(week: DayMealPlan[]) {
    const categories = {
      'Thịt & Hải sản': [
        { name: 'Thịt gà', quantity: '1kg', estimated_price: 120000 },
        { name: 'Thịt heo nạc', quantity: '500g', estimated_price: 80000 },
        { name: 'Tôm', quantity: '300g', estimated_price: 150000 }
      ],
      'Rau củ': [
        { name: 'Rau muống', quantity: '500g', estimated_price: 15000 },
        { name: 'Cà chua', quantity: '500g', estimated_price: 20000 },
        { name: 'Hành lá', quantity: '200g', estimated_price: 10000 }
      ],
      'Tinh bột': [
        { name: 'Gạo', quantity: '5kg', estimated_price: 80000 },
        { name: 'Bánh phở', quantity: '500g', estimated_price: 25000 },
        { name: 'Bún', quantity: '500g', estimated_price: 20000 }
      ],
      'Gia vị & khác': [
        { name: 'Nước mắm', quantity: '1 chai', estimated_price: 30000 },
        { name: 'Dầu ăn', quantity: '1 chai', estimated_price: 40000 },
        { name: 'Sữa chua', quantity: '1 lốc', estimated_price: 25000 }
      ]
    }

    return Object.entries(categories).map(([category, items]) => ({
      category,
      items
    }))
  }

  private static generatePersonalizedTips(
    profile: UserNutritionProfile, 
    bmr: number, 
    tdee: number, 
    targetCalories: number
  ): string[] {
    const tips = [
      `💧 Uống đủ ${Math.round(profile.weight * 35)}ml nước mỗi ngày (khoảng ${Math.round(profile.weight * 35 / 250)} cốc)`,
      `🍽️ BMR của bạn là ${Math.round(bmr)} calo - đây là lượng calo cơ thể cần để duy trì các chức năng sống`,
      `🏃‍♀️ TDEE của bạn là ${tdee} calo - tổng năng lượng tiêu thụ mỗi ngày`,
      `🎯 Mục tiêu ${targetCalories} calo/ngày sẽ giúp bạn ${profile.goal} một cách an toàn`,
    ]

    if (profile.goal === 'giảm cân') {
      tips.push('⚖️ Giảm 500 calo/ngày có thể giúp giảm 0.5kg/tuần - tốc độ lý tưởng')
      tips.push('🥗 Ưu tiên protein và rau xanh để duy trì no lâu')
    }

    if (profile.goal === 'tăng cân') {
      tips.push('💪 Ăn nhiều bữa nhỏ trong ngày thay vì 3 bữa lớn')
      tips.push('🥜 Bổ sung các loại hạt và bơ để tăng calo lành mạnh')
    }

    if (profile.activityLevel === 'ít vận động') {
      tips.push('🚶‍♀️ Cố gắng đi bộ ít nhất 30 phút mỗi ngày để cải thiện sức khỏe')
    }

    // Thêm tips đặc biệt theo timeframe
    if (profile.timeframe === '1 tháng') {
      tips.push('⚠️ Mục tiêu 1 tháng đòi hỏi kỷ luật cao và theo dõi chặt chẽ')
      tips.push('💪 Tăng cường protein để bảo vệ khối lượng cơ bắp')
      tips.push('🏃‍♀️ Kết hợp thêm cardio 30 phút/ngày để tăng hiệu quả')
      tips.push('😴 Ngủ đủ 7-8 tiếng để cơ thể phục hồi tối ưu')
      tips.push('📊 Theo dõi cân nặng hàng ngày cùng giờ để đánh giá tiến độ')
      
      if (profile.goal === 'giảm cân') {
        tips.push('🥗 Ưu tiên rau xanh và protein nạc, tránh hoàn toàn đồ ngọt')
        tips.push('⏰ Ngừng ăn sau 7h tối để tối ưu hóa quá trình giảm cân')
      } else if (profile.goal === 'tăng cân') {
        tips.push('🥛 Thêm protein shake sau mỗi bữa ăn chính')
        tips.push('🍚 Tăng cường carbs phức hợp để cung cấp năng lượng')
      }
    } else if (profile.timeframe === '6 tháng') {
      tips.push('🌱 Thay đổi nhẹ nhàng giúp duy trì lâu dài')
      tips.push('📈 Tiến độ ổn định, đừng vội vàng')
      tips.push('🎯 Tập trung vào việc xây dựng thói quen lành mạnh')
    }

    return tips.slice(0, 8) // Tăng lên 8 tips để có đủ thông tin
  }

  private static getDateString(dayOffset: number): string {
    const date = new Date()
    date.setDate(date.getDate() + dayOffset)
    return date.toLocaleDateString('vi-VN')
  }

  // Generate AI prompt for meal planning
  static generateAIPrompt(profile: UserNutritionProfile): string {
    const bmr = NutritionCalculator.calculateBMR(profile)
    const tdee = NutritionCalculator.calculateTDEE(bmr, profile.activityLevel)
    const targetCalories = NutritionCalculator.calculateTargetCalories(tdee, profile.goal, profile.timeframe)
    const macros = NutritionCalculator.calculateMacros(targetCalories, profile.goal, profile.timeframe)

    const timeframeIntensity = {
      '1 tháng': 'tích cực và nghiêm ngặt',
      '3 tháng': 'cân bằng và bền vững',
      '6 tháng': 'nhẹ nhàng và dễ duy trì'
    }

    const calorieContext = profile.timeframe === '1 tháng' 
      ? `(${Math.abs(targetCalories - tdee)} calo ${targetCalories > tdee ? 'surplus' : 'deficit'}/ngày - rất tích cực)`
      : `(${Math.abs(targetCalories - tdee)} calo ${targetCalories > tdee ? 'surplus' : 'deficit'}/ngày)`

    return `
# Thông tin người dùng:
- Tên: ${profile.name}
- Tuổi: ${profile.age}, Giới tính: ${profile.gender}
- Cân nặng: ${profile.weight}kg, Chiều cao: ${profile.height}cm
- Mức vận động: ${profile.activityLevel}
- Mục tiêu: ${profile.goal} trong ${profile.timeframe}
- Dị ứng: ${profile.allergies.join(', ')}

# Chỉ số dinh dưỡng:
- BMR: ${bmr} calo/ngày
- TDEE: ${tdee} calo/ngày  
- Mục tiêu: ${targetCalories} calo/ngày ${calorieContext}
- Protein: ${macros.protein}g/ngày (${Math.round(macros.protein * 4 / targetCalories * 100)}%)
- Carbs: ${macros.carbs}g/ngày (${Math.round(macros.carbs * 4 / targetCalories * 100)}%)
- Fat: ${macros.fat}g/ngày (${Math.round(macros.fat * 9 / targetCalories * 100)}%)

# Yêu cầu thực đơn:
Tạo thực đơn 7 ngày ${timeframeIntensity[profile.timeframe]} với:
- Phong cách ẩm thực Việt Nam
- Phân bổ calo: Sáng 25%, Trưa 35%, Tối 30%, Snack 10%
- ${profile.timeframe === '1 tháng' ? 'Ưu tiên protein cao, kiểm soát calo chặt chẽ' : ''}
- ${profile.timeframe === '6 tháng' ? 'Đa dạng món ăn, dễ thực hiện' : ''}
- Tránh: ${profile.allergies.join(', ')}
- Kèm theo: danh sách mua sắm và lời khuyên cá nhân

Lưu ý: ${profile.timeframe === '1 tháng' ? 'Mục tiêu ngắn hạn cần kỷ luật cao và theo dõi chặt chẽ.' : 'Tập trung vào tính bền vững và dễ duy trì.'}
`.trim()
  }
}
