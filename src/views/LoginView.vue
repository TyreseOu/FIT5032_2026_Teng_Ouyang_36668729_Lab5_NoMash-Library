<template>
  <div class="row justify-content-center mt-5">
    <div class="col-md-6">
      <div class="card p-4">
        <h2 class="text-center mb-4">Member Login</h2>
        
        <form @submit.prevent="handleLogin">
          <div class="mb-3">
            <label for="username" class="form-label">Username</label>
            <input 
              type="text" 
              class="form-control" 
              id="username" 
              v-model="username" 
              required
              placeholder="Enter 'admin'"
            />
          </div>
          <div class="mb-3">
            <label for="password" class="form-label">Password</label>
            <input 
              type="password" 
              class="form-control" 
              id="password" 
              v-model="password" 
              required
              placeholder="Enter 'password123'"
            />
          </div>
          
          <div v-if="errorMessage" class="alert alert-danger py-2" role="alert">
            {{ errorMessage }}
          </div>
          
          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-primary">Login</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../auth.js'

const username = ref('')
const password = ref('')
const errorMessage = ref('')
const router = useRouter()

const handleLogin = () => {
  const success = login(username.value, password.value)
  if (success) {
    errorMessage.value = ''
    router.push({ name: 'About' }) 
  } else {
    errorMessage.value = 'Invalid username or password. (Hint: admin / password123)'
  }
}
</script>