import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { getBooks, createBook, updateBook, deleteBookById } from './services/bookService'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import BooksPage from './pages/BooksPage'
import BookDetailsPage from './pages/BookDetailsPage'
import EditBookPage from './pages/EditBookPage'
import ContactPage from './pages/ContactPage'
import LoginPage from './pages/LoginPage'
import ErrorPage from './pages/ErrorPage'
import './App.css'

export default function App() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    async function loadBooks() {
      try {
        const data = await getBooks(signal)
        if (!signal.aborted) setBooks(data)
      } catch {
        if (!signal.aborted) setError('Impossible de charger les livres. Vérifiez le serveur.')
      } finally {
        if (!signal.aborted) setLoading(false)
      }
    }
    loadBooks()
    return () => controller.abort()
  }, [])

  useEffect(() => {
    if (!success) return
    const timer = setTimeout(() => setSuccess(''), 3500)
    return () => clearTimeout(timer)
  }, [success])

  async function addBook(book) {
    const saved = await createBook(book)
    setBooks(previous => [...previous, saved])
    setSuccess('Livre ajouté.')
  }

  async function editBook(id, book) {
    const updated = await updateBook(id, book)
    setBooks(previous => previous.map(item => item._id === id ? updated : item))
    setSuccess('Livre modifié.')
  }

  async function deleteBook(id) {
    await deleteBookById(id)
    setBooks(previous => previous.filter(item => item._id !== id))
    setSuccess('Livre supprimé.')
  }

  return <>
    <Navbar />
    <main className="container">
      {success && <p className="success" role="status">{success}</p>}
      <Routes>
        <Route path="/" element={<HomePage totalBooks={loading || error ? '--' : books.length} />} />
        <Route path="/books" element={
          loading ? <p className="loading">Chargement des livres...</p> :
          error ? <p className="error">{error}</p> :
          <BooksPage books={books} onAdd={addBook} onDelete={deleteBook} />
        } />
        <Route path="/books/:id" element={<BookDetailsPage />} />
        <Route path="/books/:id/edit" element={<EditBookPage onUpdate={editBook} />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </main>
  </>
}
