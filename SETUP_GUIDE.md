# GALTech Quiz Hub - Complete Setup Guide

## 🚀 Quick Start

### Prerequisites
- Python 3.8+ installed
- Node.js 14+ and npm installed
- Git (optional)

---

## 📦 Backend Setup

### Step 1: Navigate to Backend
```bash
cd galtech-quiz-hub/backend
```

### Step 2: Create Virtual Environment
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Mac/Linux
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 4: Run Migrations
```bash
python manage.py makemigrations
python manage.py migrate
```

### Step 5: Create Superuser (Optional)
```bash
python manage.py createsuperuser
```
Follow prompts to create an admin user for Django admin panel.

### Step 6: Start Backend Server
```bash
python manage.py runserver
```
Backend will run on `http://127.0.0.1:8000`

---

## 🎨 Frontend Setup

### Step 1: Navigate to Frontend
Open a **new terminal** and:
```bash
cd galtech-quiz-hub/frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Frontend Server
```bash
npm start
```
Frontend will run on `http://localhost:3000`

---

## ✅ Verification

1. **Backend Test**: Visit `http://127.0.0.1:8000/api/test/`
   - Should see: `{"message": "Backend connected!"}`

2. **Frontend Test**: Visit `http://localhost:3000`
   - Should see the GALTech Quiz Hub homepage

3. **Create Account**: 
   - Click "Register"
   - Create an account (choose Student or Admin role)
   - Login with your credentials

---

## 🎯 First Steps

### For Students:
1. Login with student account
2. Browse categories
3. Select a quiz category
4. Take the quiz
5. View results and history

### For Admins:
1. Login with admin account
2. Go to Admin Dashboard
3. Create categories
4. Add questions to categories
5. View analytics and statistics

---

## 🐛 Troubleshooting

### Backend Issues:

**Port 8000 already in use:**
```bash
python manage.py runserver 8001
```
Then update `API_URL` in `frontend/src/api/api.js` to `http://127.0.0.1:8001/api/`

**Migration errors:**
```bash
python manage.py makemigrations
python manage.py migrate --run-syncdb
```

**Module not found:**
```bash
pip install -r requirements.txt
```

### Frontend Issues:

**Dependencies not installing:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Port 3000 already in use:**
- React will automatically ask to use another port
- Or: `PORT=3001 npm start`

**TailwindCSS not working:**
- Ensure `tailwind.config.js` has correct content paths
- Restart the dev server

**API connection errors:**
- Verify backend is running
- Check `API_URL` in `frontend/src/api/api.js`
- Check browser console for CORS errors

---

## 📝 Creating Sample Data

### Using Django Admin:
1. Go to `http://127.0.0.1:8000/admin`
2. Login with superuser credentials
3. Add Categories
4. Add Questions to categories

### Using Django Shell:
```bash
python manage.py shell
```

Then:
```python
from api.models import Category, Question, User

# Create a category
cat = Category.objects.create(
    name="Python Programming",
    description="Test your Python knowledge"
)

# Create a question
Question.objects.create(
    category=cat,
    question_text="What is the output of print(2+2)?",
    option_a="3",
    option_b="4",
    option_c="5",
    option_d="6",
    correct_answer="B",
    explanation="2+2 equals 4",
    question_type="MCQ"
)
```

---

## 🔧 Configuration

### Backend Settings (`backend/galtech_quiz/settings.py`):
- `DEBUG = True` (for development)
- `CORS_ALLOW_ALL_ORIGINS = True` (for development)
- Database: SQLite (default)

### Frontend Settings (`frontend/src/api/api.js`):
- `API_URL = 'http://127.0.0.1:8000/api/'`
- Update if backend runs on different port

---

## 📚 API Endpoints Reference

### Public:
- `GET /api/test/` - Test connection

### Authentication:
- `POST /api/auth/register/` - Register user
- `POST /api/auth/login/` - Login
- `GET /api/auth/profile/` - Get profile (protected)

### Categories:
- `GET /api/categories/` - List all (protected)
- `POST /api/categories/` - Create (admin only)
- `DELETE /api/categories/<id>/` - Delete (admin only)

### Questions:
- `GET /api/question/<category_id>/` - Get by category (protected)
- `POST /api/question/` - Create (admin only)

### Attempts:
- `POST /api/attempt/` - Submit quiz (protected)
- `GET /api/attempts/user/` - Get history (protected)

### Admin:
- `GET /api/admin/overview/` - Dashboard stats (admin only)

---

## 🎓 Features Checklist

✅ JWT Authentication  
✅ Role-based Access (Admin/Student)  
✅ Category Management  
✅ Question Management (MCQ & Program-Based)  
✅ Quiz Taking Interface  
✅ Real-time Scoring  
✅ Result History  
✅ Admin Dashboard with Analytics  
✅ Modern UI with TailwindCSS  
✅ Responsive Design  

---

## 🚀 Production Deployment

### Backend:
1. Set `DEBUG = False`
2. Configure proper CORS origins
3. Use PostgreSQL/MySQL instead of SQLite
4. Set up environment variables
5. Use gunicorn/uwsgi

### Frontend:
1. Run `npm run build`
2. Deploy `build/` folder to static hosting
3. Update API URLs for production
4. Configure environment variables

---

## 📞 Support

If you encounter issues:
1. Check browser console (F12)
2. Check Django server logs
3. Verify all dependencies are installed
4. Ensure both servers are running
5. Check network tab for API errors

---

**Happy Quizzing! 🎓**



