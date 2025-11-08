from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Attempt
from .serializers import AttemptSerializer

class HistoryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        attempts = Attempt.objects.filter(user=request.user).order_by('-created_at')
        serializer = AttemptSerializer(attempts, many=True)
        return Response(serializer.data)