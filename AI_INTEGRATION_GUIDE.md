# AI Integration Guide - Nutrition Coaching System

## 🎯 Mục đích
Hướng dẫn tích hợp AI API để tự động sinh meal plan dựa trên thông tin người dùng.

## 📊 Logic Tính Toán Đã Được Implement

### 1. Tính Calo Mục Tiêu (Target Calories)
```typescript
// Base formula: TDEE + adjustment based on goal and timeframe
const baseAdjustment = {
  'giảm cân': -500,  // -0.5kg/tuần
  'tăng cân': +500,  // +0.5kg/tuần  
  'tăng cơ': +300,   // Tăng cơ nhẹ nhàng
  'duy trì': 0       // Không thay đổi
}

// Timeframe multipliers
const timeMultiplier = {
  '1 tháng': 1.5,    // Tích cực +50%
  '3 tháng': 1.0,    // Chuẩn
  '6 tháng': 0.7     // Nhẹ nhàng -30%
}

// Final calculation with safety limits (1200-4000 calo)
targetCalories = TDEE + (baseAdjustment × timeMultiplier)
```

### 2. Phân Bổ Macro (Macro Distribution)
```typescript
// Base macro ratios by goal
const baseMacros = {
  'giảm cân': { protein: 35%, carbs: 35%, fat: 30% },
  'tăng cân': { protein: 25%, carbs: 45%, fat: 30% },
  'tăng cơ': { protein: 30%, carbs: 40%, fat: 30% },
  'duy trì': { protein: 25%, carbs: 45%, fat: 30% }
}

// Adjustment for 1-month timeframe
if (timeframe === '1 tháng') {
  protein += 5%  // Tăng protein để bảo vệ cơ bắp
  carbs -= 5%    // Giảm carbs tương ứng
}
```

### 3. Lựa Chọn Món Ăn Theo Timeframe
```typescript
// 1 tháng - Strict selection
if (timeframe === '1 tháng') {
  if (goal === 'giảm cân') {
    // Prioritize: low-calorie, high-protein meals
    meals = meals.filter(meal => 
      meal.calories <= targetCalories + 50 && 
      meal.protein >= 15
    ).sort(by protein density)
    
  } else if (goal === 'tăng cân') {
    // Prioritize: high-calorie, balanced meals
    meals = meals.filter(meal => 
      meal.calories >= targetCalories - 100
    ).sort(by calories desc)
  }
}

// 6 tháng - Diverse selection
if (timeframe === '6 tháng') {
  meals = meals.sort(random) // Tăng đa dạng
}
```

## 🤖 AI Prompt Template

Khi user hoàn thành form, system sẽ generate prompt này để gửi cho AI:

```
# Thông tin người dùng:
- Tên: [name]
- Tuổi: [age], Giới tính: [gender]
- Cân nặng: [weight]kg, Chiều cao: [height]cm
- Mức vận động: [activityLevel]
- Mục tiêu: [goal] trong [timeframe]
- Dị ứng: [allergies]

# Chỉ số dinh dưỡng:
- BMR: [bmr] calo/ngày
- TDEE: [tdee] calo/ngày  
- Mục tiêu: [targetCalories] calo/ngày ([deficit/surplus] calo)
- Protein: [protein]g/ngày ([percentage]%)
- Carbs: [carbs]g/ngày ([percentage]%)
- Fat: [fat]g/ngày ([percentage]%)

# Yêu cầu thực đơn:
Tạo thực đơn 7 ngày [intensity] với:
- Phong cách ẩm thực Việt Nam
- Phân bổ calo: Sáng 25%, Trưa 35%, Tối 30%, Snack 10%
- [Specific requirements based on timeframe]
- Tránh: [allergies]
- Kèm theo: danh sách mua sắm và lời khuyên cá nhân
```

## 🔧 Cách Tích Hợp API

### 1. Cập nhật `handleNutritionFormComplete` function:

```typescript
const handleNutritionFormComplete = async (profile: UserNutritionProfile) => {
  setIsTyping(true)
  
  try {
    // Generate AI prompt
    const aiPrompt = MealPlanGenerator.generateAIPrompt(profile)
    
    // Call AI API
    const response = await fetch('/api/generate-meal-plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: aiPrompt, profile })
    })
    
    const { mealPlan } = await response.json()
    
    // Display result
    const mealPlanMessage: Message = {
      id: Date.now().toString(),
      content: `Thực đơn 7 ngày đã được tạo bởi AI cho ${profile.name}! 🎉`,
      isUser: false,
      timestamp: new Date(),
      type: 'meal-plan',
      data: { mealPlan, userName: profile.name, userProfile: profile }
    }
    
    // Update conversation...
    
  } catch (error) {
    // Handle error...
  } finally {
    setIsTyping(false)
  }
}
```

### 2. Tạo API Route `/api/generate-meal-plan`:

```typescript
// pages/api/generate-meal-plan.ts hoặc app/api/generate-meal-plan/route.ts
export async function POST(request: Request) {
  const { prompt, profile } = await request.json()
  
  // Call OpenAI/Claude/Gemini API
  const aiResponse = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      {
        role: "system",
        content: "Bạn là chuyên gia dinh dưỡng Việt Nam, tạo thực đơn chi tiết và khoa học."
      },
      {
        role: "user", 
        content: prompt
      }
    ],
    temperature: 0.7
  })
  
  // Parse AI response và convert thành WeeklyMealPlan format
  const mealPlan = parseAIResponseToMealPlan(aiResponse.choices[0].message.content)
  
  return Response.json({ mealPlan })
}
```

## 🎛️ Tùy Chỉnh Theo Timeframe

### 1 Tháng (Tích cực):
- **Calo**: Deficit/Surplus tăng 50%
- **Protein**: Tăng 5% để bảo vệ cơ bắp
- **Tips**: Theo dõi hàng ngày, cardio 30p/ngày
- **Món ăn**: Ưu tiên protein cao, kiểm soát calo chặt

### 3 Tháng (Cân bằng):
- **Calo**: Theo công thức chuẩn
- **Macro**: Phân bổ cân bằng
- **Tips**: Theo dõi hàng tuần
- **Món ăn**: Cân bằng dinh dưỡng và hương vị

### 6 Tháng (Nhẹ nhàng):
- **Calo**: Deficit/Surplus giảm 30%
- **Macro**: Linh hoạt hơn
- **Tips**: Tập trung xây dựng thói quen
- **Món ăn**: Đa dạng, dễ thực hiện

## 📝 Lưu Ý Khi Implement

1. **Validation**: Luôn validate input từ AI response
2. **Fallback**: Có plan dự phòng nếu AI API fail
3. **Caching**: Cache meal plans để giảm API calls
4. **Monitoring**: Log tất cả AI requests để debug
5. **Cost Control**: Set limits cho API usage

## 🧪 Testing

1. Test với tất cả combination của goal × timeframe
2. Test edge cases: allergies, extreme weights
3. Test API timeout và error handling
4. Validate nutritional accuracy của AI response

## 🚀 Deploy Checklist

- [ ] AI API keys configured
- [ ] Rate limiting implemented  
- [ ] Error handling & fallbacks
- [ ] Monitoring & logging
- [ ] Cost tracking setup
- [ ] User feedback collection

---

**Chú ý**: Current system đã implement đầy đủ logic tính toán. Khi tích hợp AI, chỉ cần thay thế phần generate static meal plan bằng AI-generated meal plan!
