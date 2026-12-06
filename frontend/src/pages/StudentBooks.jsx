import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom'
import './StudentBooks.css'

const StudentBooks = () => {
    const navigate = useNavigate()
    const student = localStorage.getItem('studentId')
    const Studentname = localStorage.getItem('Studentname')
    useEffect(() => {
        if (!student) {
            navigate('/user-login')
        }
        fetchBooks()
    }, [student])

    const [loading, setLoading] = useState(false)
    const [books, setBooks] = useState([])

    const fetchBooks = async () => {
        setLoading(true)
        try {
            const response = await axios.get('http://localhost:8000/api/user_list_books/',)

            if (response.status === 200) {
                console.log(response.data)
                setBooks(response.data)
            }

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Something went wrong!"
            )
        }
        finally {
            setLoading(false)
        }
    }
    return (
        <div className="container-fluid mt-5 py-5 dashboard-container">
            <ToastContainer />
            <div className="container">

                {/* Dashboard Header */}
                <div className="row mb-4">
                    <div className="col-12">
                        <h4 className="text-primary fw-bold">
                            <i className="fas fa-book me-2"></i>
                            Available Boos
                        </h4>

                        <p className="text-secondary">
                            Track your issued books, pending returns and explore all books in the library.
                        </p>
                    </div>
                </div>


                {/* Dashboard Book Catalogue */}
                <div className="row g-4">

                    {!loading && books.length > 0 ? (
                        books.map((book) => (
                            <div className="col-12 col-md-6 col-xl-4" key={book.id}>

                                <div className="book-dashboard-card h-100">

                                    {/* Book Cover */}
                                    <div className="book-cover-wrapper">
                                        {book.cover_image ? (
                                            <img
                                                src={`http://localhost:8000${book.cover_image}`}
                                                alt={book.title}
                                                className="book-cover"
                                            />
                                        ) : (
                                            <div className="book-placeholder">
                                                <i className="fas fa-book-open"></i>
                                                <span>No Cover Available</span>
                                            </div>
                                        )}

                                        <span className={`availability-badge ${book.available_quantity > 0
                                                ? 'available'
                                                : 'unavailable'
                                            }`}>
                                            <i className="fas fa-circle me-1"></i>
                                            {book.available_quantity > 0
                                                ? 'Available'
                                                : 'Out of Stock'}
                                        </span>
                                    </div>

                                    {/* Book Details */}
                                    <div className="book-card-body">

                                        <div className="d-flex justify-content-between align-items-start gap-2">
                                            <div>
                                                <span className="book-category">
                                                    {book.category_name}
                                                </span>

                                                <h5 className="book-title mt-2">
                                                    {book.title}
                                                </h5>
                                            </div>

                                            <span className="book-id">
                                                #{book.id}
                                            </span>
                                        </div>

                                        <p className="book-author">
                                            <i className="fas fa-user-edit me-2"></i>
                                            {book.author_name}
                                        </p>

                                        <div className="book-info">
                                            <div>
                                                <span className="info-label">ISBN</span>
                                                <p>{book.isbn}</p>
                                            </div>

                                            <div className="text-end">
                                                <span className="info-label">Price</span>
                                                <p className="book-price">₹{book.price}</p>
                                            </div>
                                        </div>

                                        <div className="book-stock-info">
                                            <div>
                                                <span className="info-label">
                                                    Available Copies
                                                </span>
                                                <h4 className="mb-0 fw-bold">
                                                    {book.available_quantity}
                                                    <small> / {book.quantity}</small>
                                                </h4>
                                            </div>

                                            <i className="fas fa-book-reader stock-icon"></i>
                                        </div>

                                        <Link
                                            to="/manage-book"
                                            className="book-view-btn"
                                        >
                                            View Book Details
                                            <i className="fas fa-arrow-right"></i>
                                        </Link>

                                    </div>
                                </div>

                            </div>
                        ))
                    ) : !loading && books.length === 0 ? (
                        <div className="col-12 text-center py-5">
                            <i className="fas fa-book-open empty-icon"></i>
                            <h5 className="mt-3">No Books Found</h5>
                            <p className="text-muted">
                                There are currently no books in the library.
                            </p>
                        </div>
                    ) : (
                        <div className="col-12 text-center py-5">
                            <div className="spinner-border text-primary"></div>
                            <p className="mt-2 text-muted">Loading books...</p>
                        </div>
                    )}

                </div>

            </div>
        </div>
    )
}

export default StudentBooks
