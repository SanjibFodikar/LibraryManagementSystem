import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom'

const ManageStudents = () => {
    const navigate = useNavigate()
    const userName = localStorage.getItem('adminUser')
    const [EditId, setEditId] = useState(null);

    useEffect(() => {
        if (!userName) {
            navigate('/admin-login')
        }
        fetchStudents()
    }, [userName])

    const [loading, setLoading] = useState(false)
    const [students, setStudents] = useState([])

    const fetchStudents = async () => {
        setLoading(true)
        try {
            const response = await axios.get('http://localhost:8000/api/list_registered_students/',)

            if (response.status === 200) {
                console.log(response.data)
                setStudents(response.data)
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

    const BlockStudent = async (studentId,name) => {
        if (window.confirm(`Are you sure you want to block ${name}?`)) {
            try {
                const response = await axios.put(`http://localhost:8000/api/block_student/${studentId}/`)
                toast.success(response.data.message)
                fetchStudents()
            }
            catch (error) {
                toast.error(
                    error.response?.data?.message || "Something went wrong!"
                )
            }
        }
    }

    const ActivateStudent = async (studentId,name) => {
        if (window.confirm(`Are you sure you want to active ${name}?`)) {
            try {
                const response = await axios.put(`http://localhost:8000/api/active_student/${studentId}/`)
                toast.success(response.data.message)
                fetchStudents()
            }
            catch (error) {
                toast.error(
                    error.response?.data?.message || "Something went wrong!"
                )
            }
        }
    }

    return (
        <>
            <main className="library-category-page">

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

                <div className="container mt-4 px-3 px-lg-5 py-5">

                    {/* ================= PAGE HEADER ================= */}
                    <header className="category-page-header mb-5">

                        <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                            <span className="badge rounded-pill bg-primary-subtle text-primary px-3 py-2">
                                <i className="fa-solid fa-book-open me-2"></i>
                                LIBRARY COLLECTIONS
                            </span>

                            <span className="badge rounded-pill bg-success-subtle text-success px-3 py-2">
                                <i className="fa-solid fa-shield-halved me-1"></i>
                                Management Panel
                            </span>
                        </div>

                        <div className="row align-items-end g-4">

                            <div className="col-lg-8">
                                <p className="category-main-description">
                                    View all registered students , block or active students
                                </p>
                            </div>

                            <div className="col-lg-4 text-lg-end">

                                <div className="category-total-box">
                                    <div className="category-total-icon">
                                        <i className="fa-solid fa-layer-group"></i>
                                    </div>

                                    <div className="text-start">
                                        <small>Total Students</small>
                                        <h3>{students.length}</h3>
                                    </div>
                                </div>

                            </div>

                        </div>
                    </header>


                    {/* ================= MAIN CONTENT ================= */}
                    <div className="row g-4 align-items-start">

                        {/* ================= CATEGORY LISTING ================= */}
                        <div className="col-12 col-xl-12">

                            <section className="card category-panel">

                                {/* Listing Header */}
                                <div className="card-header category-list-header">

                                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

                                        <div className="d-flex align-items-center gap-3">

                                            <div className="category-header-icon">
                                                <i className="fa-solid fa-layer-group"></i>
                                            </div>

                                            <div>
                                                <span className="category-section-label">
                                                    02 / YOUR LIBRARY
                                                </span>

                                                <h4>Category Listing</h4>

                                                <small>
                                                    Manage your existing collections
                                                </small>
                                            </div>

                                        </div>

                                        <span className="category-total-badge">
                                            <i className="fa-solid fa-folder me-2"></i>
                                            {students.length} Total
                                        </span>

                                    </div>

                                </div>


                                {/* Listing Body */}
                                <div className="card-body p-3 p-md-4">

                                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">

                                        <div>
                                            <h5 className="fw-bold mb-1">
                                                Your Collections
                                            </h5>

                                            <p className="text-muted small mb-0">
                                                A complete overview of your student records.
                                            </p>
                                        </div>

                                        <span className="badge bg-light text-dark border rounded-pill px-3 py-2">
                                            <i className="fa-solid fa-list text-primary me-2"></i>
                                            {students.length} Records
                                        </span>

                                    </div>


                                    {students.length > 0 ? (

                                        <div className="table-responsive category-table-wrapper">

                                            <table className="table table-hover align-middle category-table mb-0">

                                                <thead>
                                                    <tr>
                                                        <th>#</th>
                                                        <th>Student Id</th>
                                                        <th className="text-center">Student Name</th>
                                                        <th>Email</th>
                                                        <th>Mobile</th>
                                                        <th>Reg Date</th>
                                                        <th>Status</th>
                                                        <th className="text-center">Actions</th>
                                                    </tr>
                                                </thead>

                                                <tbody>

                                                    {students.map((student, index) => {

                                                        const isActive = student.is_active === true;

                                                        return (

                                                            <tr key={student.id}>

                                                                {/* Index */}
                                                                <td>
                                                                    <span className="category-index">
                                                                        {String(index + 1).padStart(2, '0')}
                                                                    </span>
                                                                </td>


                                                                {/* Category Name */}
                                                                <td>

                                                                    <div className="d-flex align-items-center gap-3">

                                                                        <div className="category-folder-icon">
                                                                            <i className="fa-solid fa-folder"></i>
                                                                        </div>

                                                                        <div>
                                                                            <small className="category-id">
                                                                                ID: #{student.id}
                                                                            </small>
                                                                        </div>

                                                                    </div>

                                                                </td>

                                                                <td>
                                                                    <div>
                                                                        <strong className="category-name">
                                                                            {student.full_name}
                                                                        </strong>

                                                                    </div>
                                                                </td>

                                                                <td>
                                                                    <div>
                                                                        <strong className="category-name">
                                                                            {student.email}
                                                                        </strong>

                                                                    </div>
                                                                </td>

                                                                <td>
                                                                    <div>
                                                                        <strong className="category-name">
                                                                            {student.mobile}
                                                                        </strong>

                                                                    </div>
                                                                </td>

                                                                {/* Updated */}
                                                                <td>
                                                                    <span className="category-date">
                                                                        <i className="fa-solid fa-clock-rotate-left me-2"></i>

                                                                        {student.updated_at
                                                                            ? new Date(student.updated_at).toLocaleDateString()
                                                                            : '—'}
                                                                    </span>
                                                                </td>


                                                                {/* Status */}
                                                                <td className="text-center">

                                                                    {isActive ? (

                                                                        <span className="category-active-badge">
                                                                            <i className="fa-solid fa-circle-check me-1"></i>
                                                                            Active
                                                                        </span>

                                                                    ) : (

                                                                        <span className="category-inactive-badge">
                                                                            <i className="fa-solid fa-circle-pause me-1"></i>
                                                                            Blocked
                                                                        </span>

                                                                    )}

                                                                </td>




                                                                {/* Actions */}
                                                                <td>
                                                                    {isActive ? (

                                                                        <button className='btn btn-danger me-2' onClick={() => BlockStudent(student.student_id,student.full_name)}>
                                                                            <i className="fa-solid fa-user-slash"></i> Block
                                                                        </button>

                                                                    ) : (

                                                                        <button className='btn btn-success me-2' onClick={()=>ActivateStudent(student.student_id,student.full_name)}>
                                                                            <i className="fa-solid fa-user-check"></i> Activate
                                                                        </button>

                                                                    )}

                                                                </td>

                                                            </tr>

                                                        );

                                                    })}

                                                </tbody>

                                            </table>

                                        </div>

                                    ) : (

                                        /* Empty Listing State */
                                        <div className="category-list-empty text-center">

                                            <div className="category-empty-illustration">
                                                <i className="fa-solid fa-box-open"></i>
                                            </div>

                                            <h5>No Students Found</h5>

                                        </div>

                                    )}

                                </div>


                                {/* Listing Footer */}
                                <div className="card-footer category-panel-footer d-flex align-items-center gap-2">
                                    <i className="fa-solid fa-wand-magic-sparkles text-primary"></i>
                                    <small>
                                        Every great library starts with a single shelf.
                                    </small>
                                </div>

                            </section>

                        </div>

                    </div>


                    {/* ================= PAGE FOOTER ================= */}
                    <footer className="category-page-footer mt-5 pt-4">

                        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

                            <span>
                                <i className="fa-solid fa-book-open text-primary me-2"></i>
                                Library Management System
                            </span>

                            <span>
                                Signed in as <strong>{userName}</strong>
                            </span>

                        </div>

                    </footer>

                </div>

            </main>

        </>
    )
}

export default ManageStudents
