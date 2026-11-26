import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom'
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';
import './ManageCategories.css'
const ManageBook = () => {

    const userName = localStorage.getItem('adminUser')
    const [EditId, setEditId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [books, setBooks] = useState([]);
    const [editBook, setEditBook] = useState({
        title: '',
        category: '',
        author: '',
        isbn: '',
        price: '',
        quantity: ''
    });

    const [editCover, setEditCover] = useState(null);
    const [categories,setCategories]=useState([])
    const [authors,setAuthors]=useState([])
    const navigate = useNavigate();

    useEffect(() => {
        if (!userName) {
            navigate('/admin-login');
        } else {
            fetchBooks();
            fetchCategories();
            fetchAuthors();
        }
    }, [userName]);

    const fetchBooks = async () => {
        setLoading(true)
        try {
            const response = await axios.get('http://localhost:8000/api/fetchBooks/');
            console.log(response.data)
            setBooks(response.data);
        }
        catch (error) {
            console.error('Error fetching categories:', error);
        }
        finally {
            setLoading(false)
        }
    }

    const fetchCategories = async () => {
        setLoading(true)
        try {
            const response = await axios.get('http://localhost:8000/api/fetchCategories/');
            setCategories(response.data);
            console.log(response.data)
        }
        catch (error) {
            console.error('Error fetching categories:', error);
        }
        finally {
            setLoading(false)
        }
    }

    const fetchAuthors = async () => {
        setLoading(true)
        try {
            const response = await axios.get(`http://localhost:8000/api/fetchAuthors/`)
            setAuthors(response.data)
        } catch (error) {
            console.error('Error fetching authors:', error)
            toast.error(error.response?.data?.error || 'Unable to load authors.')
        } finally {
            setLoading(false)
        }
    }

    const startEdit = (book) => {
        setEditId(book.id);

        setEditBook({
            title: book.title,
            category: book.category_name,
            author: book.author_name,
            isbn: book.isbn,
            price: book.price,
            quantity: book.quantity
        });

        setEditCover(null);
    };

    const calcelEdit = () => {
        setEditId(null)
        setEditName("")
        setStatus("1")
    }

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure to delete category")) {
            try {
                const response = await axios.delete(`http://localhost:8000/api/deleteCategory/${id}/`);
                if (response.status === 200) {
                    toast.success(response.data.message);
                    fetchBooks();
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
                fetchBooks();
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
                                LIBRARY BOOKS
                            </span>

                            <span className="badge rounded-pill bg-success-subtle text-success px-3 py-2">
                                <i className="fa-solid fa-shield-halved me-1"></i>
                                Management Panel
                            </span>
                        </div>

                        <div className="row align-items-end g-4">

                            <div className="col-lg-8">
                                <h1 className="category-main-title">
                                    Every book has <span>a story.</span>
                                </h1>

                                <p className="category-main-description">
                                    Manage your library collection, organize book
                                    information, track availability and keep every
                                    book record updated.
                                </p>
                            </div>

                            <div className="col-lg-4 text-lg-end">
                                <div className="category-total-box">
                                    <div className="category-total-icon">
                                        <i className="fa-solid fa-book"></i>
                                    </div>

                                    <div className="text-start">
                                        <small>Total Books</small>
                                        <h3>{books.length}</h3>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </header>


                    {/* ================= MAIN CONTENT ================= */}
                    <div className="row g-4 align-items-start">

                        {/* ================= BOOK FORM ================= */}
                        <div className="col-12 col-xl-4">

                            <section className="card category-panel h-100">

                                <div className="card-header category-form-header">

                                    <div className="d-flex align-items-center gap-3">

                                        <div className="category-header-icon">
                                            <i className="fa-solid fa-book-open"></i>
                                        </div>

                                        <div>
                                            <span className="category-section-label">
                                                01 / BOOK DETAILS
                                            </span>

                                            <h4>
                                                {EditId ? 'Update Book' : 'Book Information'}
                                            </h4>

                                            <small>
                                                Manage your library book records
                                            </small>
                                        </div>

                                    </div>

                                </div>


                                <div className="card-body p-4">


                                    {EditId ? (

                                        <form onSubmit={handleUpdate} encType="multipart/form-data">

                                            {/* Book Title */}
                                            <div className="mb-4">
                                                <label className="form-label fw-bold">
                                                    <i className="fa-solid fa-book text-primary me-2"></i>
                                                    Book Title
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control form-control-lg category-input"
                                                    value={editBook.title}
                                                    onChange={(e) => setEditBook({
                                                        ...editBook,
                                                        title: e.target.value
                                                    })}
                                                    placeholder="Enter book title"
                                                    required
                                                />
                                            </div>

                                            {/* Category */}
                                            <div className="mb-4">
                                                <label className="form-label fw-bold">
                                                    <i className="fa-solid fa-layer-group text-primary me-2"></i>
                                                    Category
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control form-control-lg category-input"
                                                    value={editBook.category}
                                                    onChange={(e) => setEditBook({
                                                        ...editBook,
                                                        category: e.target.value
                                                    })}
                                                    placeholder="Enter category"
                                                    required
                                                />
                                            </div>

                                            {/* Author */}
                                            <div className="mb-4">
                                                <label className="form-label fw-bold">
                                                    <i className="fa-solid fa-user-pen text-primary me-2"></i>
                                                    Author
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control form-control-lg category-input"
                                                    value={editBook.author}
                                                    onChange={(e) => setEditBook({
                                                        ...editBook,
                                                        author: e.target.value
                                                    })}
                                                    placeholder="Enter author name"
                                                    required
                                                />
                                            </div>

                                            {/* ISBN */}
                                            <div className="mb-4">
                                                <label className="form-label fw-bold">
                                                    <i className="fa-solid fa-barcode text-primary me-2"></i>
                                                    ISBN
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control form-control-lg category-input"
                                                    value={editBook.isbn}
                                                    onChange={(e) => setEditBook({
                                                        ...editBook,
                                                        isbn: e.target.value
                                                    })}
                                                    placeholder="Enter ISBN"
                                                    required
                                                />
                                            </div>

                                            {/* Price and Quantity */}
                                            <div className="row">

                                                <div className="col-md-6 mb-4">
                                                    <label className="form-label fw-bold">
                                                        <i className="fa-solid fa-indian-rupee-sign text-primary me-2"></i>
                                                        Price
                                                    </label>

                                                    <input
                                                        type="number"
                                                        className="form-control form-control-lg category-input"
                                                        value={editBook.price}
                                                        onChange={(e) => setEditBook({
                                                            ...editBook,
                                                            price: e.target.value
                                                        })}
                                                        placeholder="Enter price"
                                                        min="0"
                                                        step="0.01"
                                                        required
                                                    />
                                                </div>

                                                <div className="col-md-6 mb-4">
                                                    <label className="form-label fw-bold">
                                                        <i className="fa-solid fa-boxes-stacked text-primary me-2"></i>
                                                        Quantity
                                                    </label>

                                                    <input
                                                        type="number"
                                                        className="form-control form-control-lg category-input"
                                                        value={editBook.quantity}
                                                        onChange={(e) => setEditBook({
                                                            ...editBook,
                                                            quantity: e.target.value
                                                        })}
                                                        placeholder="Enter quantity"
                                                        min="0"
                                                        required
                                                    />
                                                </div>

                                            </div>

                                            {/* Cover Image */}
                                            <div className="mb-4">
                                                <label className="form-label fw-bold">
                                                    <i className="fa-solid fa-image text-primary me-2"></i>
                                                    Change Book Cover
                                                </label>

                                                <input
                                                    type="file"
                                                    className="form-control form-control-lg category-input"
                                                    accept="image/*"
                                                    onChange={(e) => setEditCover(e.target.files[0] || null)}
                                                />

                                                <small className="form-text">
                                                    Select a new image only if you want to change the existing cover.
                                                </small>
                                            </div>

                                            {/* Buttons */}
                                            <div className="d-grid gap-2">

                                                <button
                                                    type="submit"
                                                    className="btn btn-primary btn-lg category-update-btn"
                                                    disabled={saving}
                                                >
                                                    {saving ? (
                                                        <>
                                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                                            Updating Book...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <i className="fa-solid fa-floppy-disk me-2"></i>
                                                            Update Book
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

                                        <div className="category-form-empty text-center">

                                            <div className="category-empty-illustration">
                                                <i className="fa-solid fa-book-open"></i>
                                            </div>

                                            <h5>No Book Selected</h5>

                                            <p>
                                                Select a book from the listing
                                                to view or update its information.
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
                                        Keep your book information accurate and updated.
                                    </small>
                                </div>

                            </section>

                        </div>


                        {/* ================= BOOK LISTING ================= */}
                        <div className="col-12 col-xl-8">

                            <section className="card category-panel">

                                {/* Listing Header */}
                                <div className="card-header category-list-header">

                                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

                                        <div className="d-flex align-items-center gap-3">

                                            <div className="category-header-icon">
                                                <i className="fa-solid fa-book"></i>
                                            </div>

                                            <div>
                                                <span className="category-section-label">
                                                    02 / YOUR LIBRARY
                                                </span>

                                                <h4>Book Listing</h4>

                                                <small>
                                                    Manage your existing books
                                                </small>
                                            </div>

                                        </div>

                                        <span className="category-total-badge">
                                            <i className="fa-solid fa-book me-2"></i>
                                            {books.length} Total Books
                                        </span>

                                    </div>

                                </div>


                                {/* Listing Body */}
                                <div className="card-body p-3 p-md-4">

                                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">

                                        <div>
                                            <h5 className="fw-bold mb-1">
                                                Your Book Collection
                                            </h5>

                                            <p className="text-muted small mb-0">
                                                A complete overview of your library books.
                                            </p>
                                        </div>

                                        <span className="badge bg-light text-dark border rounded-pill px-3 py-2">
                                            <i className="fa-solid fa-list text-primary me-2"></i>
                                            {books.length} Records
                                        </span>

                                    </div>


                                    {books.length > 0 ? (

                                        <div className="table-responsive category-table-wrapper">

                                            <table className="table table-hover align-middle category-table mb-0">

                                                <thead>
                                                    <tr>
                                                        <th>#</th>
                                                        <th>Book</th>
                                                        <th>Category</th>
                                                        <th>Author</th>
                                                        <th>ISBN</th>
                                                        <th>Price</th>
                                                        <th>Qty</th>
                                                        <th className="text-center">Actions</th>
                                                    </tr>
                                                </thead>

                                                <tbody>

                                                    {books.map((book, index) => {

                                                        return (

                                                            <tr key={book.id}>

                                                                {/* Index */}
                                                                <td>
                                                                    {index + 1}
                                                                </td>
                                                                <td>
                                                                    <Zoom>
                                                                        <img
                                                                            src={`http://127.0.0.1:8000/${book.cover_image}`} className='rounded' style={{ width: '70px' }} alt={book.title}
                                                                        />
                                                                    </Zoom>

                                                                </td>


                                                                {/* Book Details */}
                                                                <td>

                                                                    <div className="d-flex align-items-center gap-3">

                                                                        <div className="category-folder-icon">
                                                                            <i className="fa-solid fa-book"></i>
                                                                        </div>

                                                                        <div>
                                                                            <strong className="category-name">
                                                                                {book.category_name}
                                                                            </strong>

                                                                        </div>

                                                                    </div>

                                                                </td>


                                                                {/* Author */}
                                                                <td className="text-center">
                                                                    <strong className="category-name">
                                                                        {book.author_name}
                                                                    </strong>
                                                                </td>

                                                                {/* ISBN */}
                                                                <td className="text-center">
                                                                    <strong className="category-name">
                                                                        {book.isbn}
                                                                    </strong>
                                                                </td>

                                                                {/* PRICE */}
                                                                <td className="text-center">
                                                                    <strong className="category-name">
                                                                        {book.price}
                                                                    </strong>
                                                                </td>

                                                                {/* QUANTITY */}
                                                                <td className="text-center">
                                                                    <strong className="category-name">
                                                                        {book.quantity}
                                                                    </strong>
                                                                </td>

                                                                {/* Actions */}
                                                                <td>

                                                                    <div className="d-flex justify-content-center gap-2">

                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-sm btn-outline-primary category-action-btn"
                                                                            onClick={() => startEdit(book)}
                                                                            title="Edit Book"
                                                                        >
                                                                            <i className="fa-solid fa-pen-to-square"></i>
                                                                        </button>

                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-sm btn-outline-danger category-action-btn"
                                                                            onClick={() => handleDelete(category.id)}
                                                                            title="Delete Book"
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
                                                <i className="fa-solid fa-book-open"></i>
                                            </div>

                                            <h5>No Books Found</h5>

                                            <p>
                                                Your library collection is currently empty.
                                                Add your first book to start building your library.
                                            </p>

                                            <span className="badge rounded-pill bg-primary-subtle text-primary px-3 py-2">
                                                <i className="fa-solid fa-bookmark me-2"></i>
                                                Your book collection starts here
                                            </span>

                                        </div>

                                    )}

                                </div>


                                {/* Listing Footer */}
                                <div className="card-footer category-panel-footer d-flex align-items-center gap-2">
                                    <i className="fa-solid fa-wand-magic-sparkles text-primary"></i>
                                    <small>
                                        Every great library starts with a single book.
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

export default ManageBook
