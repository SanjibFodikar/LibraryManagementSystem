import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom'

const StudentProfile = () => {
    const navigate = useNavigate()
    const student = localStorage.getItem('studentId')
    console.log(student)
    const Studentname = localStorage.getItem('Studentname')
    useEffect(() => {
        if (!student) {
            navigate('/user-login')
        }
        fetchProfile()
    }, [student])

    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [profile, setProfile] = useState({
        studentId: '',
        full_name: '',
        email: '',
        mobile: ''
    })
    const fetchProfile = async () => {
        setLoading(false)
        try {
            const response = await axios.get(`http://localhost:8000/api/user_profile/${student}/`)

            if (response.status === 200) {
                console.log(response.data)
                setProfile({
                    studentId: response.data.student_id,
                    full_name: response.data.full_name,
                    email: response.data.email,
                    mobile: response.data.mobile
                })
            }

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Something went wrong!"
            )
        }
        finally {
            setLoading(true)
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setProfile((prevProfile) => ({
            ...prevProfile,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSaving(true)
        try {
            const response = await axios.put(`http://localhost:8000/api/user_profile/update/`, profile)
            if (response.status === 200) {
                toast.success("Profile updated successfully!")
                console.log(response.data)
                localStorage.setItem('Studentname', response.data.data.full_name)
                fetchProfile()
            }
            
        } catch (error) {  
            toast.error(
                error.response?.data?.message || "Something went wrong!"
            )
        }
        finally {
            setSaving(false)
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
                            <i className="fas fa-user me-2"></i>
                            {Studentname}'s Profile
                        </h4>

                        <p className="text-secondary">
                            Manage your profile information and settings.
                        </p>
                    </div>
                </div>


                {/* Dashboard Book Catalogue */}
                <div className="row g-4">


                    {loading ? (
                        <div className="container py-4">
                            <div className="row justify-content-center">
                                <div className="col-12 col-lg-8 col-xl-7">

                                    <div className="card border-0 shadow-lg rounded-4 overflow-hidden">

                                        {/* Header */}
                                        <div className="p-4 text-white"
                                            style={{
                                                background: "linear-gradient(120deg, #2563eb, #6366f1)"
                                            }}>
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="bg-white bg-opacity-25 rounded-circle p-3">
                                                    <i className="fa-solid fa-user-pen fs-3"></i>
                                                </div>
                                                <div>
                                                    <h4 className="fw-bold mb-1">My Profile</h4>
                                                    <p className="mb-0 opacity-75 small">
                                                        Manage and update your personal information
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Form Body */}
                                        <div className="card-body p-4 p-md-5">

                                            <div className="mb-4">
                                                <h5 className="fw-bold text-dark mb-1">
                                                    Personal Information
                                                </h5>
                                                <p className="text-muted small">
                                                    Update your details below
                                                </p>
                                            </div>

                                            <form onSubmit={handleSubmit}>

                                                {/* Student ID */}
                                                <div className="mb-4">
                                                    <label htmlFor="studentId"
                                                        className="form-label fw-semibold">
                                                        <i className="fa-solid fa-id-card me-2 text-primary"></i>
                                                        Student ID
                                                    </label>
                                                    <input
                                                        type="text"
                                                        readOnly
                                                        className="form-control form-control-lg bg-light"
                                                        id="studentId"
                                                        name="studentId"
                                                        value={profile.studentId}
                                                    />
                                                    <small className="text-muted">
                                                        Your student ID cannot be changed.
                                                    </small>
                                                </div>

                                                {/* Name */}
                                                <div className="mb-4">
                                                    <label htmlFor="name"
                                                        className="form-label fw-semibold">
                                                        <i className="fa-solid fa-user me-2 text-primary"></i>
                                                        Full Name
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control form-control-lg"
                                                        id="name"
                                                        name="full_name"
                                                        value={profile.full_name}
                                                        onChange={handleChange}
                                                        placeholder="Enter your full name"
                                                        required
                                                    />
                                                </div>

                                                {/* Email */}
                                                <div className="mb-4">
                                                    <label htmlFor="email"
                                                        className="form-label fw-semibold">
                                                        <i className="fa-solid fa-envelope me-2 text-primary"></i>
                                                        Email Address
                                                    </label>
                                                    <input
                                                        type="email"
                                                        readOnly
                                                        className="form-control form-control-lg bg-light"
                                                        id="email"
                                                        name="email"
                                                        value={profile.email}
                                                        placeholder="Your email address"
                                                        required
                                                    />
                                                    <small className="text-muted">
                                                        Your registered email cannot be changed.
                                                    </small>
                                                </div>

                                                {/* Mobile */}
                                                <div className="mb-4">
                                                    <label htmlFor="mobile"
                                                        className="form-label fw-semibold">
                                                        <i className="fa-solid fa-phone me-2 text-primary"></i>
                                                        Mobile Number
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control form-control-lg"
                                                        id="mobile"
                                                        name="mobile"
                                                        value={profile.mobile}
                                                        onChange={handleChange}
                                                        placeholder="Enter your mobile number"
                                                        maxLength={10}
                                                        minLength={10}
                                                        required
                                                    />
                                                </div>

                                                {/* Buttons */}
                                                <div className="d-flex flex-column flex-sm-row gap-3 mt-4">
                                                    <button
                                                        type="submit"
                                                        className="btn btn-primary btn-lg px-4 rounded-3 flex-grow-1"
                                                        disabled={saving}
                                                    >
                                                        {saving ? (
                                                            <>
                                                                <span className="spinner-border spinner-border-sm me-2"></span>
                                                                Saving...
                                                            </>
                                                        ) : (
                                                            <>
                                                                <i className="fa-solid fa-floppy-disk me-2"></i>
                                                                Save Changes
                                                            </>
                                                        )}
                                                    </button>

                                                    <button
                                                        type="reset"
                                                        className="btn btn-outline-secondary btn-lg px-4 rounded-3"
                                                        onClick={() => window.location.reload()}
                                                    >
                                                        <i className="fa-solid fa-rotate-left me-2"></i>
                                                        Reset
                                                    </button>
                                                </div>

                                            </form>
                                        </div>
                                    </div>

                                    <div className="text-center mt-3">
                                        <small className="text-muted">
                                            <i className="fa-solid fa-shield-halved me-1"></i>
                                            Your personal information is kept secure.
                                        </small>
                                    </div>

                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="col-12 text-center py-5">
                            <div className="spinner-border text-primary"></div>
                            <p className="mt-2 text-muted">Loading Profile...</p>
                        </div>
                    )}


                </div>

            </div>
        </div>
    )
}

export default StudentProfile
