import axios from 'axios'

const apiClient = axios.create({
  baseURL: '',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const fetchLandingContent = async () => {
  const response = await apiClient.get('https://6a2107e4b1d0aaf32b4e9ec3.mockapi.io/landing-content')
  return response.data
}

export const submitContactForm = async (values) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: values })
    }, 1200)
  })
}

export const subscribeNewsletter = async (email) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, email })
    }, 800)
  })
}

export default apiClient
