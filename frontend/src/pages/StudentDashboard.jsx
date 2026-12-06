import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom'

const StudentDashboard = () => {
    const navigate = useNavigate()
    const student = localStorage.getItem('studentId')
    console.log(student)
    const Studentname = localStorage.getItem('Studentname')
    useEffect(() => {
        if (!student) {
            navigate('/user-login')
        }

        fetchStats()
    }, [student])

    const [loading, setLoading] = useState(false)

    const [stats, setStats] = useState({
        total_books: 0,
        issued_books: 0,
        not_returned: 0
    })

    const fetchStats = async (e) => {
        setLoading(true)
        try {
            const response = await axios.get('http://localhost:8000/api/fetchStats/', {
                params: {
                    student_id: student
                }
            })

            if (response.status === 200) {
                console.log(response.data)
                setStats({
                    total_books: response.data.stats.total_books,
                    issued_books: response.data.stats.total_issued,
                    not_returned: response.data.stats.not_return
                })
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
                            <i className="fas fa-graduation-cap me-2"></i>
                            My Library Dashboard , {Studentname}
                        </h4>

                        <p className="text-secondary">
                            Track your issued books, pending returns and explore all books in the library.
                        </p>
                    </div>
                </div>

                {/* Dashboard Cards */}
                <div className="row g-4">

                    {!loading ? (<>
                        {/* Total Books */}
                        <div className="col-12 col-md-6 col-lg-4">
                            <div className="card dashboard-card rounded-4 p-4 h-100">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <div>
                                        <h5 className="text-secondary fw-semibold">Total Books</h5>
                                        <h2 className="fw-bold mb-0">{stats.total_books}</h2>
                                    </div>

                                    <div className="bg-primary bg-opacity-10 rounded-4 p-3">
                                        <i className="fas fa-book text-primary fs-3"></i>
                                    </div>
                                </div>

                                <span className="text-secondary small mb-3">
                                    All books available in the library catalogue.
                                </span>

                                <Link to="/manage-book" className="text-primary text-decoration-none fw-semibold">
                                    View Books <i className="fas fa-arrow-right ms-1"></i>
                                </Link>
                            </div>
                        </div>

                        {/* Issued Books */}
                        <div className="col-12 col-md-6 col-lg-4">
                            <div className="card dashboard-card rounded-4 p-4 h-100">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <div>
                                        <h5 className="text-secondary fw-semibold">Issued Books</h5>
                                        <h2 className="fw-bold mb-0">{stats.issued_books}</h2>
                                    </div>

                                    <div className="bg-success bg-opacity-10 rounded-4 p-3">
                                        <i className="fas fa-book-reader text-success fs-3"></i>
                                    </div>
                                </div>

                                <span className="text-secondary small mb-3">
                                    Books currently issued to you.
                                </span>

                                <Link to="/issued-books" className="text-success text-decoration-none fw-semibold">
                                    View Issued Books <i className="fas fa-arrow-right ms-1"></i>
                                </Link>
                            </div>
                        </div>

                        {/* Pending Returns */}
                        <div className="col-12 col-md-6 col-lg-4">
                            <div className="card dashboard-card rounded-4 p-4 h-100">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <div>
                                        <h5 className="text-secondary fw-semibold">Pending Returns</h5>
                                        <h2 className="fw-bold mb-0">{stats.not_returned}</h2>
                                    </div>

                                    <div className="bg-warning bg-opacity-10 rounded-4 p-3">
                                        <i className="fas fa-clock text-warning fs-3"></i>
                                    </div>
                                </div>

                                <span className="text-secondary small mb-3">
                                    Books waiting to be returned.Please returned book within time to avoid lates fees.
                                </span>

                            </div>
                        </div>

                    </>) : (
                        <>

                            <button className="btn btn-primary mt-5 m-auto" disabled style={{ maxWidth: '300px' }}>
                                <span className="spinner-border spinner-border-sm"></span>
                                Loading..
                            </button>
                        </>
                    )}

                </div>
            </div>
        </div>
    );
}

export default StudentDashboard
