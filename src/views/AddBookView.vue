<template>
  <div class="container py-4">
    <h1>Add Book</h1>
    <p class="text-muted">
      Create book records in Firestore, then use the query and management panel below to
      demonstrate update, delete, where, orderBy, and limit.
    </p>

    <form class="card card-body" @submit.prevent="addBook">
      <div class="row g-3">
        <div class="col-md-4">
          <label for="isbn" class="form-label">ISBN</label>
          <input id="isbn" v-model="isbn" type="number" class="form-control" required />
        </div>

        <div class="col-md-8">
          <label for="name" class="form-label">Name</label>
          <input id="name" v-model="name" type="text" class="form-control" required />
        </div>
      </div>

      <div class="mt-3 d-flex gap-2">
        <button type="submit" class="btn btn-primary">Add Book</button>
        <span v-if="message" class="align-self-center text-success">{{ message }}</span>
        <span v-if="errorMessage" class="align-self-center text-danger">{{ errorMessage }}</span>
      </div>
    </form>

    <BookList ref="bookListRef" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { addDoc, collection } from 'firebase/firestore'
import BookList from '../components/BookList.vue'
import db from '../firebase/init.js'

const isbn = ref('')
const name = ref('')
const message = ref('')
const errorMessage = ref('')
const bookListRef = ref(null)

const addBook = async () => {
  message.value = ''
  errorMessage.value = ''

  const isbnNumber = Number(isbn.value)
  if (Number.isNaN(isbnNumber)) {
    errorMessage.value = 'ISBN must be a valid number.'
    return
  }

  try {
    await addDoc(collection(db, 'books'), {
      isbn: isbnNumber,
      name: name.value.trim()
    })

    isbn.value = ''
    name.value = ''
    message.value = 'Book added successfully.'

    if (bookListRef.value?.refreshAllQueries) {
      await bookListRef.value.refreshAllQueries()
    }
  } catch (error) {
    errorMessage.value = `Failed to add book: ${error.message}`
  }
}
</script>
