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
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
