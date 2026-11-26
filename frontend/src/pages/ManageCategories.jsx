import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom'
import './ManageCategories.css'
const ManageCategories = () => {

    const userName = localStorage.getItem('adminUser')
    const [EditId, setEditId] = useState(null);
    const [Editname, setEditName] = useState('');
    const [status, setStatus] = useState('1');
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (!userName) {
            navigate('/admin-login');
        } else {
            fetchCategories();
        }
    }, [userName]);

    const fetchCategories = async () => {
        setLoading(true)
        try {
            const response = await axios.get('http://localhost:8000/api/fetchCategories/');
            setCategories(response.data);
        }
        catch (error) {
            console.error('Error fetching categories:', error);
        }
        finally {
            setLoading(false)
        }
    }

    const startEdit = (cat) => {
        setEditId(cat.id)
        setEditName(cat.name)
        setStatus(cat.is_active ? "1" : "0")
    }

    const calcelEdit = () => {
        setEditId(null)
        setEditName("")
        setStatus("1")
    }

    const handleDelete =async (id) => {
        if (window.confirm("Are you sure to delete category")) {
            try {
                const response = await axios.delete(`http://localhost:8000/api/deleteCategory/${id}/`);
                if (response.status === 200) {
                    toast.success(response.data.message);
                    fetchCategories();
                } else {
                    toast.error(response.data.message);
                }
            }
            catch (error) {
                 console.error('Error adding category:', error);
                 toast.error('An error occurred while deleting the category.');
            }
        }
    }

    const handleUpdate = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const response = await axios.put(`http://localhost:8000/api/updateCategory/${EditId}/`, {
                name: Editname,
                status: status
            });
            if (response.status === 200) {
                toast.success(response.data.message);
                calcelEdit()
                fetchCategories();
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.error('Error adding category:', error);
            toast.error('An error occurred while updating the category.');
        } finally {
            setSaving(false);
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
                            <h1 className="category-main-title">
                                Make room for <span>every story.</span>
                            </h1>

                            <p className="category-main-description">
                                Organize your library with thoughtful categories,
                                manage availability and keep every collection in its place.
                            </p>
                        </div>

                        <div className="col-lg-4 text-lg-end">

                            <div className="category-total-box">
                                <div className="category-total-icon">
                                    <i className="fa-solid fa-layer-group"></i>
                                </div>

                                <div className="text-start">
                                    <small>Total Categories</small>
                                    <h3>{categories.length}</h3>
                                </div>
                            </div>

                        </div>

                    </div>
                </header>


                {/* ================= MAIN CONTENT ================= */}
                <div className="row g-4 align-items-start">

                    {/* ================= CATEGORY FORM ================= */}
                    <div className="col-12 col-xl-4">

                        <section className="card category-panel h-100">

                            <div className="card-header category-form-header">

                                <div className="d-flex align-items-center gap-3">

                                    <div className="category-header-icon">
                                        <i className="fa-solid fa-folder-plus"></i>
                                    </div>

                                    <div>
                                        <span className="category-section-label">
                                            01 / NEW COLLECTION
                                        </span>

                                        <h4>
                                            {EditId ? 'Update Category' : 'Edit Category'}
                                        </h4>

                                        <small>
                                            Manage your book categories
                                        </small>
                                    </div>

                                </div>

                            </div>


                            <div className="card-body p-4">

                                {EditId ? (

                                    <form onSubmit={handleUpdate}>

                                        {/* Category Name */}
                                        <div className="mb-4">

                                            <label htmlFor="name" className="form-label fw-bold">
                                                <i className="fa-solid fa-tag text-primary me-2"></i>
                                                Category Name
                                            </label>

                                            <input
                                                type="text"
                                                id="name"
                                                className="form-control form-control-lg category-input"
                                                value={Editname}
                                                onChange={(e) => setEditName(e.target.value)}
                                                placeholder="e.g. Modern Fiction"
                                                maxLength="100"
                                                required
                                            />

                                            <div className="form-text">
                                                Enter a meaningful category name.
                                            </div>

                                        </div>


                                        {/* Availability */}
                                        <fieldset className="mb-4">

                                            <legend className="category-legend">
                                                <i className="fa-solid fa-toggle-on text-primary me-2"></i>
                                                Category Availability
                                            </legend>

                                            <p className="text-muted small mb-3">
                                                Choose whether this category is available.
                                            </p>

                                            <div className="d-grid gap-3">

                                                {/* Active */}
                                                <label className={`category-status-card ${status === '1' ? 'active-status' : ''}`}>

                                                    <input
                                                        type="radio"
                                                        className="form-check-input"
                                                        name="status"
                                                        value="1"
                                                        checked={status === '1'}
                                                        onChange={(e) => setStatus(e.target.value)}
                                                    />

                                                    <span className="category-status-icon active-icon">
                                                        <i className="fa-solid fa-circle-check"></i>
                                                    </span>

                                                    <span className="category-status-content">
                                                        <strong>Active</strong>
                                                        <small>Available in your catalog</small>
                                                    </span>

                                                    <span className="category-status-check">
                                                        <i className="fa-solid fa-check"></i>
                                                    </span>

                                                </label>


                                                {/* Inactive */}
                                                <label className={`category-status-card ${status === '0' ? 'inactive-status' : ''}`}>

                                                    <input
                                                        type="radio"
                                                        className="form-check-input"
                                                        name="status"
                                                        value="0"
                                                        checked={status === '0'}
                                                        onChange={(e) => setStatus(e.target.value)}
                                                    />

                                                    <span className="category-status-icon inactive-icon">
                                                        <i className="fa-solid fa-circle-pause"></i>
                                                    </span>

                                                    <span className="category-status-content">
                                                        <strong>Inactive</strong>
                                                        <small>Currently unavailable</small>
                                                    </span>

                                                    <span className="category-status-check">
                                                        <i className="fa-solid fa-check"></i>
                                                    </span>

                                                </label>

                                            </div>

                                        </fieldset>


                                        {/* Action Buttons */}
                                        <div className="d-grid gap-2">

                                            <button
                                                type="submit"
                                                className="btn btn-primary btn-lg category-update-btn"
                                                disabled={saving}
                                            >

                                                {saving ? (
                                                    <>
                                                        <span className="spinner-border spinner-border-sm me-2"></span>
                                                        Updating Category...
                                                    </>
                                                ) : (
                                                    <>
                                                        <i className="fa-solid fa-floppy-disk me-2"></i>
                                                        Update Category
                                                        <i className="fa-solid fa-arrow-right ms-2"></i>
                                                    </>
                                                )}

                                            </button>


                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary btn-lg category-cancel-btn"
                                                onClick={calcelEdit}
                                            >
                                                <i className="fa-solid fa-xmark me-2"></i>
                                                Cancel Editing
                                            </button>

                                        </div>

                                    </form>

                                ) : (

                                    /* Empty State */
                                    <div className="category-form-empty text-center">

                                        <div className="category-empty-illustration">
                                            <i className="fa-solid fa-folder-open"></i>
                                        </div>

                                        <h5>No Category Selected</h5>

                                        <p>
                                            Select a category from the listing
                                            to edit its details and availability.
                                        </p>

                                        <span className="badge rounded-pill bg-primary-subtle text-primary px-3 py-2">
                                            <i className="fa-solid fa-arrow-right me-2"></i>
                                            Select Edit to Continue
                                        </span>

                                    </div>

                                )}

                            </div>


                            <div className="card-footer category-panel-footer">
                                <i className="fa-solid fa-circle-info text-primary me-2"></i>
                                <small>
                                    You can change category availability at any time.
                                </small>
                            </div>

                        </section>

                    </div>


                    {/* ================= CATEGORY LISTING ================= */}
                    <div className="col-12 col-xl-8">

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
                                        {categories.length} Total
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
                                            A complete overview of your book categories.
                                        </p>
                                    </div>

                                    <span className="badge bg-light text-dark border rounded-pill px-3 py-2">
                                        <i className="fa-solid fa-list text-primary me-2"></i>
                                        {categories.length} Records
                                    </span>

                                </div>


                                {categories.length > 0 ? (

                                    <div className="table-responsive category-table-wrapper">

                                        <table className="table table-hover align-middle category-table mb-0">

                                            <thead>
                                                <tr>
                                                    <th>#</th>
                                                    <th>Category Details</th>
                                                    <th className="text-center">Status</th>
                                                    <th>Created</th>
                                                    <th>Updated</th>
                                                    <th className="text-center">Actions</th>
                                                </tr>
                                            </thead>

                                            <tbody>

                                                {categories.map((category, index) => {

                                                    const isActive = category.is_active === true;

                                                    return (

                                                        <tr key={category.id}>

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
                                                                        <strong className="category-name">
                                                                            {category.name}
                                                                        </strong>

                                                                        <small className="category-id">
                                                                            ID: #{category.id}
                                                                        </small>
                                                                    </div>

                                                                </div>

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
                                                                        Inactive
                                                                    </span>

                                                                )}

                                                            </td>


                                                            {/* Created */}
                                                            <td>
                                                                <span className="category-date">
                                                                    <i className="fa-regular fa-calendar me-2"></i>

                                                                    {category.created_at
                                                                        ? new Date(category.created_at).toLocaleDateString()
                                                                        : '—'}
                                                                </span>
                                                            </td>


                                                            {/* Updated */}
                                                            <td>
                                                                <span className="category-date">
                                                                    <i className="fa-solid fa-clock-rotate-left me-2"></i>

                                                                    {category.updated_at
                                                                        ? new Date(category.updated_at).toLocaleDateString()
                                                                        : '—'}
                                                                </span>
                                                            </td>


                                                            {/* Actions */}
                                                            <td>

                                                                <div className="d-flex justify-content-center gap-2">

                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-sm btn-outline-primary category-action-btn"
                                                                        onClick={() => startEdit(category)}
                                                                        title="Edit Category"
                                                                    >
                                                                        <i className="fa-solid fa-pen-to-square"></i>
                                                                    </button>

                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-sm btn-outline-danger category-action-btn"
                                                                        onClick={() => handleDelete(category.id)}
                                                                        title="Delete Category"
                                                                    >
                                                                        <i className="fa-solid fa-trash-can"></i>
                                                                    </button>

                                                                </div>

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

                                        <h5>No Categories Found</h5>

                                        <p>
                                            Your library is looking a little empty.
                                            Create your first category to start organizing your books.
                                        </p>

                                        <span className="badge rounded-pill bg-primary-subtle text-primary px-3 py-2">
                                            <i className="fa-solid fa-bookmark me-2"></i>
                                            Your library starts here
                                        </span>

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

export default ManageCategories
