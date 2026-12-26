import { Link, useNavigate, useParams } from 'react-router-dom'
import BookForm from '../components/BookForm'
import useBook from '../services/useBook'

export default function EditBookPage({ onUpdate }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const { book, loading, error } = useBook(id)

  async function save(bookId, changes) {
    await onUpdate(bookId, changes)
    navigate('/books')
  }

  return <>
    {loading && <p className="loading">Chargement du livre...</p>}
    {error && <p className="error">{error}</p>}
    {book && <BookForm key={id} book={book} onUpdate={save} />}
    <Link to="/books">Retour au catalogue</Link>
  </>
}
