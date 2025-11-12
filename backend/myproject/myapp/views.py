from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status, generics, permissions
from django.contrib.auth import get_user_model
from .serializers import MyTokenObtainPairSerializer, ComplaintSerializer
from .models import CustomUser, Complaint


User = get_user_model()


# -------------------------------
# ✅ 1️⃣ LOGIN VIEW (JWT Token)
# -------------------------------
class MyTokenObtainPairView(TokenObtainPairView):
    """
    Custom JWT login view — uses email instead of username.
    Returns access/refresh tokens + user info (id, email, username, role)
    """
    serializer_class = MyTokenObtainPairSerializer


# -------------------------------
# ✅ 2️⃣ PROTECTED TEST VIEW
# -------------------------------
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def protected_view(request):
    """
    Simple test endpoint to verify JWT authentication.
    You can call this from frontend using Authorization: Bearer <access_token>
    """
    user = request.user
    return Response({
        "message": f"Welcome, {user.username}!",
        "email": user.email,
        "role": user.role
    }, status=status.HTTP_200_OK)


# -------------------------------
# ✅ 3️⃣ CREATE COMPLAINT VIEW
# -------------------------------
class ComplaintCreateView(generics.CreateAPIView):
    """
    API endpoint for citizens to submit new complaints.
    Automatically assigns the logged-in user as the 'citizen'.
    """
    queryset = Complaint.objects.all()
    serializer_class = ComplaintSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(citizen=self.request.user)


# -------------------------------
# ✅ 4️⃣ MY COMPLAINTS VIEW
# -------------------------------
class MyComplaintsView(generics.ListAPIView):
    """
    API endpoint for a citizen to view all their submitted complaints.
    """
    serializer_class = ComplaintSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Complaint.objects.filter(citizen=self.request.user).order_by('-created_at')
