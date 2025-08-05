import { UserNutritionProfile, WeeklyMealPlan, DayMealPlan, Meal } from '@/types/nutrition';

// Vietnamese foods database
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
    },
    {
      name: 'Bánh cuốn thịt',
      calories: 320,
      protein: 16,
      carbs: 38,
      fat: 10,
      ingredients: ['Bánh cuốn', 'Thịt băm', 'Mộc nhĩ', 'Nước mắm pha']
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
      ingredients: ['Cơm tấm', 'Sườn nướng', 'Bì', 'Chả', 'Nước mắm pha']
    },
    {
      name: 'Bún chả Hà Nội',
      calories: 460,
      protein: 26,
      carbs: 50,
      fat: 16,
      ingredients: ['Bún', 'Thịt nướng', 'Chả cá', 'Rau thơm', 'Nước mắm chua ngọt']
    },
    {
      name: 'Cơm cá kho tộ',
      calories: 500,
      protein: 30,
      carbs: 55,
      fat: 14,
      ingredients: ['Cơm trắng', 'Cá kho', 'Canh khổ qua', 'Rau luộc']
    }
  ],
  dinner: [
    {
      name: 'Cơm niêu với cá nướng',
      calories: 450,
      protein: 28,
      carbs: 48,
      fat: 12,
      ingredients: ['Cơm niêu', 'Cá nướng', 'Canh chua', 'Rau luộc']
    },
    {
      name: 'Bún riêu cua',
      calories: 380,
      protein: 22,
      carbs: 45,
      fat: 10,
      ingredients: ['Bún', 'Riêu cua', 'Thịt băm', 'Rau muống', 'Cà chua']
    },
    {
      name: 'Cơm gạo lứt với thịt luộc',
      calories: 420,
      protein: 25,
      carbs: 50,
      fat: 10,
      ingredients: ['Cơm gạo lứt', 'Thịt luộc', 'Canh rau', 'Dưa chua']
    },
    {
      name: 'Chả cá thăng long',
      calories: 400,
      protein: 30,
      carbs: 35,
      fat: 14,
      ingredients: ['Cá chiên', 'Bún', 'Rau thơm', 'Đậu phộng rang', 'Mắm tôm']
    }
  ],
  snacks: [
    {
      name: 'Sinh tố bơ',
      calories: 180,
      protein: 6,
      carbs: 25,
      fat: 8,
      ingredients: ['Bơ', 'Sữa tươi', 'Đá', 'Đường ít']
    },
    {
      name: 'Bánh flan',
      calories: 150,
      protein: 4,
      carbs: 28,
      fat: 3,
      ingredients: ['Trứng', 'Sữa', 'Đường', 'Vani']
    },
    {
      name: 'Chè đậu xanh',
      calories: 120,
      protein: 5,
      carbs: 22,
      fat: 2,
      ingredients: ['Đậu xanh', 'Nước cốt dừa', 'Đường', 'Muối']
    },
    {
      name: 'Sữa chua trái cây',
      calories: 140,
      protein: 8,
      carbs: 20,
      fat: 3,
      ingredients: ['Sữa chua', 'Trái cây tươi', 'Mật ong']
    }
  ]
};

export class MealPlanGenerator {
  generateWeeklyPlan(
    profile: UserNutritionProfile, 
    nutritionData: {
      targetCalories: number;
      macroDistribution: any;
      bmr: number;
      tdee: number;
    }
  ): WeeklyMealPlan {
    const { targetCalories, macroDistribution } = nutritionData;

    const week: DayMealPlan[] = Array.from({ length: 7 }, (_, dayIndex) => 
      this.generateDayPlan(dayIndex + 1, targetCalories, macroDistribution, profile)
    );

    // Convert array to indexed object structure
    const weeklyPlan: WeeklyMealPlan = {
      ...week.reduce((acc, dayPlan, index) => {
        acc[index] = dayPlan;
        return acc;
      }, {} as { [key: number]: DayMealPlan }),
      tips: this.generatePersonalizedTips(profile, nutritionData.bmr, nutritionData.tdee, targetCalories)
    };

    return weeklyPlan;
  }

  private generateDayPlan(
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
    };

    const breakfast = this.selectMeal('breakfast', calorieDistribution.breakfast, profile);
    const lunch = this.selectMeal('lunch', calorieDistribution.lunch, profile);
    const dinner = this.selectMeal('dinner', calorieDistribution.dinner, profile);
    const snacks = this.selectSnacks(calorieDistribution.snacks, profile);

