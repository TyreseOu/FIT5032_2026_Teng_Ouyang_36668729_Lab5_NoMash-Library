<template>
  <section class="mt-5">
    <h2 class="mb-3">Firestore Book Manager</h2>
    <p class="text-muted">
      Use the controls below to demonstrate `where`, `orderBy`, `limit`, and Firestore
      update/delete operations.
    </p>

    <div class="card mb-4">
      <div class="card-body">
        <h3 class="h5">Query Demo</h3>
        <div class="row g-3 align-items-end">
          <div class="col-md-4">
            <label for="where-isbn" class="form-label">Where: ISBN greater than</label>
            <input id="where-isbn" v-model.number="whereMinIsbn" type="number" class="form-control" />
          </div>
          <div class="col-md-4">
            <label for="order-direction" class="form-label">Order By ISBN</label>
            <select id="order-direction" v-model="orderDirection" class="form-select">
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
          <div class="col-md-4">
            <label for="limit-count" class="form-label">Limit Count</label>
            <input id="limit-count" v-model.number="limitCount" type="number" min="1" class="form-control" />
          </div>
        </div>

        <div class="d-flex flex-wrap gap-2 mt-3">
          <button class="btn btn-outline-primary" @click="runWhereQuery">Run Where Query</button>
          <button class="btn btn-outline-primary" @click="runOrderByQuery">Run OrderBy Query</button>
          <button class="btn btn-outline-primary" @click="runLimitQuery">Run Limit Query</button>
          <button class="btn btn-secondary" @click="loadAllBooks">Refresh All Books</button>
        </div>

        <p v-if="feedbackMessage" class="mt-3 mb-0 text-success">{{ feedbackMessage }}</p>
        <p v-if="errorMessage" class="mt-2 mb-0 text-danger">{{ errorMessage }}</p>
      </div>
    </div>

    <div class="row g-4">
      <div class="col-lg-4">
        <div class="card h-100">
          <div class="card-body">
            <h3 class="h5">Where Result</h3>
            <p class="text-muted small mb-3">`where('isbn', '&gt;', {{ whereMinIsbn }})`</p>
            <ul v-if="whereBooks.length" class="list-group">
              <li v-for="book in whereBooks" :key="`where-${book.id}`" class="list-group-item">
                {{ book.name }} - ISBN: {{ book.isbn }}
              </li>
            </ul>
            <p v-else class="text-muted mb-0">No records returned.</p>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="card h-100">
          <div class="card-body">
            <h3 class="h5">OrderBy Result</h3>
            <p class="text-muted small mb-3">`orderBy('isbn', '{{ orderDirection }}')`</p>
            <ul v-if="orderedBooks.length" class="list-group">
              <li v-for="book in orderedBooks" :key="`ordered-${book.id}`" class="list-group-item">
                {{ book.name }} - ISBN: {{ book.isbn }}
              </li>
            </ul>
            <p v-else class="text-muted mb-0">No records returned.</p>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="card h-100">
          <div class="card-body">
            <h3 class="h5">Limit Result</h3>
            <p class="text-muted small mb-3">`limit({{ limitCount }})`</p>
            <ul v-if="limitedBooks.length" class="list-group">
              <li v-for="book in limitedBooks" :key="`limit-${book.id}`" class="list-group-item">
                {{ book.name }} - ISBN: {{ book.isbn }}
              </li>
            </ul>
            <p v-else class="text-muted mb-0">No records returned.</p>
          </div>
        </div>
      </div>
    </div>

    <div class="card mt-4">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h3 class="h5 mb-0">All Books (Update / Delete Demo)</h3>
          <span v-if="loading" class="text-muted">Loading...</span>
        </div>

        <div v-if="books.length" class="table-responsive">
          <table class="table table-striped align-middle">
            <thead>
              <tr>
                <th>Document ID</th>
                <th>Name</th>
                <th>ISBN</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="book in books" :key="book.id">
                <template v-if="editingId === book.id">
                  <td class="small text-break">{{ book.id }}</td>
                  <td>
                    <input v-model="editForm.name" type="text" class="form-control" />
                  </td>
                  <td>
                    <input v-model.number="editForm.isbn" type="number" class="form-control" />
                  </td>
                  <td class="d-flex gap-2">
                    <button class="btn btn-success btn-sm" @click="saveBook(book.id)">Save</button>
                    <button class="btn btn-outline-secondary btn-sm" @click="cancelEdit">Cancel</button>
                  </td>
                </template>

                <template v-else>
                  <td class="small text-break">{{ book.id }}</td>
                  <td>{{ book.name }}</td>
                  <td>{{ book.isbn }}</td>
                  <td class="d-flex gap-2">
                    <button class="btn btn-primary btn-sm" @click="startEdit(book)">Edit</button>
                    <button class="btn btn-danger btn-sm" @click="deleteBook(book.id)">Delete</button>
                  </td>
                </template>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-else class="text-muted mb-0">No books found. Add some books first.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  updateDoc,
  where
} from 'firebase/firestore'
import db from '../firebase/init.js'

