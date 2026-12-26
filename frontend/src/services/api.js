import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000
})

// Le backend protège les opérations d'écriture.
api.interceptors.request.use(config => {
  const token = sessionStorage.getItem('token')
  if (token) config.headers.Authorization = 'Bearer ' + token
  return config
})

export function message(error) {
  if (error.response?.status === 401) return 'Connectez-vous pour effectuer cette action.'
  if (error.response?.status === 404) return 'Livre introuvable.'
  if (!error.response) return 'Serveur inaccessible. Vérifiez Express et MongoDB.'
  return error.response.data.message || 'Opération impossible.'
}

export default api
