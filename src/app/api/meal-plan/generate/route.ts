import { NextRequest, NextResponse } from 'next/server';
import { UserNutritionProfile, WeeklyMealPlan } from '@/types/nutrition';
import { NutritionCalculator } from '@/utils/nutritionCalculator';
import { MealPlanGenerator } from '@/utils/mealPlanGenerator';

// POST /api/meal-plan/generate
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userProfile }: { userProfile: UserNutritionProfile } = body;

    // Validate input
    if (!userProfile || !userProfile.name || !userProfile.age || !userProfile.weight || !userProfile.height) {
      return NextResponse.json({
        success: false,
        error: 'Thiếu thông tin cần thiết để tạo thực đơn'
      }, { status: 400 });
    }

    console.log(`🍽️ Generating meal plan for: ${userProfile.name}`);

    // Step 1: Calculate nutrition requirements
    const calculator = new NutritionCalculator();
    const bmr = calculator.calculateBMR(userProfile);
    const tdee = calculator.calculateTDEE(bmr, userProfile.activityLevel);
    const targetCalories = calculator.calculateTargetCalories(tdee, userProfile.goal, userProfile.timeframe);
    const macroDistribution = calculator.getMacroDistribution(userProfile.goal, userProfile.timeframe);

    // Step 2: Generate meal plan
    const mealPlanGenerator = new MealPlanGenerator();
    const mealPlan: WeeklyMealPlan = mealPlanGenerator.generateWeeklyPlan(userProfile, {
      targetCalories,
      macroDistribution,
      bmr,
      tdee
    });

    // Step 3: Generate AI prompt for potential future AI integration
    const aiPrompt = mealPlanGenerator.generateAIPrompt(userProfile, {
      targetCalories,
      macroDistribution
    });

    // Step 4: Prepare comprehensive response
    const response = {
      success: true,
      data: {
        mealPlan,
        nutritionAnalysis: {
          bmr: Math.round(bmr),
          tdee: Math.round(tdee),
          targetCalories: Math.round(targetCalories),
          macroDistribution,
          personalizedTips: calculator.generatePersonalizedTips(userProfile)
        },
        aiPrompt, // For future AI integration
        generatedAt: new Date().toISOString(),
        userProfile: {
          name: userProfile.name,
          goal: userProfile.goal,
          timeframe: userProfile.timeframe,
          activityLevel: userProfile.activityLevel
        }
      }
    };

    console.log(`✅ Meal plan generated successfully for ${userProfile.name}`);
    console.log(`Target: ${targetCalories} calo/ngày, Goal: ${userProfile.goal}`);

    return NextResponse.json(response);

  } catch (error) {
    console.error('❌ Error generating meal plan:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    return NextResponse.json({
      success: false,
      error: 'Lỗi trong quá trình tạo thực đơn',
      details: process.env.NODE_ENV === 'development' ? errorMessage : undefined
    }, { status: 500 });
  }
}

// GET /api/meal-plan/generate - For testing
export async function GET() {
  return NextResponse.json({
    message: 'Meal Plan Generator API is running',
    version: '1.0.0',
    endpoints: {
      generate: 'POST /api/meal-plan/generate',
      description: 'Generate 7-day personalized meal plan based on user profile'
    }
  });
}
