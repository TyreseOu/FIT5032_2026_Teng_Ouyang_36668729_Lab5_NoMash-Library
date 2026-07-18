<template>
  <div class="row justify-content-center mt-5">
    <div class="col-md-8 text-center">
      <div class="alert alert-danger py-5 shadow-sm rounded">
        <h1 class="display-4 text-danger mb-3">Access Denied</h1>
        <p class="lead">You do not have permission to view this page. Please log in first.</p>
        <hr class="my-4">
        <p>Redirecting you to the login page in <strong>{{ countdown }}</strong> seconds...</p>
        <router-link to="/login" class="btn btn-danger mt-3">Go to Login Now</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const countdown = ref(5)
let timer = null

onMounted(() => {
  timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(timer)
      router.push({ name: 'Login' }) 
    }
  }, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>