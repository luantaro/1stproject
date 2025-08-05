import { UserNutritionProfile } from '@/types/nutrition';

export class NutritionCalculator {
  // Tính BMR (Basal Metabolic Rate)  
  calculateBMR(profile: UserNutritionProfile): number {
    const { age, gender, weight, height } = profile;

    if (gender === 'nam') {
      return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
      return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }
  }

  // Tính TDEE (Total Daily Energy Expenditure)
  calculateTDEE(bmr: number, activityLevel: string): number {
    const normalizedLevel = activityLevel.toLowerCase().trim();
    
    let multiplier = 1.2; // default
    
    if (normalizedLevel.includes('ít') || normalizedLevel.includes('thấp')) {
      multiplier = 1.2;
    } else if (normalizedLevel.includes('nhẹ')) {
      multiplier = 1.375;
    } else if (normalizedLevel.includes('vừa')) {
      multiplier = 1.55;
    } else if (normalizedLevel.includes('nặng') || normalizedLevel.includes('cao')) {
      multiplier = 1.725;
    } else if (normalizedLevel.includes('rất') || normalizedLevel.includes('cực')) {
      multiplier = 1.9;
    }
    
    return Math.round(bmr * multiplier);
  }

  // Tính calo mục tiêu
  calculateTargetCalories(tdee: number, goal: string, timeframe?: string): number {
    let baseAdjustment = 0;

    // Normalize goal string
    const normalizedGoal = goal.toLowerCase().trim();

    // Điều chỉnh cơ bản theo mục tiêu
    if (normalizedGoal.includes('giảm')) {
      baseAdjustment = -500; // Mặc định giảm 0.5kg/tuần
    } else if (normalizedGoal.includes('tăng cân')) {
      baseAdjustment = 500; // Mặc định tăng 0.5kg/tuần
    } else if (normalizedGoal.includes('tăng cơ')) {
      baseAdjustment = 300; // Tăng cơ nhẹ nhàng
    } else {
      baseAdjustment = 0; // Duy trì cân nặng
    }

    // Điều chỉnh theo thời gian đạt mục tiêu
    if (timeframe) {
      const timeMultiplier: Record<string, number> = {
        '1 tháng': 1.5,  // Tích cực hơn - tăng deficit/surplus 50%
        '3 tháng': 1.0,  // Chuẩn - giữ nguyên
        '6 tháng': 0.7   // Từ từ - giảm deficit/surplus 30%
      };
      
      baseAdjustment = Math.round(baseAdjustment * (timeMultiplier[timeframe] || 1.0));
    }

    return Math.max(1200, tdee + baseAdjustment); // Không bao giờ dưới 1200 calo
  }

  // Tính phân bổ macro nutrients
  getMacroDistribution(goal: string, timeframe?: string) {
    const normalizedGoal = goal.toLowerCase().trim();
    
    const distributions: Record<string, { protein: number; carbs: number; fat: number }> = {
      'giảm': { protein: 35, carbs: 35, fat: 30 },
      'tăng cân': { protein: 25, carbs: 50, fat: 25 },
      'tăng cơ': { protein: 40, carbs: 35, fat: 25 },
      'duy trì': { protein: 30, carbs: 40, fat: 30 }
    };

    // Find matching goal
    let matchedDistribution = distributions['duy trì']; // default
    
    for (const [key, value] of Object.entries(distributions)) {
      if (normalizedGoal.includes(key)) {
        matchedDistribution = value;
        break;
      }
    }

    return matchedDistribution;
  }

  // Tạo lời khuyên cá nhân hóa
  generatePersonalizedTips(profile: UserNutritionProfile): string[] {
    const tips: string[] = [];
    
    const normalizedGoal = profile.goal.toLowerCase().trim();
    
    // Tips theo mục tiêu
    if (normalizedGoal.includes('giảm')) {
      tips.push('🥗 Tăng lượng rau xanh trong mỗi bữa ăn');
      tips.push('🚰 Uống đủ 2-2.5 lít nước mỗi ngày để hỗ trợ trao đổi chất');
      tips.push('🏃‍♀️ Kết hợp cardio 3-4 lần/tuần để tăng hiệu quả giảm cân');
    } else if (normalizedGoal.includes('tăng cân')) {
      tips.push('🥜 Bổ sung healthy fats từ hạt, bơ, dầu olive');
      tips.push('🍽️ Ăn 5-6 bữa nhỏ thay vì 3 bữa lớn');
      tips.push('💪 Tập tạ để tăng cơ bắp kèm theo tăng cân');
    } else if (normalizedGoal.includes('tăng cơ')) {
      tips.push('🥩 Đảm bảo protein trong mỗi bữa ăn (20-30g)');
      tips.push('⏰ Ăn protein trong vòng 2h sau tập');
      tips.push('😴 Ngủ đủ 7-8 tiếng để cơ phục hồi tối ưu');
    } else {
      tips.push('🥗 Duy trì chế độ ăn cân bằng với đủ các nhóm chất');
      tips.push('🏃‍♀️ Vận động đều đặn 30 phút/ngày');
    }

    // Tips theo tuổi
    if (profile.age > 40) {
      tips.push('🦴 Bổ sung canxi và vitamin D để duy trì sức khỏe xương');
      tips.push('🥦 Tăng cường thực phẩm chống oxy hóa');
    }

    // Tips theo giới tính
    if (profile.gender === 'nữ') {
      tips.push('🩸 Bổ sung thực phẩm giàu sắt như thịt đỏ, rau bina');
      tips.push('🥛 Đảm bảo đủ canxi từ sữa, pho mát, rau xanh');
    }

    return tips.slice(0, 5); // Trả về tối đa 5 tips
  }
}
