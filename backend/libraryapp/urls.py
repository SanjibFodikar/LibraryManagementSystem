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
    path('userSignup/',views.userSignup),
    path('userLogin/',views.userLogin),
    path('fetchStats/',views.fetchStats),
    path('user_list_books/',views.user_list_books),
    path('user_profile/update/',views.user_profile_update),
    path('user_profile/<str:studentId>/',views.user_profile),
    path('user_change_password/<str:studentId>/',views.user_change_password),
]