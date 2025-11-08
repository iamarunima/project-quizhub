from django.urls import path
from .views import (
    CategoryDetailView, CategoryView, LoginView, RegisterView, 
    QuestionView, test_api, ProfileView, AdminOverviewView,
    AdminStudentsView, AdminAttemptsView
)
from .SubmitQuizView import SubmitQuizView
from .HistoryView import HistoryView

urlpatterns = [
    path('test/', test_api),
    path('auth/register/', RegisterView.as_view()),
    path('auth/login/', LoginView.as_view()),
    path('auth/profile/', ProfileView.as_view()),
    path('categories/', CategoryView.as_view()),
    path('categories/<int:pk>/', CategoryDetailView.as_view()),
    path('question/<int:category_id>/', QuestionView.as_view()),
    path('question/', QuestionView.as_view()),
    path('attempt/', SubmitQuizView.as_view()),
    path('attempts/user/', HistoryView.as_view()),
    path('admin/overview/', AdminOverviewView.as_view()),
    path('admin/students/', AdminStudentsView.as_view()),
    path('admin/attempts/', AdminAttemptsView.as_view()),
]