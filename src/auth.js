import { ref } from 'vue'

export const isAuthenticated = ref(localStorage.getItem('isAuthenticated') === 'true')
export const currentRole = ref(localStorage.getItem('role') || 'guest')
export const currentUserEmail = ref(localStorage.getItem('userEmail') || '')

export function setAuthenticated(value) {
  isAuthenticated.value = value
  if (value) {
    localStorage.setItem('isAuthenticated', 'true')
  } else {
    localStorage.removeItem('isAuthenticated')
  }
}

export function setRole(role) {
  currentRole.value = role
  localStorage.setItem('role', role)
}

export function setUserEmail(email) {
  currentUserEmail.value = email || ''
  if (email) {
    localStorage.setItem('userEmail', email)
  } else {
    localStorage.removeItem('userEmail')
  }
}

export function login(username, password) {
  if (username === 'admin' && password === 'password123') {
    setAuthenticated(true)
    setRole('admin')
    setUserEmail('admin@local')
    return true
  }
  return false
}

export function logout() {
  setAuthenticated(false)
  setRole('guest')
  setUserEmail('')
}
