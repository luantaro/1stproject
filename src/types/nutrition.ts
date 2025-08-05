// Types for nutrition planning
export interface UserNutritionProfile {
  name: string;
  age: number;
  gender: 'nam' | 'nữ';
  weight: number; // kg
  height: number; // cm
  activityLevel: 'ít vận động' | 'nhẹ' | 'vừa' | 'nặng' | 'rất nặng';
  goal: 'giảm cân' | 'tăng cân' | 'duy trì' | 'tăng cơ';
  targetWeight?: number;
  timeframe: '1 tháng' | '3 tháng' | '6 tháng';
  foodPreferences: string[];
  allergies: string[];
  medicalConditions: string[];
}

export interface FormStep {
  id: string;
  question: string;
  type: 'input' | 'select' | 'multi-select' | 'range';
  field: keyof UserNutritionProfile;
  options?: { value: string; label: string }[];
  placeholder?: string;
  unit?: string;
  min?: number;
  max?: number;
}

export interface Meal {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: string[];
  instructions?: string[];
}

export interface DayMealPlan {
  day: number;
  date: string;
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  snacks: Meal[];
  totalCalories: number;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
  };
}

export type WeeklyMealPlan = {
  [dayIndex: number]: DayMealPlan;
  tips: string[];
}
