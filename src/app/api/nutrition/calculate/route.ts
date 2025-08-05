import { NextRequest, NextResponse } from 'next/server';
import { NutritionCalculator } from '@/utils/nutritionCalculator';
import { UserNutritionProfile } from '@/types/nutrition';

// POST /api/nutrition/calculate
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('🔍 Received request body:', JSON.stringify(body, null, 2));
    
    const { userProfile }: { userProfile: UserNutritionProfile } = body;
    console.log('👤 User profile:', JSON.stringify(userProfile, null, 2));

    // Validate input
    if (!userProfile) {
      console.log('❌ No userProfile provided');
      return NextResponse.json({
        success: false,
        error: 'Không có thông tin người dùng'
      }, { status: 400 });
    }

    if (!userProfile.age || !userProfile.weight || !userProfile.height) {
      console.log('❌ Missing required fields:', {
        age: userProfile.age,
        weight: userProfile.weight,
        height: userProfile.height
      });
      return NextResponse.json({
        success: false,
        error: 'Thiếu thông tin cần thiết: tuổi, cân nặng, chiều cao'
      }, { status: 400 });
    }

    if (!userProfile.goal) {
      console.log('❌ Missing goal field');
      return NextResponse.json({
        success: false,
        error: 'Thiếu thông tin mục tiêu'
      }, { status: 400 });
    }

    if (!userProfile.timeframe) {
      console.log('❌ Missing timeframe field');
      return NextResponse.json({
        success: false,
        error: 'Thiếu thông tin thời gian thực hiện'
      }, { status: 400 });
    }

    // Initialize calculator
    const calculator = new NutritionCalculator();

    // Perform calculations on server
    const bmr = calculator.calculateBMR(userProfile);
    const tdee = calculator.calculateTDEE(bmr, userProfile.activityLevel);
    const targetCalories = calculator.calculateTargetCalories(tdee, userProfile.goal, userProfile.timeframe);
    const macroDistribution = calculator.getMacroDistribution(userProfile.goal, userProfile.timeframe);
    const personalizedTips = calculator.generatePersonalizedTips(userProfile);

    // Prepare response
    const response = {
      success: true,
      data: {
        bmr: Math.round(bmr),
        tdee: Math.round(tdee),
        targetCalories: Math.round(targetCalories),
        macroDistribution,
        personalizedTips,
        calculatedAt: new Date().toISOString(),
        profile: {
          age: userProfile.age,
          gender: userProfile.gender,
          weight: userProfile.weight,
          height: userProfile.height,
          activityLevel: userProfile.activityLevel,
          goal: userProfile.goal,
          timeframe: userProfile.timeframe
        }
      }
    };

    // Log for debugging
    console.log(`🧮 Nutrition calculated for user: ${userProfile.name}`);
    console.log(`BMR: ${bmr}, TDEE: ${tdee}, Target: ${targetCalories}`);

    return NextResponse.json(response);

  } catch (error) {
    console.error('❌ Error in nutrition calculation:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    return NextResponse.json({
      success: false,
      error: 'Lỗi trong quá trình tính toán dinh dưỡng',
      details: process.env.NODE_ENV === 'development' ? errorMessage : undefined
    }, { status: 500 });
  }
}

// GET /api/nutrition/calculate - For testing
export async function GET() {
  return NextResponse.json({
    message: 'Nutrition Calculator API is running',
    version: '1.0.0',
    endpoints: {
      calculate: 'POST /api/nutrition/calculate',
      description: 'Calculate BMR, TDEE, target calories and macro distribution'
    }
  });
}
