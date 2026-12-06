import React, { useState } from 'react'
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom'

const UserLogin = () => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState(
        {
            'email_studentId': '',
            'password': ''
        })

    const [passwordIcon, setPasswordIcon] = useState(false)

    const [loading, setLoading] = useState(false)


    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await axios.post(
                'http://localhost:8000/api/userLogin/',
                {
                    email_studentid: formData.email_studentId,
                    password: formData.password
                }
            );

            if (response.status === 200) {
                toast.success(response.data.message);
                localStorage.setItem('studentId',response.data.student_id);
                localStorage.setItem('Studentname',response.data.name)
                setTimeout(()=>{
                   navigate('/user/dashboard')
                },2000)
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
            <ToastContainer />
            <div className="container">

                <div className="row justify-content-center">

                    <div className="col-12 col-md-8 col-lg-6">

                        <div className="card border-0 shadow-lg rounded-4 overflow-hidden">

                            {/* Header */}
                            <div className="text-center text-white py-4"
                                style={{
                                    background: "linear-gradient(135deg, #2563eb, #7c3aed)"
                                }}>

                                <i className="fa-solid fa-user-plus fa-3x mb-3"></i>

                                <h3 className="fw-bold mb-1">Login to your Account</h3>

                                <p className="mb-0 opacity-75">
                                    Login to get started with us
                                </p>

                            </div>

                            {/* Form Body */}
                            <div className="card-body p-4 p-md-5">

                                <form className="row gy-4" onSubmit={handleSubmit}>

                                    {/* Email student id */}
                                    <div className="col-12 ">

                                        <label className="form-label fw-semibold">
                                            Email or Student Id
                                        </label>

                                        <div className="input-group input-group-lg">

                                            <span className="input-group-text bg-white">
                                                <i className="fa-solid fa-envelope text-primary"></i>
                                            </span>

                                            <input
                                                type="text"
                                                value={formData.email_studentId}
                                                className="form-control"
                                                placeholder="Enter email or Student Id"
                                                required
                                                onChange={(e) => setFormData({
                                                    ...formData,
                                                    ['email_studentId']: e.target.value
                                                })}
                                            />

                                        </div>
                                    </div>

                                    {/* Password */}
                                    <div className="col-12">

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

                                    {/* Login Button */}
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
                                                    Authorizing...
                                                </>
                                            ) : (
                                                <>
                                                    Login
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

export default UserLogin
