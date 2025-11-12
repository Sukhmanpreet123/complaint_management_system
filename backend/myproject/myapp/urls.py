from django.urls import path
from .views import MyTokenObtainPairView, protected_view
from rest_framework_simplejwt.views import TokenRefreshView
from .views import ComplaintCreateView, MyComplaintsView

urlpatterns = [
    path('token/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('protected/', protected_view, name='protected'),
    path('complaints/', ComplaintCreateView.as_view(), name='complaint-create'),
    path('complaints/my/', MyComplaintsView.as_view(), name='my-complaints'),
]
