from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from .models import Question, Attempt, Category

class SubmitQuizView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        category_id = request.data.get('category_id')
        answers = request.data.get('answers', {})  # {question_id: selected_answer}
        
        if not category_id:
            return Response({"error": "category_id is required"}, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            category = Category.objects.get(pk=category_id)
        except Category.DoesNotExist:
            return Response({"error": "Category not found"}, status=status.HTTP_404_NOT_FOUND)
        
        questions = Question.objects.filter(category_id=category_id)
        total_questions = questions.count()
        score = 0
        results = []
        
        for question in questions:
            selected_answer = answers.get(str(question.id))
            is_correct = selected_answer and selected_answer.upper() == question.correct_answer.upper()
            
            if is_correct:
                score += 1
            
            results.append({
                'question_id': question.id,
                'question_text': question.question_text,
                'selected_answer': selected_answer,
                'correct_answer': question.correct_answer,
                'is_correct': is_correct,
                'explanation': question.explanation
            })
        
        # Save attempt
        attempt = Attempt.objects.create(
            user=request.user,
            category=category,
            score=score,
            total_questions=total_questions
        )
        
        return Response({
            'attempt_id': attempt.id,
            'score': score,
            'total_questions': total_questions,
            'percentage': round((score / total_questions * 100) if total_questions > 0 else 0, 2),
            'results': results
        }, status=status.HTTP_201_CREATED)