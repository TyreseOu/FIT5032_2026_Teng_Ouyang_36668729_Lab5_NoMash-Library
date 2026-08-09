<template>
  <div id="app">
    <h1>Book Counter</h1>

    <button @click="getBookCount">
      Get Book Count
    </button>

    <p v-if="count !== null">
      Total number of books: {{ count }}
    </p>

    <p v-else-if="error">
      Error: {{ error }}
    </p>

    <p v-else>
      Click the button to get book count
    </p>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      count: null,
      error: null
    };
  },

  methods: {
    async getBookCount() {
      try {
        const response = await axios.post(
          'https://1309332115-e9shtk6k1h.ap-hongkong.tencentscf.com'
        );

        this.count = response.data.count;
        this.error = null;

      } catch (error) {
        console.error('Error fetching book count:', error);
        this.error = error.message || '请求失败';
        this.count = null;
      }
    }
  }
};
</script>