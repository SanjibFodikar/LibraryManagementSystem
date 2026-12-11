import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom'

const IssuedBook = () => {
    const navigate = useNavigate()
    const userName = localStorage.getItem('adminUser')
    const [EditId, setEditId] = useState(null);

    useEffect(() => {
        if (!userName) {
            navigate('/admin-login')
        }
    }, [userName])

    const [loadingstudent, setLoadingstudent] = useState(false)
    const [loadingbook, setLoadingbook] = useState(false)
    const [student, setStudent] = useState(null)
    const [book, setBook] = useState(null)
    const [studentId, setStudentId] = useState('')
    const [bookQuery, setBookQuery] = useState('')
    const [remark, setRemark] = useState('')

    const handleStudentLookup = async () => {
        if (!studentId) {
            toast.error('Please enter student ID');
            return;
        }
        setStudent(null);
        setLoadingstudent(true)
        try {
            const response = await axios.get(`http://localhost:8000/api/student/by_id/`, {
                params: { student_id: studentId }
            });
            setStudent(response.data);
            setLoadingstudent(false)
        } catch (error) {
            console.error('Error fetching student:', error);
            toast.error('Error fetching student');
            setLoadingstudent(false)
        }
    };

    const handleBookLookup = async () => {
        if (!bookQuery) {
            toast.error('Please enter book name or author name');
            return;
        }
        setLoadingbook(true)
        setBook(null);
        try {
            const response = await axios.get(`http://localhost:8000/api/book_lookup/`,{
                params: { q: bookQuery }
            });
            setBook(response.data);
            setLoadingbook(false)
        } catch (error) {
            console.error('Error fetching book:', error);
            toast.error('Error fetching book');
            setLoadingbook(false)
        }
    };

    const handleIssueBook = async () => {
        if (!student || !book) {
            toast.error('Please select both student and book');
            return;
        }
        try {
            const response = await axios.post('http://localhost:8000/api/issue_book/', {
                student_id: student.student_id,
                book_id: book.id,
                remark: remark
            });
            toast.success('Book issued successfully');
            setStudent(null);
            setBook(null);
            setStudentId('');
            setBookQuery('');
            setRemark('');
        } catch (error) {
            console.error('Error issuing book:', error);
            toast.error(error.response.data.message || 'Error issuing book');
        }
    };
    return (

        <main className="library-category-page" style={{ marginTop: '50px' }}>

            <ToastContainer
                position="top-right"
                style={{ top: '76px', zIndex: 1100 }}
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />

            {/* Page Header */}
            <div className="container mt-4 px-3 px-lg-5 py-4">

                <header className="category-page-header mb-4">

                    <div className="d-flex align-items-center gap-2 mb-3">
                        <div className="bg-primary bg-opacity-10 text-primary rounded-3 p-3">
                            <i className="fa-solid fa-book-open fs-4"></i>
                        </div>

                        <div>
                            <h4 className="mb-1 fw-bold">Issue a New Book</h4>
                            <p className="text-muted mb-0 small">
                                Issue books to registered students.
                            </p>
                        </div>
                    </div>

                    <div className="row align-items-center">
                        <div className="col-md-7">
                            <p className="text-muted mb-0">
                                Search for a student and a book, verify their details,
                                and complete the book issuing process.
                            </p>
                        </div>

                        <div className="col-md-5 text-md-end mt-3 mt-md-0">
                            <button className="btn btn-outline-primary">
                                <i className="fa-solid fa-list-check me-2"></i>
                                Manage Issued Books
                            </button>
                        </div>
                    </div>

                </header>

                <div className="row g-4">

                    {/* LEFT SECTION */}
                    <div className="col-lg-7">

                        <div className="card border-0 shadow-sm rounded-4">

                            <div className="card-header bg-white border-0 p-4 pb-2">
                                <h5 className="fw-bold mb-1">
                                    <i className="fa-solid fa-clipboard-list text-primary me-2"></i>
                                    Issue Book Details
                                </h5>
                                <p className="text-muted small mb-0">
                                    Enter student and book information below.
                                </p>
                            </div>

                            <div className="card-body p-4">

                                {/* Student Search */}
                                <div className="mb-4">

                                    <label className="form-label fw-semibold">
                                        <i className="fa-solid fa-user text-primary me-2"></i>
                                        Student ID
                                    </label>

                                    <div className="input-group">
                                        <input
                                            type="text"
                                            className="form-control py-2"
                                            value={studentId}
                                            onChange={(e) => setStudentId(e.target.value)}
                                            placeholder="Enter Student ID"
                                        />

                                        <button
                                            className="btn btn-primary px-3"
                                            onClick={handleStudentLookup}
                                            disabled={loadingstudent}
                                        >
                                            <i className="fa-solid fa-magnifying-glass me-2"></i>
                                            {loadingstudent ? 'Searching...' : 'Search'}
                                        </button>
                                    </div>

                                </div>

                                <hr className="text-muted opacity-25" />

                                {/* Book Search */}
                                <div className="mb-4">

                                    <label className="form-label fw-semibold">
                                        <i className="fa-solid fa-book text-primary me-2"></i>
                                        Book Name or Author
                                    </label>

                                    <div className="input-group">
                                        <input
                                            type="text"
                                            className="form-control py-2"
                                            value={bookQuery}
                                            onChange={(e) => setBookQuery(e.target.value)}
                                            placeholder="Enter Book Name or Author"
                                        />

                                        <button
                                            className="btn btn-primary px-3"
                                            onClick={handleBookLookup}
                                            disabled={loadingbook}
                                        >
                                            <i className="fa-solid fa-magnifying-glass me-2"></i>
                                            {loadingbook ? 'Searching...' : 'Search'}
                                        </button>
                                    </div>

                                </div>

                                {/* Remark */}
                                <div className="mb-4">

                                    <label className="form-label fw-semibold">
                                        <i className="fa-solid fa-comment-dots text-primary me-2"></i>
                                        Remark
                                        <span className="text-muted fw-normal small">
                                            (Optional)
                                        </span>
                                    </label>

                                    <textarea
                                        className="form-control"
                                        rows="3"
                                        value={remark}
                                        onChange={(e) => setRemark(e.target.value)}
                                        placeholder="Enter any additional remarks..."
                                    ></textarea>

                                </div>

                                {/* Submit Button */}
                                <button
                                    className="btn btn-success w-100 py-2 fw-semibold"
                                    onClick={handleIssueBook}
                                >
                                    <i className="fa-solid fa-book-open me-2"></i>
                                    Issue Book
                                </button>

                            </div>
                        </div>

                    </div>

                    {/* RIGHT SECTION */}
                    <div className="col-lg-5">

                        {/* Student Information */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4">

                            <div className="card-body p-4">

                                <div className="d-flex align-items-center gap-3 mb-3">

                                    <div className="bg-primary bg-opacity-10 text-primary rounded-3 p-3">
                                        <i className="fa-solid fa-user-graduate fs-4"></i>
                                    </div>

                                    <div>
                                        <h5 className="fw-bold mb-1">
                                            Student Information
                                        </h5>
                                        <small className="text-muted">
                                            Selected student details
                                        </small>
                                    </div>

                                </div>

                                {student ? (
                                    <div className="bg-light rounded-3 p-3">

                                        <h6 className="fw-bold mb-3">
                                            {student.full_name}
                                        </h6>

                                        <p className="mb-2 small">
                                            <i className="fa-solid fa-id-card text-primary me-2"></i>
                                            <strong>Student ID:</strong> {student.student_id}
                                        </p>

                                        <p className="mb-2 small">
                                            <i className="fa-solid fa-envelope text-primary me-2"></i>
                                            <strong>Email:</strong> {student.email}
                                        </p>

                                        <p className="mb-0 small">
                                            <i className="fa-solid fa-phone text-primary me-2"></i>
                                            <strong>Mobile:</strong> {student.mobile}
                                        </p>

                                    </div>
                                ) : (
                                    <div className="text-center bg-light rounded-3 p-4">
                                        <i className="fa-solid fa-user-slash fs-2 text-secondary mb-2"></i>
                                        <p className="text-muted small mb-0">
                                            No student selected. Search using Student ID.
                                        </p>
                                    </div>
                                )}

                            </div>
                        </div>

                        {/* Book Information */}
                        <div className="card border-0 shadow-sm rounded-4">

                            <div className="card-body p-4">

                                <div className="d-flex align-items-center gap-3 mb-3">

                                    <div className="bg-success bg-opacity-10 text-success rounded-3 p-3">
                                        <i className="fa-solid fa-book fs-4"></i>
                                    </div>

                                    <div>
                                        <h5 className="fw-bold mb-1">
                                            Book Information
                                        </h5>
                                        <small className="text-muted">
                                            Selected book details
                                        </small>
                                    </div>

                                </div>

                                {book ? (
                                    <div className="bg-light rounded-4 p-3">

                                        {/* Book Cover */}
                                        <div className="text-center mb-3">
                                            <div
                                                className="bg-white rounded-3 shadow-sm p-2 mx-auto"
                                                style={{ width: '150px', height: '190px' }}
                                            >
                                                <img
                                                    src={`http://127.0.0.1:8000/${book.cover_image}`}
                                                    alt={book.title}
                                                    className="w-100 h-100 rounded-2"
                                                    style={{ objectFit: 'contain' }}
                                                />
                                            </div>
                                        </div>

                                        {/* Book Title */}
                                        <div className="text-center mb-3">
                                            <h6 className="fw-bold mb-1">{book.title}</h6>
                                            <small className="text-muted">
                                                <i className="fa-solid fa-user-pen me-1"></i>
                                                {book.author}
                                            </small>
                                        </div>

                                        <hr className="opacity-25" />

                                        {/* Book Details */}
                                        <div className="d-flex align-items-center justify-content-between mb-2">
                                            <span className="text-muted small">
                                                <i className="fa-solid fa-barcode me-2 text-success"></i>
                                                ISBN
                                            </span>
                                            <span className="fw-semibold small">{book.isbn}</span>
                                        </div>

                                        <div className="d-flex align-items-center justify-content-between">
                                            <span className="text-muted small">
                                                <i className="fa-solid fa-book me-2 text-success"></i>
                                                Book Status
                                            </span>
                                            <span className="badge bg-success-subtle text-success px-3 py-2">
                                                Selected
                                            </span>
                                        </div>

                                    </div>

                                ) : (
                                    <div className="text-center bg-light rounded-3 p-4">
                                        <i className="fa-solid fa-book-open fs-2 text-secondary mb-2"></i>
                                        <p className="text-muted small mb-0">
                                            No book selected. Search for a book first.
                                        </p>
                                    </div>
                                )}

                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </main>

    )
}

export default IssuedBook
