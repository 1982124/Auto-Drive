# AUTO-ÉCOLE IMMERSIVE — Full Stack Application

🚗 **Complete driving school platform** with interactive lessons, quizzes, road signs, vehicle checks, and exam preparation.

## 🎯 Features

✅ **Interactive Learning**
- 8 progressive lessons
- Road signs database
- Vehicle maintenance checks
- Exam tips & preparation

✅ **Comprehensive Quiz**
- 40 questions with explanations
- Multiple choice answers
- Difficulty levels
- Real-time feedback

✅ **Multi-Country Support**
- France, Belgium, Switzerland
- Canada, Morocco, Senegal
- Côte d'Ivoire, Cameroon

✅ **User Management**
- Authentication & authorization
- Progress tracking
- Performance analytics
- Personalized learning paths

✅ **Modern UI/UX**
- Dark theme
- Responsive design
- Smooth animations
- Accessibility focused

## 📁 Project Structure

```
Auto-Drive/
├── backend/              # Node.js Express API
│   ├── src/
│   │   ├── models/       # Mongoose schemas
│   │   ├── routes/       # API endpoints
│   │   ├── controllers/  # Business logic
│   │   ├── middleware/   # Auth, validation
│   │   ├── config/       # Database, env
│   │   └── server.js     # Entry point
│   ├── tests/
│   ├── .env.example
│   └── package.json
├── frontend/             # React + Vite application
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page layouts
│   │   ├── hooks/        # Custom hooks
│   │   ├── utils/        # Helper functions
│   │   ├── styles/       # CSS modules
│   │   ├── context/      # Context API
│   │   ├── services/     # API calls
│   │   └── App.jsx
│   ├── public/
│   └── package.json
├── docs/                 # Documentation
└── package.json          # Monorepo config
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB 5+
- npm 8+

### Installation

```bash
# Clone repository
git clone https://github.com/1982124/Auto-Drive.git
cd Auto-Drive

# Install dependencies
npm install

# Setup environment variables
cp backend/.env.example backend/.env

# Start development
npm run dev
```

### Development URLs
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **MongoDB**: mongodb://localhost:27017/auto-ecole

## 📚 API Documentation

### Authentication
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/me
```

### Users
```
GET    /api/users/:id
PUT    /api/users/:id
GET    /api/users/:id/progress
GET    /api/users/:id/statistics
```

### Lessons
```
GET    /api/lessons
GET    /api/lessons/:id
POST   /api/lessons/:id/complete
```

### Quiz
```
GET    /api/quiz/questions
GET    /api/quiz/questions/:id
POST   /api/quiz/submit
GET    /api/quiz/results
```

### Road Signs
```
GET    /api/signs
GET    /api/signs/:category
GET    /api/signs/:id
```

## 🎨 Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **Auth**: JWT + bcrypt
- **Validation**: Joi
- **Testing**: Jest + Supertest

### Frontend
- **Framework**: React 18
- **Bundler**: Vite
- **Styling**: CSS3 + CSS Modules
- **State**: Context API
- **HTTP**: Axios
- **Routing**: React Router v6
- **UI Components**: Custom components

## 🔐 Security

✅ JWT authentication
✅ Password hashing (bcrypt)
✅ Input validation & sanitization
✅ CORS protection
✅ Rate limiting
✅ Environment variables
✅ SQL injection prevention
✅ XSS protection

## 📊 Database Schema

### Users
```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  firstName: String,
  lastName: String,
  country: String,
  permitCategory: String,
  createdAt: Date,
  updatedAt: Date,
  progress: { lessonsCompleted: [String], quizzesTaken: [String] },
  statistics: { score: Number, questionsAnswered: Number }
}
```

### Lessons
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  category: String,
  content: String (HTML),
  duration: Number,
  difficulty: String,
  keyPoints: [String],
  createdAt: Date
}
```

### Quiz Questions
```javascript
{
  _id: ObjectId,
  category: String,
  difficulty: String,
  question: String,
  options: [String],
  correctAnswer: String,
  explanation: String,
  imageUrl: String
}
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run specific test file
npm test -- auth.test.js
```

## 📱 Responsive Design

- ✅ Mobile-first approach
- ✅ Tablet optimization
- ✅ Desktop experience
- ✅ Touch-friendly interfaces
- ✅ Accessible (WCAG 2.1 AA)

## 🌐 Internationalization

Supported languages:
- 🇫🇷 Français
- 🇧🇪 Belgique (FR)
- 🇨🇭 Suisse (FR)
- 🇨🇦 Canada (FR)
- 🇲🇦 العربية & Français
- 🇸🇳 Français
- 🇨🇮 Français
- 🇨🇲 Français

## 📈 Performance

- ⚡ Code splitting & lazy loading
- 🎯 Optimized bundle size
- 🚀 Server-side rendering ready
- 📦 Gzip compression
- 🖼️ Image optimization

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 License

MIT License - see LICENSE file for details

## 👨‍💼 Support

For support, email support@auto-drive.app or open an issue on GitHub.

---

**Built with ❤️ by Auto-Drive Team**
