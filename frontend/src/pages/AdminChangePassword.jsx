import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom'

const AdminChangePassword = () => {
    const [password, setPassword] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const [showPassword,setShowPassword]=useState(false)

    const [loading, setLoading] = useState(false)

    const userName = localStorage.getItem('adminUser')
    const navigate = useNavigate();

    useEffect(() => {
        if (!userName) {
            navigate('/admin-login');
        }
    }, [userName]);


    const handleSubmit = async (e) => {
        e.preventDefault()

        if (password.newPassword !== password.confirmPassword) {
            toast.error("New Password and Confirm Password do not match")
            return
        }

        setLoading(true)

        try {
            const response = await axios.put(
                'http://localhost:8000/api/changePassword/',
                {
                    username: userName,
                    currentPassword: password.currentPassword,
                    newPassword: password.newPassword
                }
            )

            if (response.status === 200) {
                toast.success(response.data.message)

                setPassword({
                    currentPassword: "",
                    newPassword: "",
                    confirmPassword: ""
                })
            }

            else {
                toast.error(response.data.message)
            }

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Something went wrong!"
            )
        } finally {
            setLoading(false)
        }
    }


    
return (
    <div className="container-fluid py-5 mt-5 bg-light min-vh-100">

        <ToastContainer
            position="top-right"
            style={{ top: '76px', zIndex: 1100 }}
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            pauseOnFocusLoss
            draggable
            pauseOnHover
        />

        <div className="container">

            <div className="row justify-content-center align-items-center">

                <div className="col-12 col-md-9 col-lg-6 col-xl-5">

                    <div className="card border-0 shadow-lg rounded-4">

                        {/* Header */}
                        <div className="card-header bg-primary text-white text-center py-4 border-0 rounded-top-4">

                            <div className="mb-3">
                                <i className="fa-solid fa-shield-halved fa-3x"></i>
                            </div>

                            <h3 className="fw-bold mb-1">
                                Change Password
                            </h3>

                            <p className="mb-0 small opacity-75">
                                Keep your administrator account secure
                            </p>

                        </div>

                        {/* Card Body */}
                        <div className="card-body p-4 p-md-5">

                            <form onSubmit={handleSubmit}>

                                {/* Current Password */}
                                <div className="mb-4">

                                    <label className="form-label fw-bold">
                                        <i className="fa-solid fa-lock text-primary me-2"></i>
                                        Current Password
                                    </label>

                                    <div className="input-group input-group-lg">

                                        <input
                                            type={showPassword.currentPassword ? "text" : "password"}
                                            className="form-control bg-light"
                                            placeholder="Enter current password"
                                            value={password.currentPassword}
                                            onChange={(e) => setPassword({
                                                ...password,
                                                currentPassword: e.target.value
                                            })}
                                            required
                                        />

                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={() => setShowPassword({
                                                ...showPassword,
                                                currentPassword: !showPassword.currentPassword
                                            })}
                                        >
                                            <i className={`fa-solid ${showPassword.currentPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                        </button>

                                    </div>

                                </div>

                                {/* New Password */}
                                <div className="mb-4">

                                    <label className="form-label fw-bold">
                                        <i className="fa-solid fa-key text-primary me-2"></i>
                                        New Password
                                    </label>

                                    <div className="input-group input-group-lg">

                                        <input
                                            type={showPassword.newPassword ? "text" : "password"}
                                            className="form-control bg-light"
                                            placeholder="Enter new password"
                                            value={password.newPassword}
                                            onChange={(e) => setPassword({
                                                ...password,
                                                newPassword: e.target.value
                                            })}
                                            minLength={6}
                                            required
                                        />

                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={() => setShowPassword({
                                                ...showPassword,
                                                newPassword: !showPassword.newPassword
                                            })}
                                        >
                                            <i className={`fa-solid ${showPassword.newPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                        </button>

                                    </div>

                                    <small className="text-muted">
                                        Minimum 6 characters required.
                                    </small>

                                </div>

                                {/* Confirm Password */}
                                <div className="mb-4">

                                    <label className="form-label fw-bold">
                                        <i className="fa-solid fa-shield-halved text-primary me-2"></i>
                                        Confirm New Password
                                    </label>

                                    <div className="input-group input-group-lg">

                                        <input
                                            type={showPassword.confirmPassword ? "text" : "password"}
                                            className="form-control bg-light"
                                            placeholder="Confirm new password"
                                            value={password.confirmPassword}
                                            onChange={(e) => setPassword({
                                                ...password,
                                                confirmPassword: e.target.value
                                            })}
                                            minLength={6}
                                            required
                                        />

                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={() => setShowPassword({
                                                ...showPassword,
                                                confirmPassword: !showPassword.confirmPassword
                                            })}
                                        >
                                            <i className={`fa-solid ${showPassword.confirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                        </button>

                                    </div>

                                </div>

                                {/* Submit Button */}
                                <div className="d-grid mt-4">

                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-lg rounded-3 fw-bold shadow-sm"
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2"></span>
                                                Changing Password...
                                            </>
                                        ) : (
                                            <>
                                                <i className="fa-solid fa-floppy-disk me-2"></i>
                                                Change Password
                                            </>
                                        )}
                                    </button>

                                </div>

                            </form>

                        </div>

                        {/* Footer */}
                        <div className="card-footer bg-white text-center py-3 border-0 rounded-bottom-4">

                            <small className="text-muted">
                                <i className="fa-solid fa-shield-halved text-success me-2"></i>
                                Your password is securely protected.
                            </small>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </div>
)

}

export default AdminChangePassword
