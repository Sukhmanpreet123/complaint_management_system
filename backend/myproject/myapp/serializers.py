# myapp/serializers.py
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth import get_user_model
from rest_framework import serializers
from .models import CustomUser, Complaint

User = get_user_model()

class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    # Allow login with email instead of username
    username_field = 'email'

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['role'] = getattr(user, 'role', None)
        return token

    def validate(self, attrs):
        data = super().validate(attrs)
        data['user'] = {
            'id': self.user.id,
            'email': self.user.email,
            'username': self.user.username,
            'role': getattr(self.user, 'role', None)
        }
        return data
    

class ComplaintSerializer(serializers.ModelSerializer):
    citizen_name = serializers.CharField(source='citizen.username', read_only=True)
    citizen_email = serializers.EmailField(source='citizen.email', read_only=True)

    class Meta:
        model = Complaint
        fields = [
            'id', 'title', 'category', 'description', 'image',
            'location', 'priority', 'status',
            'citizen_name', 'citizen_email',
            'created_at', 'updated_at'
        ]

    def create(self, validated_data):
        user = self.context['request'].user
        validated_data['citizen'] = user
        return super().create(validated_data)
