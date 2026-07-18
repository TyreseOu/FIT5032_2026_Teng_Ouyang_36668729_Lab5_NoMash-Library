import { ref } from 'vue'

export const isAuthenticated = ref(localStorage.getItem('isAuthenticated') === 'true')

export function login(username, password) {
  if (username === 'admin' && password === 'password123') {
    isAuthenticated.value = true
    localStorage.setItem('isAuthenticated', 'true')
    return true
  }
  return false
}

export function logout() {
  isAuthenticated.value = false
  localStorage.removeItem('isAuthenticated')
}