import { useState } from 'react'
import { Link } from 'react-router-dom'
import { message } from '../services/api'

export default function BookCard({ book, onDelete }) {
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')
  const url = '/books/' + book._id

  async function handleDelete() {
    if (!window.confirm('Supprimer ce livre ?')) return
    setDeleting(true)
    setError('')
    try {
      await onDelete(book._id)
    } catch (err) {
      setError(message(err))
    } finally {
      setDeleting(false)
    }
  }

  return <article className="book-card">
    <h3>{book.title}</h3>
    <p>Auteur : {book.author}</p>
    <p>Prix : {book.price} DH</p>
    <Link to={url}>Voir les détails</Link>
    {sessionStorage.getItem('token') && <>
      <Link to={url + '/edit'}>Modifier</Link>
      <button disabled={deleting} onClick={handleDelete}>
        {deleting ? 'Suppression...' : 'Supprimer'}
      </button>
    </>}
    {error && <p className="error">{error}</p>}
  </article>
}
