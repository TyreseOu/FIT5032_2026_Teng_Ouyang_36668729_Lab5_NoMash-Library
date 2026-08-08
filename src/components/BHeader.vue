<template>
  <header class="d-flex justify-content-between align-items-center py-3 border-bottom">
    <ul class="nav nav-pills">
      <li class="nav-item">
        <router-link to="/" class="nav-link" active-class="active" aria-current="page"
          >Home (Week 5)</router-link
        >
      </li>
      <li class="nav-item">
        <router-link to="/addbook" class="nav-link" active-class="active">Add Book</router-link>
      </li>
      <li class="nav-item">
        <router-link to="/GetBookCount" class="nav-link" active-class="active">Get Book Count</router-link>
      </li>
      <li class="nav-item">
        <router-link to="/WeatherCheck" class="nav-link" active-class="active">Get Weather</router-link>
      </li>
      <li class="nav-item">
        <router-link to="/GetAllBookAPI" class="nav-link" active-class="active">Get All Book API</router-link>
      </li>
      <li class="nav-item">
        <router-link to="/SellBook" class="nav-link" active-class="active">Sell Book</router-link>
      </li>
      <li class="nav-item" v-if="isAuthenticated">
        <router-link to="/about" class="nav-link" active-class="active">About</router-link>
      </li>
      <li class="nav-item" v-if="isAuthenticated && currentRole === 'admin'">
        <router-link to="/admin" class="nav-link" active-class="active">Admin</router-link>
      </li>
    </ul>

    <div class="d-flex align-items-center">
      <template v-if="isAuthenticated">
        <span class="me-3 text-muted">
          Logged in as <strong>{{ currentRole }}</strong
          ><span v-if="currentUserEmail"> ({{ currentUserEmail }})</span>
        </span>
        <button class="btn btn-outline-danger btn-sm" @click="handleLogout">
          Logout
        </button>
      </template>
      <template v-else>
        <router-link to="/login" class="btn btn-primary btn-sm">
          Login
        </router-link>
        <router-link to="/FireLogin" class="btn btn-primary btn-sm">
          Firebase Login
        </router-link>
        <router-link to="/FireRegister" class="btn btn-outline-primary btn-sm ms-2">
          Firebase Register
        </router-link>
      </template>
    </div>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { getAuth, signOut } from 'firebase/auth'
import { currentRole, currentUserEmail, isAuthenticated, logout } from '../auth.js'

const router = useRouter()

const handleLogout = async () => {
  const auth = getAuth()
  console.log('Before logout currentUser:', auth.currentUser)
  if (auth.currentUser) {
    try {
      await signOut(auth)
    } catch {
    }
  }
  console.log('After logout currentUser:', auth.currentUser)
  logout()
  router.push({ name: 'Login' })
}
</script>

<style scoped>
.b-example-divider {
  height: 3rem;
  background-color: rgba(0, 0, 0, 0.1);
  border: solid rgba(0, 0, 0, 0.15);
  border-width: 1px 0;
  box-shadow:
    inset 0 0.5em 1.5em rgba(0, 0, 0, 0.1),
    inset 0 0.125em 0.5em rgba(0, 0, 0, 0.15);
}
.text-small {
  font-size: 85%;
}
</style>
