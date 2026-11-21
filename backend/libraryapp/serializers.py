from .models import *
from rest_framework import serializers

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model=Category
        fields='__all__'

class AuthorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Author
        fields='__all__'