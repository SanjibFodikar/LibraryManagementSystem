import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import './AddCategory.css'
import './AddAuthor.css'

const AddAuthor = () => {
    const userName = localStorage.getItem('adminUser')
    const [name, setName] = useState('')
    const [authors, setAuthors] = useState([])
    const [loading, setLoading] = useState(false)
    const [loadingAuthors, setLoadingAuthors] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        if (!userName) {
            navigate('/admin-login')
            return
        }
        fetchAuthors()
    }, [navigate, userName])


    const addAuthor = async (event) => {
        event.preventDefault()
        setLoading(true)

        try {
            const response = await axios.post('http://localhost:8000/api/addAuthor/', { name })
            if (response.status === 201) {
                toast.success(response.data.message)
                fetchAuthors()
            } else {
                toast.error(response.data.message || 'Unable to add author.')
            }
        } catch (error) {
            console.error('Error adding author:', error)
            toast.error(error.response?.data?.error || 'An error occurred while adding the author.')
        } finally {
            setLoading(false)
        }
    }

    const fetchAuthors = async () => {
        try {
            const response = await axios.get('http://localhost:8000/api/fetchAuthors/')
            setAuthors(response.data)
            setName('')

        } catch (error) {
            console.error('Error adding author:', error)
        }
        finally {
        setLoadingAuthors(false)
    }
    }

    return (
        <>
        <main className="category-page author-page">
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
            <div className="category-shell">
                <header className="category-heading">
                    <span className="category-eyebrow">
                        <i className="fa-solid fa-feather-pointed" aria-hidden="true"></i>
                        LIBRARY CONTRIBUTORS
                    </span>
                    <h1>Celebrate the <span>storytellers.</span></h1>
                    <p>Add authors to keep every book connected to its creator.</p>
                </header>

                <div className="author-layout">
                    <section className="category-card category-list-card author-list-card" aria-labelledby="author-list-title">
                        <div className="category-list-heading">
                            <div className="category-card-heading">
                                <span className="category-icon category-icon-soft">
                                    <i className="fa-solid fa-users" aria-hidden="true"></i>
                                </span>
                                <div>
                                    <span className="category-step">01 / YOUR LIBRARY</span>
                                    <h2 id="author-list-title">Authors</h2>
                                </div>
                            </div>
                            <span className="category-count">{authors.length}</span>
                        </div>

                        <p className="category-card-intro">Browse the writers in your collection.</p>

                        {loadingAuthors ? (
                            <div className="author-loading" role="status">
                                <span className="spinner-border spinner-border-sm text-primary" aria-hidden="true"></span>
                                <span>Loading authors...</span>
                            </div>
                        ) : authors.length > 0 ? (
                            <div className="author-table-wrap">
                                <table className="author-table">
                                    <thead>
                                        <tr>
                                            <th scope="col">#</th>
                                            <th scope="col">Author name</th>
                                            <th scope="col">Added</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {authors.map((author, index) => (
                                            <tr key={author.id}>
                                                <td className="author-table-index">{String(index + 1).padStart(2, '0')}</td>
                                                <th scope="row">{author.name}</th>
                                                <td>
                                                    {author.created_at
                                                        ? new Date(author.created_at).toLocaleDateString()
                                                        : '—'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="category-empty author-empty">
                                <span className="category-empty-icon">
                                    <i className="fa-solid fa-feather-pointed" aria-hidden="true"></i>
                                </span>
                                <h3>No authors yet</h3>
                                <p>Add your first author using the form beside this list.</p>
                            </div>
                        )}

                        <div className="category-list-footer">
                            <i className="fa-solid fa-book-open" aria-hidden="true"></i>
                            <span>Every book has a story—and a storyteller.</span>
                        </div>
                    </section>

                    <section className="category-card author-card" aria-labelledby="add-author-title">
                        <div className="category-card-heading">
                            <span className="category-icon category-icon-soft">
                                <i className="fa-solid fa-user-pen" aria-hidden="true"></i>
                            </span>
                            <div>
                                <span className="category-step">02 / NEW CONTRIBUTOR</span>
                                <h2 id="add-author-title">Add an author</h2>
                            </div>
                        </div>

                        <p className="category-card-intro">
                            Enter the author’s name to add them to your library.
                        </p>

                        <form onSubmit={addAuthor} className="category-form">
                            <div className="category-field">
                                <label htmlFor="author-name">Author name</label>
                                <div className="category-input-wrap">
                                    <i className="fa-solid fa-signature" aria-hidden="true"></i>
                                    <input
                                        type="text"
                                        id="author-name"
                                        name="name"
                                        value={name}
                                        onChange={(event) => setName(event.target.value)}
                                        placeholder="e.g. Maya Angelou"
                                        maxLength="100"
                                        autoComplete="name"
                                        required
                                    />
                                </div>
                            </div>

                            <button type="submit" className="category-submit" disabled={loading}>
                                {loading ? (
                                    <>
                                        <span className="category-spinner" aria-hidden="true"></span>
                                        Adding author...
                                    </>
                                ) : (
                                    <>
                                        Add author
                                        <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                                    </>
                                )}
                            </button>
                        </form>

                        <p className="category-form-note">
                            <i className="fa-solid fa-circle-info" aria-hidden="true"></i>
                            You can add multiple authors to your library.
                        </p>
                    </section>
                </div>

                <footer className="category-welcome">
                    Signed in as <strong>{userName}</strong>
                </footer>
            </div>
        </main>
        </>
    )
}

export default AddAuthor
