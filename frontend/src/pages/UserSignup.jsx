import React, { useState } from 'react'
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom'

const UserSignup = () => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState(
        {
            'username': '',
            'mobile_number': '',
            'email': '',
            'password': '',
            'confirm_password': ''
        })

    const [passwordIcon, setPasswordIcon] = useState(false)
    const [confirmpasswordIcon, confirmsetPasswordIcon] = useState(false)

    const [loading, setLoading] = useState(false)


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirm_password) {
            toast.error("Password and Confirm Password do not match");
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(
                'http://localhost:8000/api/userSignup/',
                {
                    username: formData.username,
                    mobile: formData.mobile_number,
                    email: formData.email,
                    password: formData.password
                }
            );

            if (response.status === 201) {
                toast.success(response.data.message);

                localStorage.setItem('userId', response.data.student_id);

                // setTimeout(() => {
                //     navigate('/user-login');
                // }, 2000);
            }

        } catch (error) {
            console.error('Signup error:', error);

            toast.error(
                error.response?.data?.message || "Something went wrong"
            );

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="container-fluid py-5 mt-5 bg-light min-vh-100">

            <div className="container">

                <div className="row justify-content-center">

                    <div className="col-12 col-md-9 col-lg-10">

                        <div className="card border-0 shadow-lg rounded-4 overflow-hidden">

                            {/* Header */}
                            <div className="text-center text-white py-4"
                                style={{
                                    background: "linear-gradient(135deg, #2563eb, #7c3aed)"
                                }}>

                                <i className="fa-solid fa-user-plus fa-3x mb-3"></i>

                                <h3 className="fw-bold mb-1">Create Account</h3>

                                <p className="mb-0 opacity-75">
                                    Sign up to get started with us
                                </p>

                            </div>

                            {/* Form Body */}
                            <div className="card-body p-4 p-md-5">

                                <form className="row gy-4" onSubmit={handleSubmit}>

                                    {/* Full Name */}
                                    <div className="col-12 col-lg-6">

                                        <label className="form-label fw-semibold">
                                            Full Name
                                        </label>

                                        <div className="input-group input-group-lg">

                                            <span className="input-group-text bg-white">
                                                <i className="fa-solid fa-user text-primary"></i>
                                            </span>

                                            <input
                                                type="text"
                                                value={formData.username}
                                                className="form-control"
                                                placeholder="Enter your full name"
                                                required
                                                onChange={(e) => setFormData({
                                                    ...formData,
                                                    ['username']: e.target.value
                                                })}
                                            />

                                        </div>
                                    </div>

                                    {/* Mobile */}
                                    <div className="col-12 col-lg-6">

                                        <label className="form-label fw-semibold">
                                            Mobile Number
                                        </label>

                                        <div className="input-group input-group-lg">

                                            <span className="input-group-text bg-white">
                                                <i className="fa-solid fa-mobile-screen-button text-primary"></i>
                                            </span>

                                            <input
                                                type="tel"
                                                value={formData.mobile_number}
                                                className="form-control"
                                                placeholder="Enter mobile number"
                                                required
                                                minLength={10}
                                                maxLength={10}
                                                onChange={(e) => setFormData({
                                                    ...formData,
                                                    ['mobile_number']: e.target.value
                                                })}
                                            />

                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div className="col-12 col-lg-6">

                                        <label className="form-label fw-semibold">
                                            Email Address
                                        </label>

                                        <div className="input-group input-group-lg">

                                            <span className="input-group-text bg-white">
                                                <i className="fa-solid fa-envelope text-primary"></i>
                                            </span>

                                            <input
                                                type="email"
                                                value={formData.email}
                                                className="form-control"
                                                placeholder="Enter email address"
                                                required
                                                onChange={(e) => setFormData({
                                                    ...formData,
                                                    ['email']: e.target.value
                                                })}
                                            />

                                        </div>
                                    </div>

                                    {/* Password */}
                                    <div className="col-12 col-lg-6">

                                        <label className="form-label fw-semibold">
                                            Password
                                        </label>

                                        <div className="input-group input-group-lg">

                                            <span className="input-group-text bg-white">
                                                <i className="fa-solid fa-key text-primary"></i>
                                            </span>

                                            <input
                                                type={passwordIcon ? 'text' : 'password'}
                                                value={formData.password}
                                                className="form-control"
                                                placeholder="Enter password"
                                                required
                                                onChange={(e) => setFormData({
                                                    ...formData,
                                                    ['password']: e.target.value
                                                })}
                                            />

                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary"
                                                onClick={(e) => setPasswordIcon(!passwordIcon)}
                                            >
                                                <i className={`fa-solid ${passwordIcon ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                            </button>

                                        </div>
                                    </div>

                                    {/* Confirm Password */}
                                    <div className="col-12 col-lg-6">

                                        <label className="form-label fw-semibold">
                                            Confirm Password
                                        </label>

                                        <div className="input-group input-group-lg">

                                            <span className="input-group-text bg-white">
                                                <i className="fa-solid fa-lock text-primary"></i>
                                            </span>

                                            <input
                                                type={confirmpasswordIcon ? 'text' : 'password'}
                                                value={formData.confirm_password}
                                                className="form-control"
                                                placeholder="Confirm password"
                                                required
                                                onChange={(e) => setFormData({
                                                    ...formData,
                                                    ['confirm_password']: e.target.value
                                                })}
                                            />

                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary"
                                                onClick={(e) => confirmsetPasswordIcon(!confirmpasswordIcon)}
                                            >
                                                <i className={`fa-solid ${confirmpasswordIcon ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                            </button>

                                        </div>
                                    </div>

                                    {/* Signup Button */}
                                    <div className="col-12 mt-4">

                                        <button
                                            type="submit"
                                            className="btn btn-primary btn-lg w-100 rounded-3 fw-bold shadow-sm py-3"
                                            disabled={loading}
                                            style={{
                                                background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                                                border: "none"
                                            }}
                                        >

                                            {loading ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                                    Registering...
                                                </>
                                            ) : (
                                                <>
                                                    Signup
                                                    <i className="fa-solid fa-arrow-right ms-2"></i>
                                                </>
                                            )}

                                        </button>

                                    </div>

                                    {/* Footer */}
                                    <div className="col-12 text-center">

                                        <small className="text-muted">
                                            <i className="fa-solid fa-shield-halved text-success me-1"></i>
                                            Your information is safe and secure.
                                        </small>

                                    </div>

                                </form>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    )
}

export default UserSignup
