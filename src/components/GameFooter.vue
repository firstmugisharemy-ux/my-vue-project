<template>
  <footer class="app-footer">
    <div class="footer-content">
      <p>&copy; {{ currentYear }} Arcade Mini Engine. All rights reserved.</p>
      <div class="footer-meta">
        <span>Built with Vue 3 SFC</span>
        <span class="divider">|</span>
        <span>Render Status: Stable</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.app-footer {
  background-color: #ffffff;
  border-top: 1px solid #e0e0e0;
  padding: 20px 0;
  margin-top: auto; /* Pushes footer to bottom if wrapper is flexbox container */
  width: 100%;
  font-family: Arial, sans-serif;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

p {
  color: #7f8c8d;
  font-size: 0.9rem;
  margin: 0;
}

.footer-meta {
  color: #95a5a6;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 8px;
}

.divider {
  color: #dcdde1;
}
</style>