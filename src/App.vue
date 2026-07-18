<script setup>
import BHeader from './components/BHeader.vue'
</script>

<template>
  <div class="container">
    <header>
      <BHeader />
    </header>

    <main class="mt-5">
      <router-view></router-view>
    </main>
  </div>
</template>

<style>
.about, .form {
  text-align: center;
  margin-top: 50px;
}

#username:focus,
#password:focus,
#confirm-password:focus,
#isAustralian:focus,
.card {
  border: 1px solid #ccc;
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.card-header {
  background-color: #275fda;
  color: white;
  padding: 10px;
  border-radius: 10px 10px 0 0;
}

.list-group-item {
  padding: 10px;
}
</style>