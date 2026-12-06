import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom'
import './StudentPasswordChange.css'

const StudentChangePassword = () => {
    const navigate = useNavigate()
    const student = localStorage.getItem('studentId')
    const Studentname = localStorage.getItem('Studentname')
    useEffect(() => {
        if (!student) {
            navigate('/user-login')
        }

    }, [student])

    const [loading, setLoading] = useState(false)
    const [password, setPassword] = useState({
        current_password:'',
        new_password: '',
        confirm_password: '',
    })

    const [currentPasswordEye, setCurrentPasswordEye] = useState(false)
    const [newPasswordEye, setnewPasswordEye] = useState(false)
    const [confirmPasswordEye, setconfirmPasswordEye] = useState(false)

    const ChangePassword = async () => {
        if (password.new_password !== password.confirm_password) {
            toast.error("Password and confirm password do not match!")
            return
        }

        setLoading(true)
        try {
            const response = await axios.put(`http://localhost:8000/api/user_change_password/${student}/`, password)

            if (response.status === 200) {
                toast.success("Password changed successfully!")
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

        <div className="container-fluid py-5 mt-5 change-password-page">
            <ToastContainer />

            <div className="container">
                <div className="row justify-content-center align-items-center">

                    <div className="col-12 col-md-8 col-lg-5">

                        <div className="password-card">

                            {/* Header Icon */}
                            <div className="text-center mb-4">
                                <div className="password-icon">
                                    <i className="fas fa-lock"></i>
                                </div>

                                <h3 className="fw-bold mt-3">
                                    Change Password
                                </h3>

                                <p className="text-muted mb-0">
                                    Create a strong password to protect your account.
                                </p>
                            </div>

                            <form onSubmit={(e) => {
                                e.preventDefault()
                                ChangePassword()
                            }}>

                                {/* Current Password */}
                                <div className="mb-4">
                                    <label htmlFor="current_password" className="form-label fw-semibold">
                                        Current Password
                                    </label>

                                    <div className="input-group password-input">
                                        <span className="input-group-text">
                                            <i className="fas fa-lock"></i>
                                        </span>

                                        <input
                                            type={currentPasswordEye ? "text" : "password"}
                                            className="form-control"
                                            id="current_password"
                                            name="current_password"
                                            placeholder="Enter current password"
                                            value={password.current_password}
                                            onChange={(e) => setPassword({
                                                ...password,
                                                current_password: e.target.value
                                            })}
                                            required
                                        />

                                        <button
                                            type="button"
                                            className="input-group-text password-eye"
                                            onClick={() => setCurrentPasswordEye(!currentPasswordEye)}
                                        >
                                            <i className={`fas ${currentPasswordEye ? "fa-eye-slash" : "fa-eye"}`}></i>
                                        </button>
                                    </div>
                                </div>

                                {/* New Password */}
                                <div className="mb-4">
                                    <label htmlFor="new_password" className="form-label fw-semibold">
                                        New Password
                                    </label>

                                    <div className="input-group password-input">
                                        <span className="input-group-text">
                                            <i className="fas fa-lock"></i>
                                        </span>

                                        <input
                                            type={newPasswordEye ? "text" : "password"}
                                            className="form-control"
                                            id="new_password"
                                            name="new_password"
                                            placeholder="Enter new password"
                                            value={password.new_password}
                                            onChange={(e) => setPassword({
                                                ...password,
                                                new_password: e.target.value
                                            })}
                                            required
                                        />

                                        <button
                                            type="button"
                                            className="input-group-text password-eye"
                                            onClick={() => setnewPasswordEye(!newPasswordEye)}
                                        >
                                            <i className={`fas ${newPasswordEye ? "fa-eye-slash" : "fa-eye"}`}></i>
                                        </button>
                                    </div>
                                </div>

                                {/* Confirm Password */}
                                <div className="mb-4">
                                    <label htmlFor="confirm_password" className="form-label fw-semibold">
                                        Confirm New Password
                                    </label>

                                    <div className="input-group password-input">
                                        <span className="input-group-text">
                                            <i className="fas fa-shield-alt"></i>
                                        </span>

                                        <input
                                            type={confirmPasswordEye ? "text" : "password"}
                                            className="form-control"
                                            id="confirm_password"
                                            name="confirm_password"
                                            placeholder="Confirm your password"
                                            value={password.confirm_password}
                                            onChange={(e) => setPassword({
                                                ...password,
                                                confirm_password: e.target.value
                                            })}
                                            required
                                        />

                                        <button
                                            type="button"
                                            className="input-group-text password-eye"
                                            onClick={() => setconfirmPasswordEye(!confirmPasswordEye)}
                                        >
                                            <i className={`fas ${confirmPasswordEye ? "fa-eye-slash" : "fa-eye"}`}></i>
                                        </button>
                                    </div>
                                </div>

                                {/* Security Note */}
                                <div className="password-security-note mb-4">
                                    <i className="fas fa-info-circle me-2"></i>
                                    Choose a strong password that is difficult to guess.
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="btn change-password-btn w-100"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                            Changing Password...
                                        </>
                                    ) : (
                                        <>
                                            <i className="fas fa-key me-2"></i>
                                            Update Password
                                        </>
                                    )}
                                </button>

                            </form>

                            <div className="text-center mt-4">
                                <small className="text-muted">
                                    <i className="fas fa-shield-alt me-1"></i>
                                    Your account security matters to us.
                                </small>
                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </div>

    )
}


export default StudentChangePassword
