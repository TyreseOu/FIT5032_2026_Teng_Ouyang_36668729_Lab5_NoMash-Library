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
      const books = [
        { title: 'JavaScript高级程序设计' },
        { title: 'Node.js实战' },
        { title: 'CSS权威指南' }
      ];

      try {
        const response = await axios.post(
          'https://1309332115-ce2fcys5r2.ap-shanghai.tencentscf.com',
          books  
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