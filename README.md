# AI Nutrition Coach 🥗

Ứng dụng web AI coaching về dinh dưỡng với giao diện chat thông minh, thiết kế pastel và hiệu ứng glassmorphism.

## ✨ Tính năng chính

### 🔐 Hệ thống xác thực
- **Đăng nhập/Đăng ký**: Giao diện toggle linh hoạt
- **Quên mật khẩu**: Chức năng đặt lại mật khẩu
- **Thiết kế glassmorphism**: Hiệu ứng kính lỏng với animations

### 💬 Giao diện Chat
- **Sidebar**: Quản lý cuộc trò chuyện giống ChatGPT
- **Chat Interface**: Giao diện chat trực quan và thân thiện
- **AI Response**: Tư vấn dinh dưỡng thông minh
- **Real-time**: Hiển thị trạng thái typing và lịch sử tin nhắn

## 🎨 Thiết kế

### Màu sắc Pastel
- **Pink**: #FFD3E1
- **Blue**: #C8E8FF  
- **Purple**: #E5D3FF
- **Green**: #D3FFE5
- **Yellow**: #FFFFCC
- **Peach**: #FFDFCC

### Hiệu ứng
- ✨ Glassmorphism (liquid glass effects)
- 🌊 Floating animations
- 🎭 Smooth transitions
- 💫 Gradient backgrounds

## 🛠️ Công nghệ

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI**: React Components
- **Icons**: Lucide React
- **Animations**: Framer Motion

## 📁 Cấu trúc dự án

```
src/
├── app/
│   ├── auth/
│   │   └── login/
│   │       └── page.tsx         # Trang đăng nhập/đăng ký
│   ├── chat/
│   │   └── page.tsx             # Trang chat chính
│   ├── globals.css              # CSS toàn cục
│   ├── layout.tsx               # Layout chính
│   └── page.tsx                 # Trang chủ (redirect)
├── components/                  # Components tái sử dụng
└── types/                       # TypeScript types
```

## 🚀 Cách chạy dự án

### Yêu cầu hệ thống
- Node.js 18+ 
- npm hoặc yarn

### Cài đặt dependencies

```bash
npm install
# hoặc
yarn install
```

### Chạy development server

```bash
npm run dev
# hoặc
yarn dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem ứng dụng.

### Build production

```bash
npm run build
npm start
```

## 📝 Hướng dẫn sử dụng

1. **Truy cập trang chủ**: Tự động chuyển hướng đến trang đăng nhập
2. **Đăng nhập/Đăng ký**: Sử dụng form với hiệu ứng glassmorphism
3. **Chat với AI**: Giao diện tương tự ChatGPT với sidebar và chat area
4. **Tạo cuộc trò chuyện mới**: Click nút "+" trong sidebar
5. **Nhận tư vấn dinh dưỡng**: Hỏi AI về chế độ ăn, thực đơn, sức khỏe

## 🎯 Tính năng sắp tới

- [ ] Tích hợp AI thật (OpenAI API)
- [ ] Lưu trữ dữ liệu người dùng
- [ ] Theo dõi tiến độ dinh dưỡng
- [ ] Gợi ý thực đơn cá nhân hóa
- [ ] Tính năng đặt lịch nhắc nhở
- [ ] Export báo cáo dinh dưỡng

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Vui lòng:

1. Fork dự án
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Mở Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Liên hệ

- **Email**: support@ainutritioncoach.com
- **Website**: [ainutritioncoach.com](https://ainutritioncoach.com)

---

*Được phát triển với ❤️ bằng Next.js và Tailwind CSS*
