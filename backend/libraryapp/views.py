from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth import authenticate, login
from django.contrib.auth.models import User
from .models import *
from .serializers import *
from rest_framework import status

@api_view(['POST'])
def admin_login(request):
    username = request.data.get('username')
    password = request.data.get('password')
    try:
        user=authenticate(request, username=username, password=password)
        if user is not None:
            if user.is_staff:
                login(request, user)
                return Response({'message': 'Admin login successful', 'username': user.username},status=200)
            else:
                return Response({'error': 'You are not authorized to access this page'}, status=403)
    except Exception as e:
        return Response({'error': str(e)}, status=500)

@api_view(['POST'])
def addCategory(request):
    name = request.data.get('name')
    category_status = str(request.data.get('status',"1"))
    if not name:
        return Response({'error': 'Category name is required'}, status=400)
    if not category_status:
        return Response({'error': 'Category status is required'}, status=400)
    category = Category.objects.create(name=name, is_active=True if category_status == "1" else False)
    serializer = CategorySerializer(category)
    return Response({'message': 'Category added successfully', 'category': serializer.data}, status=201)

@api_view(['GET'])
def fetchCategories(request):       
    categories = Category.objects.all().order_by('-id')
    serializer = CategorySerializer(categories, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK) 

from rest_framework import status as http_status
@api_view(['PUT'])
def updateCategory(request, EditId):
    name = request.data.get('name')
    status = request.data.get('status')
    
    try:
        category = Category.objects.get(id=EditId)
        category.name = name
        category.is_active = status
        category.save()
        return Response({
            'message': 'Category updated successfully',
            'data': {
                'name': category.name,
                'status': category.is_active
            }
        }, status=http_status.HTTP_200_OK)

    except Category.DoesNotExist:
        return Response({
            'message': 'Category not found'
        }, status=http_status.HTTP_404_NOT_FOUND)

@api_view(['DELETE'])
def deleteCategory(request,EditId):
    try:
            category = Category.objects.get(id=EditId)
            category.delete()
            return Response({
                'message': 'Category deleted successfully'
            }, status=http_status.HTTP_200_OK)
    
    except Category.DoesNotExist:
            return Response({
                'message': 'Category not found'
            }, status=http_status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def addAuthor(request):
    name = request.data.get('name')
    author = Author.objects.create(name=name)
    serializer = AuthorSerializer(author)
    return Response({'message': 'Author added successfully', 'author': serializer.data}, status=201)

@api_view(['GET'])
def fetchAuthors(request):
    authors = Author.objects.all().order_by('-id')
    serializer = AuthorSerializer(authors, many=True)
    return Response(serializer.data)
