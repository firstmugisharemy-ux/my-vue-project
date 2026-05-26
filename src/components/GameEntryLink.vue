<template>
  <div class="entry-container">
    <div class="welcome-box">
      <h2>Ready to Test Your Reflexes?</h2>
      <p>Dodge the red enemy square as long as you can. Your score increases over time, but getting hit drains your health!</p>
      
      <router-link to="/game" class="play-btn">
        <div class="controller-icon">
          <div class="d-pad"></div>
          <div class="action-buttons">
            <span class="dot red"></span>
            <span class="dot green"></span>
          </div>
        </div>
        <span>Play Game</span>
      </router-link>
    </div>
  </div>
</template>

<script setup>
// Ready for any landing page logic if needed later
</script>

<style scoped>
.entry-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
}

.welcome-box {
  background: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 16px;
  padding: 30px;
  max-width: 500px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

h2 {
  color: #2c3e50;
  margin-bottom: 10px;
}

p {
  color: #7f8c8d;
  font-size: 1rem;
  line-height: 1.5;
  margin-bottom: 25px;
}

.play-btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background-color: #2c3e50;
  color: white;
  text-decoration: none;
  padding: 12px 28px;
  font-size: 1.2rem;
  font-weight: bold;
  border-radius: 30px;
  transition: transform 0.2s, background-color 0.2s;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.play-btn:hover {
  background-color: #1a252f;
  transform: translateY(-2px);
}

/* Micro Controller Icon inside button */
.controller-icon {
  background-color: #ffffff;
  width: 36px;
  height: 20px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 4px;
  box-sizing: border-box;
}
.d-pad {
  background-color: #000;
  width: 8px;
  height: 8px;
  clip-path: polygon(35% 0%, 65% 0%, 65% 35%, 100% 35%, 100% 65%, 65% 65%, 65% 100%, 35% 100%, 35% 65%, 0% 65%, 0% 35%, 35% 35%);
}
.action-buttons { display: flex; gap: 2px; }
.dot { width: 4px; height: 4px; border-radius: 50%; }
.dot.red { background-color: #ff4d4d; }
.dot.green { background-color: #4da6ff; }
</style>