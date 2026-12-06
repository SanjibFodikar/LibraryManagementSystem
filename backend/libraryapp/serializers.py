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


class BookSerializer(serializers.ModelSerializer):

    author_name = serializers.CharField(
        source='author.name',
        read_only=True
    )

    category_name = serializers.CharField(
        source='category.name',
        read_only=True
    )

    class Meta:
        model = Book
        fields = ['id','title','author','author_name','category',
            'category_name','isbn','price','quantity','cover_image','is_issued'
        ]

class BookListSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(
        source='author.name',
        read_only=True
    )

    category_name = serializers.CharField(
        source='category.name',
        read_only=True
    )

    available_quantity = serializers.SerializerMethodField()

    class Meta:
        model = Book
        fields = ['id','title','author','author_name','category',
            'category_name','isbn','price','quantity','cover_image','is_issued','available_quantity'
        ]

    def get_available_quantity(self,obj):
            issued_count=obj.issued_records.filter(is_returned=False).count()
            available=obj.quantity-issued_count
            return available if available>=0 else 0

class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model=Student
        fields = "__all__"