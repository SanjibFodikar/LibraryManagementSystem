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
        user = authenticate(request, username=username, password=password)

        if user is not None:
            if user.is_staff:
                login(request, user)

                return Response({
                    'message': 'Admin login successful',
                    'username': user.username
                }, status=200)

            else:
                return Response({
                    'error': 'You are not authorized to access this page'
                }, status=403)

        return Response({
            'error': 'Invalid username or password'
        }, status=400)

    except Exception as e:
        return Response({
            'error': str(e)
        }, status=500)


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

@api_view(['PUT'])
def updateAuthor(request, EditId):
    name = request.data.get('name', '').strip()
    if not name:
        return Response({'error': 'Author name is required'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        author = Author.objects.get(id=EditId)
        author.name = name
        author.save()
        return Response({
            'message': 'Author updated successfully',
            'author': AuthorSerializer(author).data
        }, status=status.HTTP_200_OK)
    except Author.DoesNotExist:
        return Response({'error': 'Author not found'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['DELETE'])
def deleteAuthor(request, EditId):
    try:
        author = Author.objects.get(id=EditId)
        author.delete()
        return Response({
            'message': 'Author deleted successfully'
        }, status=status.HTTP_200_OK)
    except Author.DoesNotExist:
        return Response({'error': 'Author not found'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def addBook(request):
    isbn=request.data.get('isbn')

    if Book.objects.filter(isbn=isbn).exists():
        return Response({
            'message': f'The ISBN number {isbn} already exists.'
        },status=400)

    serializer=BookSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()

        return Response({
            'message':'Book Added Successfully'
        },status=201)
    return Response({
        'message':'Something Went Wrong Please Try Again Later.',
        'error':serializer.error_messages
    },status=400)

@api_view(['GET'])
def fetchBooks(request):
    books = Book.objects.all().order_by('-id')
    serializer = BookSerializer(books, many=True)
    return Response(serializer.data)

@api_view(['PUT'])
def updateBook(request, EditId):
    try:
        book = Book.objects.get(id=EditId)
    except Book.DoesNotExist:
        return Response({
            'message': 'Book not found'
        }, status=404)

    serializer = BookSerializer(
        book,
        data=request.data
    )

    if serializer.is_valid():
        serializer.save()

        return Response({
            'message': 'Book updated successfully',
            'data': serializer.data
        }, status=200)

    return Response({
        'message': serializer.errors
    }, status=400)



@api_view(['DELETE'])
def deleteBook(request, id):
    try:
        book = Book.objects.get(id=id)
        book.delete()
        return Response({
            'message': 'Book deleted successfully'
        }, status=status.HTTP_200_OK)
    except Book.DoesNotExist:
        return Response({'error': 'book not found'}, status=status.HTTP_404_NOT_FOUND)

from django.contrib.auth.models import User
@api_view(['PUT'])
def changePassword(request):
    username=request.data.get('username')
    currentPassword=request.data.get('currentPassword')
    newPassword=request.data.get('newPassword')

    print(username,currentPassword,newPassword)

    user=authenticate(request, username=username, password=currentPassword)
    if user:
        user.set_password(newPassword)
        user.save()

        return Response({
            'message':'Password changed sucessfully'
        },status=200)

    return Response({
                'message':'User not found'
            },status=400)

from django.contrib.auth.hashers import make_password,check_password
@api_view(['POST'])
def userSignup(request):
    username=request.data.get('username')
    mobile=request.data.get('mobile')
    email=request.data.get('email')
    password=request.data.get('password')
    new_id=""
    last_student=Student.objects.all().order_by('-id').first()
    if last_student:
        if Student.objects.filter(email=email).exists():
                return Response({
                    'message':'Email is already present . Try with another'
                },status=400) 
        
        st_id = int(last_student.id)
        new_id = str(st_id + 1).zfill(4)
    else:
        new_id="0001"

    hashed_password=make_password(password)

    student=Student.objects.create(
        student_id=new_id,
        full_name=username,
        email=email,
        mobile=mobile,
        password=hashed_password,
        is_active=True
    )
    
    return Response({
        'message':'User registered successfully',
        'student_id':student.student_id,
        'mobile':student.mobile,
        'email':student.email
    },status=201) 


from django.db.models import Q
@api_view(['POST'])
def userLogin(request):
    email_studentid = request.data.get('email_studentid')
    password = request.data.get('password')
    user = Student.objects.filter(Q(email=email_studentid) | Q(student_id=email_studentid)).first()
    if user and check_password(password, user.password):
        return Response({
            'message': 'Login Successfully',
            'student_id': user.student_id,
            'name':user.full_name
        }, status=200)
    
    return Response({
        'message': 'Invalid Email/Student ID or Password'
    }, status=401)

@api_view(['GET'])
def fetchStats(request):
    student_id = request.query_params.get('student_id')
    print(student_id)
    try:
       student=Student.objects.get(student_id=student_id)
       print(student)
    except Student.DoesNotExist:
        return Response({
           'message':'Student not found'
        },status=400)

    total_books=Book.objects.count()
    total_issued=IssuedBook.objects.filter(student=student).count()
    not_return=IssuedBook.objects.filter(student=student,is_returned=False).count()
    stats={
        'total_books':total_books,
        'total_issued':total_issued,
        'not_return':not_return
    }

    return Response({
        'stats':stats
    },status=200)

@api_view(['GET'])
def user_list_books(request):
    books = Book.objects.select_related('author', 'category').prefetch_related('issued_records').all().order_by('title')
    serializer = BookListSerializer(books, many=True)
    return Response(serializer.data, status=200)

@api_view(['GET'])
def user_profile(request,studentId):
    try:
        student=Student.objects.get(student_id=studentId)
        serializer=StudentSerializer(student)
        return Response(serializer.data,status=200)
    except Student.DoesNotExist:
        return Response({
            'message':'Student Is Not Found'
        },status=400)

@api_view(['PUT'])
def user_profile_update(request):
    student_id = request.data.get('studentId')

    try:
        student = Student.objects.get(student_id=student_id)

        serializer = StudentSerializer(
            student,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()

            return Response({
                'message': 'Profile Updated Successfully',
                'data': serializer.data
            }, status=200)


        return Response({
            'message': 'THIS MOBILE NUMBER IS ALREADY REGISTERED WITH ANOTHER ACCOUNT. PLEASE TRY WITH ANOTHER MOBILE NUMBER.'
        }, status=400)

    except Student.DoesNotExist:
        return Response({
            'message': 'Student Not Found'
        }, status=404)

@api_view(['PUT'])
def user_change_password(request, studentId):
    try:
        student = Student.objects.get(student_id=studentId)

    except Student.DoesNotExist:
        return Response({
            'message': 'Student not found'
        }, status=404)

    current_password = request.data.get('current_password')
    new_password = request.data.get('new_password')

    if not current_password or not new_password:
        return Response({
            'message': 'All fields are required'
        }, status=400)

    if not check_password(current_password, student.password):
        return Response({
            'message': 'Current password is incorrect'
        }, status=400)

    student.password = make_password(new_password)
    student.save()

    return Response({
        'message': 'Password changed successfully'
    }, status=200)

@api_view(['GET'])
def list_registered_students(request):
    students = Student.objects.all().order_by('-id')
    serializer = StudentSerializer(students, many=True)
    return Response(serializer.data,status=200)

@api_view(['PUT'])
def block_student(request,student_id):
    try:
        student=Student.objects.get(student_id=student_id)
        student.is_active=False
        student.save()
        return Response({
            'message':f'Student {student.full_name} Is Blocked Successfully'
        },status=200)    
    except Student.DoesNotExist:
        return Response({
           'message':'Student Not Found'
        },status=400)

@api_view(['PUT'])
def active_student(request,student_id):
    try:
        student=Student.objects.get(student_id=student_id)
        student.is_active=True
        student.save()
        return Response({
            'message':f'Student {student.full_name} Is Activated Successfully'
        },status=200)    
    except Student.DoesNotExist:
        return Response({
           'message':'Student Not Found'
        },status=400)

@api_view(['GET'])
def get_student_by_student_id(request):
    try:
        student_id=request.query_params.get('student_id')
        student=Student.objects.get(student_id=student_id)
        serializer=StudentSerializer(student)
        return Response(serializer.data,status=200)
    except Student.DoesNotExist:
        return Response({
            'message':'Student Not Found'
        },status=400)

@api_view(['GET'])
def book_lookup(request):
    query=request.query_params.get('q')
    try:
        book=Book.objects.get(isbn__iexact=query)
    except Student.DoesNotExist:
        book=Book.objects.filter(title__icontains=query).first()
        if not book:
            return Response({
                'message':'Book is not found'
            },status=400)
    serializer=BookSerializer(book)
    return Response(serializer.data,status=200)

@api_view(['POST'])
def issue_book(request):
    student_id=request.data.get('student_id')
    book_id=request.data.get('book_id')
    remark=request.data.get('remark')
    try:
        student=Student.objects.get(student_id=student_id)
    except Student.DoesNotExist:
        return Response({
            'message':'Student Not Found'
        },status=400)

    try:
        book=Book.objects.get(id=book_id)
    except Book.DoesNotExist:
        return Response({
            'message':'Book Not Found'
        },status=400)

    try:
        existing_issue=IssuedBook.objects.filter(student=student,book=book,is_returned=False).exists()
        if existing_issue:
          return Response({
            'message':'This Book is already issued to this student'
          },status=400)   
    except IssuedBook.DoesNotExist:
        pass

    # check book is available or not
    total_issued=IssuedBook.objects.filter(book=book,is_returned=False).count()
    if total_issued>=book.quantity:
        return Response({
            'message':'Book is not available for issue'
        },status=400)

    issued_book=IssuedBook.objects.create(
        book=book,
        student=student,
        remark=remark if remark else "",
        fine=0,
        is_returned=False
    )
    book.quantity -= 1
    book.is_issued=True

    book.save()

    return Response({
        'message':'Book Issued Successfully',
    },status=201)
