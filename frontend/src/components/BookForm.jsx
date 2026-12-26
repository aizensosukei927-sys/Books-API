import { useEffect, useState } from 'react'
import api, { message } from '../services/api'

export default function BookForm({ book, onAdd, onUpdate }) {
  const [title, setTitle] = useState(book?.title ?? '')
  const [author, setAuthor] = useState(book?.author ?? '')
  const [price, setPrice] = useState(book?.price ?? '')
  const [categories, setCategories] = useState([])
  const [category, setCategory] = useState('')
  const [name, setName] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (book) return
    const controller = new AbortController()
    api.get('/categories', { signal: controller.signal })
      .then(response => setCategories(response.data))
      .catch(err => {
        if (!controller.signal.aborted) setError(message(err))
      })
    return () => controller.abort()
  }, [book])

  async function handleSubmit(event) {
    event.preventDefault()
    const data = { title: title.trim(), author: author.trim(), price: Number(price) }
    if (!data.title || !data.author || !Number.isFinite(data.price) || data.price <= 0) {
      setError('Vérifiez le titre, l’auteur et le prix.')
      return
    }
    setError('')
    setSaving(true)
    try {
      if (book) {
        await onUpdate(book._id, data)
      } else {
        data.category = category
        if (!category) {
          if (!name.trim()) return setError('Saisissez une catégorie.')
          const response = await api.post('/categories', { name: name.trim() })
          data.category = response.data._id
          setCategories(previous => [...previous, response.data])
          setCategory(data.category)
          setName('')
        }
        await onAdd(data)
        setTitle('')
        setAuthor('')
        setPrice('')
      }
    } catch (err) {
      setError(message(err))
    } finally {
      setSaving(false)
    }
  }

  return <form className="book-form" onSubmit={handleSubmit}>
    <h2>{book ? 'Modifier le livre' : 'Ajouter un livre'}</h2>
    <fieldset disabled={saving}>
      <label>Titre<input required value={title} onChange={e => setTitle(e.target.value)} /></label>
      <label>Auteur<input required value={author} onChange={e => setAuthor(e.target.value)} /></label>
      <label>Prix (DH)<input required type="number" min="0.01" step="0.01"
        value={price} onChange={e => setPrice(e.target.value)} /></label>
      {!book && <>
        <label>Catégorie
          <select value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">Nouvelle catégorie</option>
            {categories.map(item => <option key={item._id} value={item._id}>{item.name}</option>)}
          </select>
        </label>
        {!category && <label>Nom de la catégorie<input required value={name}
          onChange={e => setName(e.target.value)} /></label>}
      </>}
      <button disabled={saving}>{saving ? 'Enregistrement...' : book ? 'Enregistrer' : 'Ajouter'}</button>
    </fieldset>
    {error && <p className="error" role="alert">{error}</p>}
  </form>
}
