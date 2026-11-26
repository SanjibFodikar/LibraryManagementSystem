import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import './ManageAuthor.css'
const API_URL = 'http://localhost:8000/api'

const ManageAuthor = () => {
    const userName = localStorage.getItem('adminUser')
    const navigate = useNavigate()
    const [authors, setAuthors] = useState([])
    const [editId, setEditId] = useState(null)
    const [editName, setEditName] = useState('')
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        if (!userName) {
            navigate('/admin-login')
            return
        }
        fetchAuthors()
    }, [navigate, userName])

    const fetchAuthors = async () => {
        setLoading(true)
        try {
            const response = await axios.get(`${API_URL}/fetchAuthors/`)
            setAuthors(response.data)
        } catch (error) {
            console.error('Error fetching authors:', error)
            toast.error(error.response?.data?.error || 'Unable to load authors.')
        } finally {
            setLoading(false)
        }
    }

    const startEdit = (author) => {
        setEditId(author.id)
        setEditName(author.name)
    }

    const cancelEdit = () => {
        setEditId(null)
        setEditName('')
    }

    const handleUpdate = async (event) => {
        event.preventDefault()
        const name = editName.trim()
        if (!name) {
            toast.error('Author name is required.')
            return
        }

        setSaving(true)
        try {
            const response = await axios.put(`${API_URL}/updateAuthor/${editId}/`, { name })
            toast.success(response.data.message)
            cancelEdit()
            await fetchAuthors()
        } catch (error) {
            console.error('Error updating author:', error)
            toast.error(error.response?.data?.error || 'Unable to update the author.')
        } finally {
            setSaving(false)
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this author?')) {
            return
        }

        try {
            const response = await axios.delete(`${API_URL}/deleteAuthor/${id}/`)
            toast.success(response.data.message)
            if (editId === id) {
                cancelEdit()
            }
            await fetchAuthors()
        } catch (error) {
            console.error('Error deleting author:', error)
            toast.error(error.response?.data?.error || 'Unable to delete the author.')
        }
    }

    return (
        <>
       
        <main className="library-category-page author-management-page">
            <ToastContainer
                position="top-right"
                style={{ top: '76px', zIndex: 1100 }}
                autoClose={3000}
            />

            <div className="container mt-4 px-3 px-lg-5 py-5">
                <header className="category-page-header mb-5">
                    <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                        <span className="badge rounded-pill bg-primary-subtle text-primary px-3 py-2">
                            <i className="fa-solid fa-feather-pointed me-2"></i>
                            LIBRARY CONTRIBUTORS
                        </span>
                        <span className="badge rounded-pill bg-success-subtle text-success px-3 py-2">
                            <i className="fa-solid fa-shield-halved me-1"></i>
                            Management Panel
                        </span>
                    </div>

                    <div className="row align-items-end g-4">
                        <div className="col-lg-8">
                            <h1 className="category-main-title">
                                Celebrate the <span>storytellers.</span>
                            </h1>
                            <p className="category-main-description">
                                Review, update, and remove authors from your library collection.
                            </p>
                        </div>
                        <div className="col-lg-4 text-lg-end">
                            <div className="category-total-box">
                                <div className="category-total-icon">
                                    <i className="fa-solid fa-users"></i>
                                </div>
                                <div className="text-start">
                                    <small>Total Authors</small>
                                    <h3>{authors.length}</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="row g-4 align-items-start">
                    <div className="col-12 col-xl-4">
                        <section className="card category-panel h-100" aria-labelledby="edit-author-title">
                            <div className="card-header category-form-header">
                                <div className="d-flex align-items-center gap-3">
                                    <div className="category-header-icon">
                                        <i className="fa-solid fa-user-pen"></i>
                                    </div>
                                    <div>
                                        <span className="category-section-label">01 / AUTHOR DETAILS</span>
                                        <h4 id="edit-author-title">
                                            {editId ? 'Update Author' : 'Edit Author'}
                                        </h4>
                                        <small>Manage an existing contributor</small>
                                    </div>
                                </div>
                            </div>

                            <div className="card-body p-4">
                                {editId ? (
                                    <form onSubmit={handleUpdate}>
                                        <div className="mb-4">
                                            <label htmlFor="author-name" className="form-label fw-bold">
                                                <i className="fa-solid fa-signature text-primary me-2"></i>
                                                Author Name
                                            </label>
                                            <input
                                                type="text"
                                                id="author-name"
                                                className="form-control form-control-lg category-input"
                                                value={editName}
                                                onChange={(event) => setEditName(event.target.value)}
                                                placeholder="e.g. Maya Angelou"
                                                maxLength="100"
                                                autoComplete="name"
                                                required
                                            />
                                            <div className="form-text">Enter the author&apos;s full name.</div>
                                        </div>

                                        <div className="d-grid gap-2">
                                            <button
                                                type="submit"
                                                className="btn btn-primary btn-lg category-update-btn"
                                                disabled={saving}
                                            >
                                                {saving ? (
                                                    <>
                                                        <span className="spinner-border spinner-border-sm me-2"></span>
                                                        Updating Author...
                                                    </>
                                                ) : (
                                                    <>
                                                        <i className="fa-solid fa-floppy-disk me-2"></i>
                                                        Update Author
                                                        <i className="fa-solid fa-arrow-right ms-2"></i>
                                                    </>
                                                )}
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary btn-lg category-cancel-btn"
                                                onClick={cancelEdit}
                                                disabled={saving}
                                            >
                                                <i className="fa-solid fa-xmark me-2"></i>
                                                Cancel Editing
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <div className="category-form-empty text-center">
                                        <div className="category-empty-illustration">
                                            <i className="fa-solid fa-user-pen"></i>
                                        </div>
                                        <h5>No Author Selected</h5>
                                        <p>Select an author from the listing to edit their name.</p>
                                        <span className="badge rounded-pill bg-primary-subtle text-primary px-3 py-2">
                                            <i className="fa-solid fa-arrow-right me-2"></i>
                                            Select Edit to Continue
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="card-footer category-panel-footer">
                                <i className="fa-solid fa-circle-info text-primary me-2"></i>
                                <small>Changes update this author across the library.</small>
                            </div>
                        </section>
                    </div>

                    <div className="col-12 col-xl-8">
                        <section className="card category-panel" aria-labelledby="author-list-title">
                            <div className="card-header category-list-header">
                                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="category-header-icon">
                                            <i className="fa-solid fa-users"></i>
                                        </div>
                                        <div>
                                            <span className="category-section-label">02 / YOUR LIBRARY</span>
                                            <h4 id="author-list-title">Author Listing</h4>
                                            <small>Manage your existing contributors</small>
                                        </div>
                                    </div>
                                    <span className="category-total-badge">
                                        <i className="fa-solid fa-user me-2"></i>
                                        {authors.length} Total
                                    </span>
                                </div>
                            </div>

                            <div className="card-body p-3 p-md-4">
                                {loading ? (
                                    <div className="category-list-empty text-center" role="status">
                                        <span className="spinner-border text-primary" aria-hidden="true"></span>
                                        <p className="mt-3 mb-0">Loading authors...</p>
                                    </div>
                                ) : authors.length > 0 ? (
                                    <div className="table-responsive category-table-wrapper">
                                        <table className="table table-hover align-middle category-table mb-0">
                                            <thead>
                                                <tr>
                                                    <th>#</th>
                                                    <th>Author Details</th>
                                                    <th>Created</th>
                                                    <th>Updated</th>
                                                    <th className="text-center">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {authors.map((author, index) => (
                                                    <tr key={author.id}>
                                                        <td>
                                                            <span className="category-index">
                                                                {String(index + 1).padStart(2, '0')}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <div className="d-flex align-items-center gap-3">
                                                                <div className="category-folder-icon">
                                                                    <i className="fa-solid fa-user"></i>
                                                                </div>
                                                                <div>
                                                                    <strong className="category-name">{author.name}</strong>
                                                                    <small className="category-id d-block">ID: #{author.id}</small>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <span className="category-date">
                                                                <i className="fa-regular fa-calendar me-2"></i>
                                                                {author.created_at
                                                                    ? new Date(author.created_at).toLocaleDateString()
                                                                    : '—'}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <span className="category-date">
                                                                <i className="fa-solid fa-clock-rotate-left me-2"></i>
                                                                {author.updated_at
                                                                    ? new Date(author.updated_at).toLocaleDateString()
                                                                    : '—'}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <div className="d-flex justify-content-center gap-2">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-sm btn-outline-primary category-action-btn"
                                                                    onClick={() => startEdit(author)}
                                                                    title="Edit Author"
                                                                >
                                                                    <i className="fa-solid fa-pen-to-square"></i>
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-sm btn-outline-danger category-action-btn"
                                                                    onClick={() => handleDelete(author.id)}
                                                                    title="Delete Author"
                                                                >
                                                                    <i className="fa-solid fa-trash-can"></i>
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <div className="category-list-empty text-center">
                                        <div className="category-empty-illustration">
                                            <i className="fa-solid fa-user-slash"></i>
                                        </div>
                                        <h5>No Authors Found</h5>
                                        <p>Add an author to start building your library.</p>
                                    </div>
                                )}
                            </div>

                            <div className="card-footer category-panel-footer d-flex align-items-center gap-2">
                                <i className="fa-solid fa-book-open text-primary"></i>
                                <small>Signed in as <strong>{userName}</strong></small>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </main>
        </>
    )
}

export default ManageAuthor
