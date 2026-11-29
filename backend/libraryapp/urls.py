from django.urls import path, include
from . import views

urlpatterns = [
    path('admin-login/',views.admin_login),
    path('addCategory/',views.addCategory),
    path('fetchCategories/',views.fetchCategories),
    path('updateCategory/<int:EditId>/',views.updateCategory),
    path('deleteCategory/<int:EditId>/',views.deleteCategory),
    path('addAuthor/',views.addAuthor),
    path('fetchAuthors/',views.fetchAuthors),
    path('updateAuthor/<int:EditId>/',views.updateAuthor),
    path('deleteAuthor/<int:EditId>/',views.deleteAuthor),
    path('addBook/',views.addBook),
    path('fetchBooks/',views.fetchBooks),
    path('updateBook/<int:EditId>/',views.updateBook),
    path('deleteBook/<int:id>/',views.deleteBook),
    path('changePassword/',views.changePassword),
    path('userSignup/',views.userSignup)
]