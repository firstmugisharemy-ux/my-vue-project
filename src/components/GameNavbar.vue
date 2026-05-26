<template>
  <nav class="app-navbar">
    <div class="nav-brand">
      <span class="logo-emoji">🎮</span> My Vue 2D Engine
    </div>
    <div class="nav-links">
      <router-link to="/" class="nav-item" active-class="active">Home</router-link>
      <router-link to="/game" class="nav-item" active-class="active">Dashboard Game</router-link>
    </div>
  </nav>
</template>

<style scoped>
.app-navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #ffffff;
  padding: 0 30px;
  height: 60px;
  border-bottom: 1px solid #e0e0e0;
  font-family: Arial, sans-serif;
}

.nav-brand {
  font-size: 1.2rem;
  font-weight: 700;
  color: #2c3e50;
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-item {
  text-decoration: none;
  color: #666;
  font-weight: 500;
  font-size: 1rem;
  padding: 8px 12px;
  border-radius: 6px;
  transition: color 0.2s, background-color 0.2s;
}

.nav-item:hover {
  color: #2c3e50;
  background-color: #f5f7f8;
}

.nav-item.active {
  color: #2c3e50;
  font-weight: 700;
  background-color: #e8ecef;
}
</style>