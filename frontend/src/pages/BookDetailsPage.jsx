import { Link, useParams } from 'react-router-dom'
import useBook from '../services/useBook'

export default function BookDetailsPage() {
  const { id } = useParams()
  const { book, loading, error } = useBook(id)

  return <div className="book-details">
    {loading && <p className="loading">Chargement du livre...</p>}
    {error && <p className="error">{error}</p>}
    {book && <>
      <h1>{book.title}</h1>
      <p>Auteur : {book.author}</p>
      <p>Prix : {book.price} DH</p>
      <p>Catégorie : {book.category?.name || 'Non renseignée'}</p>
    </>}
    <Link to="/books">Retour au catalogue</Link>
  </div>
}
