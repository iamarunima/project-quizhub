# GALTech Quiz Hub

A full-stack web application for Galtech School of Technology that allows students to take quizzes (MCQs and code logic questions) and admins to manage users, categories, and quiz content. Built with Django REST Framework (backend) and React.js (frontend).

## 🚀 Features

- **JWT Authentication** - Secure login and registration with role-based access
- **Admin & Student Roles** - Different dashboards and permissions for each role
- **Category Management** - Admins can create and manage quiz categories
- **Question Management** - Admins can add MCQ and program-based questions
- **Quiz Taking** - Students can take quizzes with real-time progress tracking
- **Result History** - Students can view their quiz attempt history
- **Admin Dashboard** - Analytics and overview of quiz participation
- **Modern UI** - Beautiful, responsive design with TailwindCSS

## 🛠️ Tech Stack

### Backend
- Django 5.2.7
- Django REST Framework 3.16.1
- Django REST Framework SimpleJWT 5.5.1
- Django CORS Headers 4.9.0
- SQLite (default database)

### Frontend
- React 19.2.0
- React Router DOM 7.9.5
- Axios 1.13.1
- TailwindCSS 3.x

## 📋 Prerequisites

- Python 3.8 or higher
- Node.js 14.x or higher
- npm or yarn

## ⚡ Quick Start

**For detailed setup instructions, see [SETUP_GUIDE.md](./SETUP_GUIDE.md)**

**For project completion status, see [PROJECT_COMPLETE.md](./PROJECT_COMPLETE.md)**

## 🔧 Installation & Setup

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd galtech-quiz-hub/backend
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment:**
   - On Windows:
     ```bash
     venv\Scripts\activate
     ```
   - On macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Run migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

6. **Create a superuser (optional, for Django admin):**
   ```bash
   python manage.py createsuperuser
   ```

7. **Start the development server:**
   ```bash
   python manage.py runserver
   ```
   The backend will be available at `http://127.0.0.1:8000`

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd galtech-quiz-hub/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   The frontend will be available at `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register/` - Register a new user
- `POST /api/auth/login/` - Login user
- `GET /api/auth/profile/` - Get user profile (protected)

### Categories
- `GET /api/categories/` - List all categories (protected)
- `POST /api/categories/` - Create category (admin only)
- `DELETE /api/categories/<id>/` - Delete category (admin only)

### Questions
- `GET /api/question/<category_id>/` - Get questions for a category (protected)
- `GET /api/question/` - Get all questions (protected)
- `POST /api/question/` - Create question (admin only)

### Quiz Attempts
- `POST /api/attempt/` - Submit quiz attempt (protected)
- `GET /api/attempts/user/` - Get user's attempt history (protected)

### Admin
- `GET /api/admin/overview/` - Get admin dashboard overview (admin only)

### Test
- `GET /api/test/` - Test API connection (public)

## 🎯 Usage

### For Students

1. **Register/Login:**
   - Visit the home page and click "Register" or "Login"
   - Create an account with role "Student"

2. **Take a Quiz:**
   - Go to the Student Dashboard
   - Select a category
   - Answer questions one by one
   - Submit the quiz to see results

3. **View History:**
   - Check your quiz history in the Student Dashboard
   - See scores and percentages for each attempt

### For Admins

1. **Register/Login:**
   - Create an account with role "Admin"

2. **Manage Categories:**
   - Go to Categories page
   - Add new categories or delete existing ones

3. **Add Questions:**
   - Go to Admin Dashboard
   - Click "Add Question"
   - Fill in question details and save

4. **View Analytics:**
   - Check the Admin Dashboard for:
     - Total students
     - Total quiz attempts
     - Average scores
     - Category performance statistics

## 📁 Project Structure

```
galtech-quiz-hub/
├── backend/
│   ├── api/
│   │   ├── models.py          # Database models
│   │   ├── views.py            # API views
│   │   ├── serializers.py     # DRF serializers
│   │   ├── urls.py             # URL routing
│   │   ├── SubmitQuizView.py   # Quiz submission logic
│   │   └── HistoryView.py      # Attempt history view
│   ├── galtech_quiz/
│   │   ├── settings.py         # Django settings
│   │   └── urls.py             # Main URL configuration
│   ├── manage.py
│   └── requirements.txt
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── api.js           # API service functions
    │   ├── components/
    │   │   ├── Navbar.js        # Navigation component
    │   │   └── PrivateRoute.js  # Protected route wrapper
    │   ├── pages/
    │   │   ├── Home.js          # Landing page
    │   │   ├── Login.js         # Login page
    │   │   ├── Register.js      # Registration page
    │   │   ├── StudentDashboard.js
    │   │   ├── AdminDashboard.js
    │   │   ├── Categories.js
    │   │   ├── Quiz.js          # Quiz taking page
    │   │   ├── ResultPage.js   # Quiz results page
    │   │   └── AddQuestion.js  # Admin question form
    │   ├── services/
    │   │   └── authService.js   # Authentication service
    │   ├── utils/
    │   │   └── auth.js          # Auth utility functions
    │   └── App.js              # Main app component
    ├── package.json
    └── tailwind.config.js
```

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication. Tokens are stored in localStorage and automatically included in API requests.

**Token Structure:**
- Access Token: Short-lived token for API requests
- Refresh Token: Long-lived token for refreshing access tokens

## 🎨 Styling

The frontend uses TailwindCSS for styling. All components are responsive and follow modern UI/UX principles.

## 🐛 Troubleshooting

### Backend Issues

1. **Migration errors:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

2. **Port already in use:**
   - Change the port: `python manage.py runserver 8001`

3. **CORS errors:**
   - Ensure `CORS_ALLOW_ALL_ORIGINS = True` in settings.py (for development)

### Frontend Issues

1. **Dependencies not installing:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **TailwindCSS not working:**
   - Ensure TailwindCSS is properly configured in `tailwind.config.js`
   - Check that `@tailwind` directives are in `index.css`

3. **API connection errors:**
   - Verify backend is running on `http://127.0.0.1:8000`
   - Check CORS settings in Django settings

## 📝 Notes

- The database is SQLite by default (suitable for development)
- For production, consider using PostgreSQL or MySQL
- JWT tokens expire after 60 minutes (configurable in settings)
- All admin operations require authentication and admin role

## 🚀 Deployment

### Backend Deployment
- Use services like Heroku, AWS, or DigitalOcean
- Set `DEBUG = False` in production
- Configure proper CORS origins
- Use environment variables for sensitive data

### Frontend Deployment
- Build the React app: `npm run build`
- Deploy to services like Vercel, Netlify, or AWS S3
- Update API URLs in `api/api.js` for production

## 🎯 Creating Sample Data

After setting up the project, create sample data for testing:

```bash
cd backend
python manage.py create_sample_data
```

This creates 3 categories and 7 sample questions.

## 📄 License

This project is created for Galtech School of Technology.

## 👥 Contributors

Developed for GALTech Quiz Hub project.

## ✅ Project Status

**Status: ✅ COMPLETE**

All features have been implemented:
- ✅ JWT Authentication
- ✅ Role-based Access Control
- ✅ Category & Question Management
- ✅ Quiz Taking & Scoring
- ✅ Result History
- ✅ Admin Dashboard
- ✅ Modern UI with TailwindCSS

See [PROJECT_COMPLETE.md](./PROJECT_COMPLETE.md) for full details.

---

**Happy Quizzing! 🎓**