    const totalCalories = breakfast.calories + lunch.calories + dinner.calories + 
                         snacks.reduce((sum, snack) => sum + snack.calories, 0);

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
    };
  }

  private selectMeal(mealType: keyof typeof vietnameseMeals, targetCalories: number, profile: UserNutritionProfile): Meal {
    const mealOptions = vietnameseMeals[mealType];
    let filteredMeals = mealOptions.filter(meal => {
      // Check allergies
      if (profile.allergies && profile.allergies.length > 0) {
        return !profile.allergies.some(allergy => 
          meal.ingredients.some(ingredient => 
            ingredient.toLowerCase().includes(allergy.toLowerCase()) ||
            allergy.toLowerCase().includes(ingredient.toLowerCase())
          )
        );
      }
      return true;
    });

    // Filter based on timeframe and goal
    if (profile.timeframe === '1 tháng') {
      if (profile.goal === 'giảm cân') {
        filteredMeals = filteredMeals.filter(meal => 
          meal.calories <= targetCalories + 50 && meal.protein >= 15
        ).sort((a, b) => (b.protein / b.calories) - (a.protein / a.calories));
      } else if (profile.goal === 'tăng cân') {
        filteredMeals = filteredMeals.filter(meal => 
          meal.calories >= targetCalories - 100
        ).sort((a, b) => b.calories - a.calories);
      }
    } else if (profile.timeframe === '6 tháng') {
      filteredMeals = filteredMeals.sort(() => Math.random() - 0.5);
    }

    if (filteredMeals.length === 0) filteredMeals = mealOptions;

    return filteredMeals.reduce((closest, meal) => 
      Math.abs(meal.calories - targetCalories) < Math.abs(closest.calories - targetCalories) 
        ? meal 
        : closest
    );
  }

  private selectSnacks(targetCalories: number, profile: UserNutritionProfile): Meal[] {
    const snackOptions = vietnameseMeals.snacks;
    const selectedSnacks: Meal[] = [];
    let remainingCalories = targetCalories;

    while (remainingCalories > 50 && selectedSnacks.length < 3) {
      const suitableSnacks = snackOptions.filter(snack => 
        snack.calories <= remainingCalories && 
        !selectedSnacks.includes(snack)
      );
      
      if (suitableSnacks.length === 0) break;
      
      const selectedSnack = suitableSnacks[Math.floor(Math.random() * suitableSnacks.length)];
      selectedSnacks.push(selectedSnack);
      remainingCalories -= selectedSnack.calories;
    }

    return selectedSnacks;
  }

  private getDateString(dayOffset: number): string {
    const date = new Date();
    date.setDate(date.getDate() + dayOffset);
    return date.toLocaleDateString('vi-VN');
  }

  private calculateHealthScore(profile: UserNutritionProfile): number {
    let score = 85; // Base score
    
    if (profile.goal === 'duy trì') score += 5;
    if (profile.activityLevel === 'vừa' || profile.activityLevel === 'nặng') score += 5;
    if (!profile.allergies || profile.allergies.length === 0) score += 5;
    
    return Math.min(100, score);
  }

  private generateShoppingList(week: DayMealPlan[]): {
    categories: {
      [categoryName: string]: {
        item: string;
        quantity: string;
        estimatedPrice: number;
      }[]
    };
    totalEstimatedCost: number;
  } {
    const ingredientMap = new Map<string, number>();
    
    // Collect all ingredients with frequency
    week.forEach(day => {
      [day.breakfast, day.lunch, day.dinner, ...day.snacks].forEach(meal => {
        meal.ingredients?.forEach(ingredient => {
          const count = ingredientMap.get(ingredient) || 0;
          ingredientMap.set(ingredient, count + 1);
        });
      });
    });

    // Categorize ingredients
    const categoryKeywords = {
      'Thịt cá trứng': ['thịt', 'gà', 'cá', 'tôm', 'trứng', 'sườn', 'bò'],
      'Rau củ quả': ['rau', 'cà chua', 'hành', 'ngò', 'giá đỗ', 'bí', 'khổ qua'],
      'Tinh bột': ['cơm', 'bánh', 'bún', 'phở', 'gạo', 'xôi'],
      'Gia vị': ['nước mắm', 'đường', 'muối', 'dầu', 'giấm'],
      'Sữa': ['sữa', 'sữa chua', 'pho mát'],
      'Khác': []
    };

    const categories: {
      [categoryName: string]: {
        item: string;
        quantity: string;
        estimatedPrice: number;
      }[]
    } = {};

    let totalCost = 0;

    Object.entries(categoryKeywords).forEach(([categoryName, keywords]) => {
      const items: { item: string; quantity: string; estimatedPrice: number }[] = [];
      
      ingredientMap.forEach((count, ingredient) => {
        const shouldInclude = keywords.some(keyword => 
          ingredient.toLowerCase().includes(keyword.toLowerCase())
        ) || (categoryName === 'Khác' && !Object.values(categoryKeywords).flat().some(keyword =>
          ingredient.toLowerCase().includes(keyword.toLowerCase())
        ));

        if (shouldInclude) {
          const estimatedPrice = this.estimatePrice(ingredient, count);
          items.push({
            item: ingredient,
            quantity: count >= 3 ? '1kg' : count >= 2 ? '500g' : '250g',
            estimatedPrice: estimatedPrice
          });
          totalCost += estimatedPrice;
        }
      });

      if (items.length > 0) {
        categories[categoryName] = items.sort((a, b) => a.item.localeCompare(b.item));
      }
    });

    return {
      categories,
      totalEstimatedCost: totalCost
    };
  }

  private estimatePrice(ingredient: string, frequency: number): number {
    // Simple price estimation based on ingredient type and frequency
    const basePrices: Record<string, number> = {
      'thịt': 150000, 'gà': 120000, 'cá': 100000, 'tôm': 200000,
      'rau': 20000, 'cà chua': 30000, 'hành': 25000,
      'cơm': 15000, 'bánh': 10000, 'bún': 12000,
      'nước mắm': 25000, 'đường': 15000, 'sữa': 35000
    };

    const matchedPrice = Object.entries(basePrices).find(([key]) => 
      ingredient.toLowerCase().includes(key.toLowerCase())
    );

    const basePrice = matchedPrice ? matchedPrice[1] : 30000;
    return Math.round(basePrice * (frequency >= 3 ? 1 : frequency >= 2 ? 0.7 : 0.4));
  }

  private generatePersonalizedTips(profile: UserNutritionProfile, bmr: number, tdee: number, targetCalories: number): string[] {
    const tips: string[] = [];
    
    tips.push(`🎯 Mục tiêu ${targetCalories} calo/ngày phù hợp với ${profile.goal} của bạn`);
    tips.push(`💪 BMR của bạn là ${Math.round(bmr)} calo - năng lượng cơ thể cần để duy trì`);
    tips.push(`🏃‍♀️ TDEE ${Math.round(tdee)} calo với mức độ vận động "${profile.activityLevel}"`);

    switch (profile.goal) {
      case 'giảm cân':
        tips.push('🥗 Tăng lượng rau xanh, giảm tinh bột tinh chế');
        tips.push('🚰 Uống đủ 2-2.5 lít nước mỗi ngày');
        break;
      case 'tăng cân':
        tips.push('🥜 Bổ sung healthy fats từ hạt, bơ');
        tips.push('🍽️ Ăn 5-6 bữa nhỏ thay vì 3 bữa lớn');
        break;
      case 'tăng cơ':
        tips.push('🥩 Đảm bảo protein trong mỗi bữa ăn');
        tips.push('💪 Tập tạ kết hợp với dinh dưỡng phù hợp');
        break;
    }

    return tips;
  }

  generateAIPrompt(profile: UserNutritionProfile, nutritionData: any): string {
    return `Tạo thực đơn 7 ngày cho:
- Tên: ${profile.name}
- Tuổi: ${profile.age}, Giới tính: ${profile.gender}
- Cân nặng: ${profile.weight}kg, Chiều cao: ${profile.height}cm
- Mục tiêu: ${profile.goal}
- Thời gian: ${profile.timeframe}
- Hoạt động: ${profile.activityLevel}
- Dị ứng: ${profile.allergies?.join(', ') || 'Không có'}
- Calo mục tiêu: ${nutritionData.targetCalories}/ngày
- Phong cách: Món Việt Nam truyền thống, cân bằng dinh dưỡng`;
  }
}
