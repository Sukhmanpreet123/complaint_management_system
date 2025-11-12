from django.contrib.auth.models import AbstractUser
from django.db import models


# -------------------------------
# ✅ 1️⃣ Custom User Model
# -------------------------------
class CustomUser(AbstractUser):
    ROLE_CHOICES = (
        ('citizen', 'Citizen'),
        ('department', 'Department'),
        ('admin', 'Admin'),
    )

    email = models.EmailField(unique=True)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='citizen')

    USERNAME_FIELD = 'email'   # Use email as login field
    REQUIRED_FIELDS = ['username']  # username still exists but is secondary

    def __str__(self):
        return self.email


# -------------------------------
# ✅ 2️⃣ Complaint Model
# -------------------------------
class Complaint(models.Model):
    CATEGORY_CHOICES = [
        ('Road Damage', 'Road Damage'),
        ('Water Supply', 'Water Supply'),
        ('Street Light', 'Street Light'),
        ('Garbage Collection', 'Garbage Collection'),
        ('Drainage', 'Drainage'),
        ('Other', 'Other'),
    ]

    PRIORITY_CHOICES = [
        ('High', 'High - Urgent attention needed'),
        ('Medium', 'Medium - Important but not urgent'),
        ('Low', 'Low - Can be addressed later'),
    ]

    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('In Progress', 'In Progress'),
        ('Resolved', 'Resolved'),
    ]

    citizen = models.ForeignKey(CustomUser, on_delete=models.CASCADE, related_name='complaints')
    title = models.CharField(max_length=255)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    description = models.TextField()
    image = models.ImageField(upload_to='complaint_images/', blank=True, null=True)
    location = models.CharField(max_length=255)
    priority = models.CharField(max_length=20, choices=PRIORITY_CHOICES, default='Medium')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.title} ({self.citizen.email})"
