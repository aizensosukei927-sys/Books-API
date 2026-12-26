import { useState } from 'react'
import BookForm from '../components/BookForm'
import BookCard from '../components/BookCard'
import { Link } from 'react-router-dom'

export default function BooksPage({ books, onAdd, onDelete }) {
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query)
  )

  return <>
    <h1>Catalogue des livres</h1>
    {sessionStorage.getItem('token') ?
      <BookForm onAdd={onAdd} /> :
      <p><Link to="/login">Connectez-vous</Link> pour ajouter, modifier ou supprimer un livre.</p>}
    <input type="search" placeholder="Rechercher par titre ou auteur" value={search}
      onChange={e => setSearch(e.target.value)} />
    <p>Nombre de livres : {filteredBooks.length}</p>
    {!filteredBooks.length && <p>Aucun livre trouvé.</p>}
    <div className="books-grid">
      {filteredBooks.map(book => <BookCard key={book._id} book={book} onDelete={onDelete} />)}
    </div>
  </>
}
