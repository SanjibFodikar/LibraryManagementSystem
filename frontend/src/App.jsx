import React, { useState } from 'react'

import './App.css'
import Header from './components/Header'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import AddCategory from './pages/AddCategory'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ManageCategories from './pages/ManageCategories'
import AddAuthor from './pages/AddAuthor'
import ManageAuthor from './pages/ManageAuthor'
import AddBook from './pages/AddBook'
import ManageBook from './pages/ManageBook'
import AdminChangePassword from './pages/AdminChangePassword'
import UserSignup from './pages/UserSignup'
import UserLogin from './pages/UserLogin'
import StudentDashboard from './pages/StudentDashboard'
import StudentBooks from './pages/StudentBooks'
import StudentProfile from './pages/StudentProfile' 
import StudentChangePassword from './pages/StudentChangePassword' 
import ManageStudents from './pages/ManageStudents' 
import IssuedBook from './pages/IssuedBook'

function App() {


  return (
    <>
      <BrowserRouter>
       <Header />
        <Routes>
          <Route path="/nav" element={<Header />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/add-category" element={<AddCategory />} />
          <Route path="/manage-category" element={<ManageCategories />} />
          <Route path="/add-author" element={<AddAuthor />} />
          <Route path="/manage-author" element={<ManageAuthor />} />
          <Route path="/addbook" element={<AddBook />} />
          <Route path="/manage-book" element={<ManageBook />} />
          <Route path="/change-password" element={<AdminChangePassword/>} />
          <Route path="/user-signup" element={<UserSignup/>} />
          <Route path="/user-login" element={<UserLogin/>} />
          <Route path="/user/dashboard" element={<StudentDashboard/>} />
          <Route path="/user/books" element={<StudentBooks/>} />
          <Route path="/user/profile" element={<StudentProfile/>} />
          <Route path="/user/change-password" element={<StudentChangePassword/>} />
          <Route path="/admin/manage-students" element={<ManageStudents/>} />
          <Route path="/admin/issued-books" element={<IssuedBook/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
