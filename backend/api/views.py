from django.contrib.auth import get_user_model
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated
from django.http import JsonResponse
from .serializers import RegisterSerializer, CategorySerializer, QuestionSerializer, AttemptSerializer, UserSerializer
from .models import Category, Question, Attempt

# Get the custom User model
User = get_user_model()

# Test API
def test_api(request):
    return JsonResponse({'message': 'Backend connected!'})


# REGISTER VIEW
class RegisterView(APIView):
    def post(self, request):
        # Validate input data
        username = request.data.get('username', '').strip()
        email = request.data.get('email', '').strip()
        password = request.data.get('password', '')
        role = request.data.get('role', 'student')

        # Basic validation
        if not username or not email or not password:
            return Response(
                {"error": "Username, email, and password are required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Validate email format
        from django.core.validators import validate_email
        from django.core.exceptions import ValidationError
        try:
            validate_email(email)
        except ValidationError:
            return Response(
                {"error": "Please enter a valid email address"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Validate username (no spaces, reasonable length)
        if len(username) < 3:
            return Response(
                {"error": "Username must be at least 3 characters long"},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        if ' ' in username:
            return Response(
                {"error": "Username cannot contain spaces"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if len(password) < 6:
            return Response(
                {"error": "Password must be at least 6 characters long"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if role not in ['student', 'admin']:
            return Response(
                {"error": "Role must be either 'student' or 'admin'"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Check if username already exists
        if User.objects.filter(username=username).exists():
            return Response(
                {"error": "A user with that username already exists"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Check if email already exists
        if User.objects.filter(email=email).exists():
            return Response(
                {"error": "A user with that email already exists"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Create user using serializer
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            try:
                user = serializer.save()
                refresh = RefreshToken.for_user(user)
                return Response({
                    'message': 'Registration successful',
                    'refresh': str(refresh),
                    'access': str(refresh.access_token),
                    'role': user.role,
                    'username': user.username
                }, status=status.HTTP_201_CREATED)
            except Exception as e:
                return Response(
                    {"error": f"Failed to create user: {str(e)}"},
                    status=status.HTTP_500_INTERNAL_SERVER_ERROR
                )
        else:
            # Format serializer errors into a readable message
            errors = serializer.errors
            error_messages = []
            for field, messages in errors.items():
                if isinstance(messages, list):
                    error_messages.extend([f"{field}: {msg}" for msg in messages])
                else:
                    error_messages.append(f"{field}: {messages}")
            
            return Response(
                {"error": "; ".join(error_messages) if error_messages else "Registration failed"},
                status=status.HTTP_400_BAD_REQUEST
            )


# LOGIN VIEW
class LoginView(APIView):
    def post(self, request):
        # Validate input data
        email = request.data.get('email', '').strip()
        password = request.data.get('password', '').strip()

        if not email or not password:
            return Response(
                {"error": "Email and password are required"}, 
                status=status.HTTP_400_BAD_REQUEST
            )

        # Find user by email
        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response(
                {"error": "Invalid email or password"}, 
                status=status.HTTP_401_UNAUTHORIZED
            )

        # Check password
        if not user.check_password(password):
            return Response(
                {"error": "Invalid email or password"}, 
                status=status.HTTP_401_UNAUTHORIZED
            )

        # Generate tokens
        try:
            refresh = RefreshToken.for_user(user)
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'role': user.role,
                'username': user.username
            }, status=status.HTTP_200_OK)
        except Exception as e:
            return Response(
                {"error": "Failed to generate token"}, 
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


# PROFILE VIEW
class ProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({
            'id': request.user.id,
            'username': request.user.username,
            'email': request.user.email,
            'role': request.user.role
        })


# CATEGORY VIEWS
class CategoryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        categories = Category.objects.all()
        serializer = CategorySerializer(categories, many=True)
        return Response(serializer.data)

    def post(self, request):
        if request.user.role != 'admin':
            return Response({"error": "Admin only"}, status=status.HTTP_403_FORBIDDEN)
        serializer = CategorySerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class CategoryDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):
        if request.user.role != 'admin':
            return Response({"error": "Admin only"}, status=status.HTTP_403_FORBIDDEN)
        try:
            category = Category.objects.get(pk=pk)
            category.delete()
            return Response(status=status.HTTP_204_NO_CONTENT)
        except Category.DoesNotExist:
            return Response({"error": "Category not found"}, status=status.HTTP_404_NOT_FOUND)


# QUESTION VIEW
class QuestionView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, category_id=None):
        if category_id:
            questions = Question.objects.filter(category_id=category_id)
        else:
            questions = Question.objects.all()
        serializer = QuestionSerializer(questions, many=True)
        return Response(serializer.data)

    def post(self, request):
        if request.user.role != 'admin':
            return Response({"error": "Admin only"}, status=status.HTTP_403_FORBIDDEN)
        serializer = QuestionSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ADMIN OVERVIEW
class AdminOverviewView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        if request.user.role != 'admin':
            return Response({"error": "Admin only"}, status=status.HTTP_403_FORBIDDEN)
        
        total_users = User.objects.filter(role='student').count()
        total_attempts = Attempt.objects.count()
        total_categories = Category.objects.count()
        total_questions = Question.objects.count()
        
        # Average score
        attempts = Attempt.objects.all()
        avg_score = sum(a.score for a in attempts) / len(attempts) if attempts else 0
        
        # Attempts per category
        category_stats = []
        for category in Category.objects.all():
            cat_attempts = Attempt.objects.filter(category=category)
            category_stats.append({
                'category_name': category.name,
                'attempts_count': cat_attempts.count(),
                'avg_score': sum(a.score for a in cat_attempts) / len(cat_attempts) if cat_attempts else 0
            })
        
        return Response({
            'total_users': total_users,
            'total_attempts': total_attempts,
            'total_categories': total_categories,
            'total_questions': total_questions,
            'average_score': round(avg_score, 2),
            'category_stats': category_stats
        })


# ADMIN - GET ALL STUDENTS
class AdminStudentsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        if request.user.role != 'admin':
            return Response({"error": "Admin only"}, status=status.HTTP_403_FORBIDDEN)
        
        students = User.objects.filter(role='student').order_by('-date_joined')
        serializer = UserSerializer(students, many=True)
        return Response(serializer.data)


# ADMIN - GET ALL ATTEMPTS
class AdminAttemptsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        if request.user.role != 'admin':
            return Response({"error": "Admin only"}, status=status.HTTP_403_FORBIDDEN)
        
        attempts = Attempt.objects.all().order_by('-created_at')
        serializer = AttemptSerializer(attempts, many=True)
        return Response(serializer.data)
