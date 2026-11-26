import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

import './AddBook.css'

const AddBook = () => {
  const userName = localStorage.getItem('adminUser')
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [author, setAuthor] = useState("")
  const [authors, setAuthors] = useState([])
  const [isbn, setIsbn] = useState("")
  const [price, setPrice] = useState(0)
  const [quantity, setQuantity] = useState("")
  const [categories, setCategories] = useState([])
  const [coverFile, setCoverFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [loadingDropdown, setloadingDropdown] = useState(false)
  const [loadingAuthors, setLoadingAuthors] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    if (!userName) {
      navigate('/admin-login')
      return
    }
    fetchDropDownData()
  }, [navigate, userName])



  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData()

    formData.append("title", title)
    formData.append("category", category)
    formData.append("author", author)
    formData.append("isbn", isbn)
    formData.append("price", price)
    formData.append("quantity", quantity)

    if (coverFile) {
        formData.append("cover_image", coverFile)
    }

    try {
        const response = await axios.post(
            'http://localhost:8000/api/addBook/',
            formData
        )

        if (response.status === 201) {
            toast.success(response.data.message)

            setTitle('')
            setCategory('')
            setAuthor('')
            setIsbn('')
            setPrice(0)
            setQuantity('')
            setCoverFile(null)
        }

    } catch (error) {
        console.error('Backend error:', error.response?.data)

        toast.error(
            error.response?.data?.message ||
            'Something went wrong!'
        )

    } finally {
        setLoading(false)
    }
}


  const fetchDropDownData = async () => {
    setloadingDropdown(true)
    try {
      const [authRes, cateRes] = await Promise.all([
        axios.get('http://localhost:8000/api/fetchAuthors/'),
        axios.get('http://localhost:8000/api/fetchCategories/'),
      ])
      setAuthors(authRes.data)
      let activeCategory = (cateRes.data).filter((c) => c.is_active)
      setCategories(activeCategory)
    } catch (error) {
      console.error('Error adding author:', error)
    }
    finally {
      setloadingDropdown(false)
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
              Add Book
            </span>
            <h1>Fill The Form Below To Create <span>New Book.</span></h1>
          </header>

          <div className="row justify-content-center ">
            <div className="col-12 col-lg-8">


              <form className="category-form addbook-form" onSubmit={handleSubmit}>

                <div className="addbook-form-header">
                  <h2><i className="fa-solid fa-book-open"></i> Book Information</h2>
                  <p>Enter the details below to add a new book to your library.</p>
                </div>

                <div className="addbook-grid">

                  <div className="form-group">
                    <label htmlFor="title">Book Title <span>*</span></label>
                    <input
                      type="text"
                      id="title"
                      placeholder="Enter book title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="isbn">ISBN Number <span>*</span></label>
                    <input
                      type="text"
                      id="isbn"
                      placeholder="Enter ISBN number"
                      value={isbn}
                      onChange={(e) => setIsbn(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="category">Book Category <span>*</span></label>
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="author">Book Author <span>*</span></label>
                    <select
                      id="author"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      required
                    >
                      <option value="">Select Author</option>
                      {authors.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="price">Book Price (₹) <span>*</span></label>
                    <input
                      type="number"
                      id="price"
                      placeholder="Enter book price"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      min="0"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="quantity">Available Quantity <span>*</span></label>
                    <input
                      type="number"
                      id="quantity"
                      placeholder="Enter quantity"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      min="0"
                      required
                    />
                  </div>

                </div>

                {/* Image Upload */}
                <div className="form-group upload-group">
                  <label htmlFor="coverFile">Book Cover Image</label>

                  <div className="upload-box">
                    {coverFile ? (<>
                    <p>COVER FILE IS SELECTED</p>
                    </>) : 
                    (<><i className="fa-solid fa-cloud-arrow-up"></i>
                    <p>Choose book cover image</p>
                    <span>PNG, JPG or JPEG</span></>
                  )}
                    

                    <input
                      type="file"
                      id="coverFile"
                      accept="image/*"
                      onChange={(e) => setCoverFile(e.target.files[0])}
                    />

                    {coverFile && (
                      <div className="selected-file">
                        <i className="fa-solid fa-image"></i>
                        {coverFile.name}
                      </div>
                    )}
                  </div>
                </div>

                {/* Buttons */}
                <div className="addbook-actions">
                  <button
                    type="button"
                    className="reset-btn"
                    onClick={() => {
                      setTitle('')
                      setCategory('')
                      setAuthor('')
                      setIsbn('')
                      setPrice(0)
                      setQuantity('')
                      setCoverFile(null)
                      document.getElementById('coverFile').value = ''
                    }}
                  >
                    <i className="fa-solid fa-rotate-left"></i> Reset
                  </button>

                  <button
                    type="submit"
                    className="submit-btn"
                    disabled={loading}
                  >
                    <i className="fa-solid fa-book-medical me-2"></i>
                    {loading ? 'Adding Book...' : 'Add Book'}
                  </button>
                </div>

              </form>


            </div>
          </div>

          <footer className="category-welcome">
            Signed in as <strong>{userName}</strong>
          </footer>
        </div>
      </main>
    </>
  )
}

export default AddBook
