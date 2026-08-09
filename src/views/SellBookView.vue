<template>
  <div class="sell-container">
    <h1>Online Bookstore - Inventory Management</h1>
    <p class="subtitle">Cloud Function Sell Operation (Mock Firestore)</p>

    <hr>

    <div class="section">
      <h2>Current Inventory (Mock Firestore)</h2>
      <table class="stock-table">
        <thead>
          <tr>
            <th>Book Title</th>
            <th>Stock</th>
            <th>Price (USD)</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, bookId) in currentStock" :key="bookId">
            <td><strong>{{ typeof item === 'object' ? item.title : bookId }}</strong></td>
            
            <td :class="{ 'low-stock': (typeof item === 'object' ? item.stock : item) < 3 }">
              {{ typeof item === 'object' ? item.stock : item }}
            </td>
            
            <td>$29.99</td>
            
            <td>
              <button 
                @click="sellBook(bookId, 1)" 
                :disabled="(typeof item === 'object' ? item.stock : item) < 1 || loading"
                class="btn-buy"
              >
                Buy 1
              </button>
              <button 
                @click="sellBook(bookId, 2)" 
                :disabled="(typeof item === 'object' ? item.stock : item) < 2 || loading"
                class="btn-buy"
              >
                Buy 2
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <hr>

    <div class="section" v-if="lastTransaction">
      <h2>Latest Transaction</h2>
      <div class="transaction-card">
        <div class="transaction-header">
          <span class="badge success">Success</span>
          <span class="transaction-id">Transaction ID: {{ lastTransaction.id }}</span>
        </div>
        <div class="transaction-details">
          <div class="detail-row">
            <span class="label">Book</span>
            <span class="value">{{ lastTransaction.book }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Quantity</span>
            <span class="value">{{ lastTransaction.quantity }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Total Price</span>
            <span class="value">${{ lastTransaction.totalPrice.toFixed(2) }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Timestamp</span>
            <span class="value">{{ formatTime(lastTransaction.timestamp) }}</span>
          </div>
        </div>
      </div>

      <div class="inventory-change">
        <h3>Stock Change Comparison</h3>
        <div class="change-bars">
          <div class="bar-item">
            <span class="bar-label">Before</span>
            <div class="bar-container">
              <div class="bar before" :style="{ width: (lastInventory.before / 10 * 100) + '%' }">
                {{ lastInventory.before }}
              </div>
            </div>
          </div>
          <div class="bar-item">
            <span class="bar-label">After</span>
            <div class="bar-container">
              <div class="bar after" :style="{ width: (lastInventory.after / 10 * 100) + '%' }">
                {{ lastInventory.after }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section" v-if="allBooksSnapshot && Object.keys(allBooksSnapshot).length > 0">
      <h2>All Books Stock Snapshot (After Transaction)</h2>
      <div class="snapshot-grid">
        <div 
          v-for="(item, bookId) in allBooksSnapshot" 
          :key="bookId"
          class="snapshot-item"
          :class="{ 'updated': bookId === lastTransaction?.bookId }"
        >
          <span class="book-name">{{ typeof item === 'object' ? item.title : bookId }}</span>
          <span class="book-stock">{{ typeof item === 'object' ? item.stock : item }}</span>
          <span v-if="bookId === lastTransaction?.bookId" class="updated-tag">Updated</span>
        </div>
      </div>
    </div>

    <div v-if="loading" class="loading-overlay">
      Processing...
    </div>
  </div>
</template>

<script>
import axios from 'axios';

const SELL_URL = 'https://1309332115-ljvvmvl9yx.ap-hongkong.tencentscf.com';

export default {
  name: 'SellBookView',
  data() {
    return {
      currentStock: {},  
      lastTransaction: null,
      lastInventory: null,
      allBooksSnapshot: null,
      loading: false
    };
  },
  mounted() {
    this.loadInventory(); 
  },
  methods: {
    async loadInventory() {
      this.loading = true;
      try {
        const res = await axios.get(SELL_URL, { timeout: 10000 });
        if (res.data.firebaseConnected === false) {
          console.error('Firebase not connected:', res.data.error);
          return;
        }
        if (res.data.inventory) {
          this.currentStock = res.data.inventory;
        }
      } catch (error) {
        console.error('Failed to load inventory:', error);
      } finally {
        this.loading = false;
      }
    },

    async sellBook(bookId, quantity) {
      this.loading = true;
      this.lastTransaction = null;

      try {
        const response = await axios.post(SELL_URL, {
          book: bookId,
          quantity: quantity
        }, {
          timeout: 10000
        });

        const data = response.data;

        if (data.success) {
          this.currentStock = { ...data.allBooksStock };
          this.lastTransaction = data.transaction;
          this.lastInventory = data.inventory;
          this.allBooksSnapshot = data.allBooksStock;
        } else {
          alert('Transaction failed: ' + data.error);
        }
      } catch (error) {
        console.error('Request failed:', error);
        let errMsg = 'Network request failed';
        if (error.response) {
          const data = error.response.data;
          errMsg = data.error || data.message || 'Server error';
        }
        alert('Error: ' + errMsg);
      } finally {
        this.loading = false;
      }
    },

    formatTime(timestamp) {
      const date = new Date(timestamp);
      return date.toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    }
  }
};
</script>

<style scoped>
.sell-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

h1 {
  color: #2c3e50;
  text-align: center;
}

.subtitle {
  text-align: center;
  color: #7f8c8d;
  font-size: 14px;
}

hr {
  margin: 30px 0;
  border: 1px solid #ecf0f1;
}

.section {
  margin: 20px 0;
}

.stock-table {
  width: 100%;
  border-collapse: collapse;
  margin: 15px 0;
}

.stock-table th,
.stock-table td {
  padding: 12px 15px;
  border: 1px solid #ddd;
  text-align: center;
}

.stock-table th {
  background-color: #3498db;
  color: white;
}

.stock-table tr:nth-child(even) {
  background-color: #f9f9f9;
}

.low-stock {
  color: #e74c3c;
  font-weight: bold;
}

.btn-buy {
  background-color: #2ecc71;
  color: white;
  border: none;
  padding: 5px 12px;
  border-radius: 4px;
  cursor: pointer;
  margin: 2px;
  font-size: 12px;
}

.btn-buy:hover:not(:disabled) {
  background-color: #27ae60;
}

.btn-buy:disabled {
  background-color: #bdc3c7;
  cursor: not-allowed;
}

.transaction-card {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 20px;
  border-left: 4px solid #2ecc71;
  margin: 15px 0;
}

.transaction-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}

.badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: bold;
}

.badge.success {
  background: #2ecc71;
  color: white;
}

.transaction-id {
  font-family: monospace;
  font-size: 14px;
  color: #2c3e50;
}

.transaction-details {
  margin-top: 15px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
  border-bottom: 1px solid #ecf0f1;
}

.detail-row .label {
  color: #7f8c8d;
}

.detail-row .value {
  font-weight: bold;
  color: #2c3e50;
}

.inventory-change {
  margin-top: 20px;
  background: #f0f4f8;
  padding: 15px 20px;
  border-radius: 8px;
}

.change-bars {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bar-item {
  display: flex;
  align-items: center;
  gap: 15px;
}

.bar-label {
  width: 70px;
  font-size: 14px;
  color: #2c3e50;
}

.bar-container {
  flex: 1;
  height: 24px;
  background: #ecf0f1;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
}

.bar {
  height: 100%;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 8px;
  font-size: 12px;
  color: white;
  font-weight: bold;
  transition: width 0.5s ease;
}

.bar.before {
  background: #f39c12;
}

.bar.after {
  background: #2ecc71;
}

.snapshot-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 15px;
  margin-top: 15px;
}

.snapshot-item {
  background: #f8f9fa;
  padding: 12px 16px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.snapshot-item.updated {
  border-color: #2ecc71;
  background: #eafaf1;
}

.book-name {
  font-weight: bold;
  color: #2c3e50;
  font-size: 14px;
  text-align: center;
}

.book-stock {
  font-size: 20px;
  font-weight: bold;
  color: #3498db;
  margin: 5px 0;
}

.updated-tag {
  font-size: 12px;
  color: #27ae60;
}

.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  z-index: 999;
}
</style>