const books = ref([])
const whereBooks = ref([])
const orderedBooks = ref([])
const limitedBooks = ref([])
const loading = ref(false)
const feedbackMessage = ref('')
const errorMessage = ref('')
const whereMinIsbn = ref(1000)
const orderDirection = ref('asc')
const limitCount = ref(3)
const editingId = ref('')
const editForm = reactive({
  name: '',
  isbn: 0
})

const mapSnapshot = (snapshot) =>
  snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data()
  }))

const resetMessages = () => {
  feedbackMessage.value = ''
  errorMessage.value = ''
}

const loadAllBooks = async () => {
  loading.value = true
  resetMessages()
  try {
    const snapshot = await getDocs(query(collection(db, 'books'), orderBy('isbn', 'asc')))
    books.value = mapSnapshot(snapshot)
    feedbackMessage.value = 'All books refreshed successfully.'
  } catch (error) {
    errorMessage.value = `Failed to load books: ${error.message}`
  } finally {
    loading.value = false
  }
}

const runWhereQuery = async () => {
  resetMessages()
  try {
    const snapshot = await getDocs(
      query(collection(db, 'books'), where('isbn', '>', Number(whereMinIsbn.value || 0)))
    )
    whereBooks.value = mapSnapshot(snapshot)
    feedbackMessage.value = 'Where query executed successfully.'
  } catch (error) {
    errorMessage.value = `Where query failed: ${error.message}`
  }
}

const runOrderByQuery = async () => {
  resetMessages()
  try {
    const snapshot = await getDocs(
      query(collection(db, 'books'), orderBy('isbn', orderDirection.value))
    )
    orderedBooks.value = mapSnapshot(snapshot)
    feedbackMessage.value = 'OrderBy query executed successfully.'
  } catch (error) {
    errorMessage.value = `OrderBy query failed: ${error.message}`
  }
}

const runLimitQuery = async () => {
  resetMessages()
  try {
    const snapshot = await getDocs(
      query(
        collection(db, 'books'),
        orderBy('isbn', 'asc'),
        limit(Number(limitCount.value || 1))
      )
    )
    limitedBooks.value = mapSnapshot(snapshot)
    feedbackMessage.value = 'Limit query executed successfully.'
  } catch (error) {
    errorMessage.value = `Limit query failed: ${error.message}`
  }
}

const startEdit = (book) => {
  editingId.value = book.id
  editForm.name = book.name
  editForm.isbn = book.isbn
  resetMessages()
}

const cancelEdit = () => {
  editingId.value = ''
  editForm.name = ''
  editForm.isbn = 0
}

const saveBook = async (id) => {
  resetMessages()
  if (!editForm.name.trim()) {
    errorMessage.value = 'Book name cannot be empty.'
    return
  }
  if (Number.isNaN(Number(editForm.isbn))) {
    errorMessage.value = 'ISBN must be a valid number.'
    return
  }

  try {
    await updateDoc(doc(db, 'books', id), {
      name: editForm.name.trim(),
      isbn: Number(editForm.isbn)
    })
    feedbackMessage.value = 'Book updated successfully.'
    cancelEdit()
    await refreshAllQueries()
  } catch (error) {
    errorMessage.value = `Update failed: ${error.message}`
  }
}

const deleteBook = async (id) => {
  resetMessages()
  try {
    await deleteDoc(doc(db, 'books', id))
    feedbackMessage.value = 'Book deleted successfully.'
    if (editingId.value === id) {
      cancelEdit()
    }
    await refreshAllQueries()
  } catch (error) {
    errorMessage.value = `Delete failed: ${error.message}`
  }
}

const refreshAllQueries = async () => {
  await Promise.all([loadAllBooks(), runWhereQuery(), runOrderByQuery(), runLimitQuery()])
}

defineExpose({
  refreshAllQueries
})

onMounted(async () => {
  await refreshAllQueries()
})
</script>
