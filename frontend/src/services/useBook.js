import { useEffect, useState } from 'react'
import { getBookById } from './bookService'
import { message } from './api'

// Même chargement pour les pages de consultation et de modification.
export default function useBook(id) {
  const [result, setResult] = useState(null)
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    async function loadBook() {
      try {
        const book = await getBookById(id, signal)
        if (!signal.aborted) setResult({ id, book })
      } catch (err) {
        if (!signal.aborted) setResult({ id, error: message(err) })
      }
    }
    loadBook()
    return () => controller.abort()
  }, [id])
  return result?.id === id ? result : { loading: true }
}
