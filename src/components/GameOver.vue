<template>
  <div class="gameover-container">
    <div class="gameover-content">
      <div class="gameover-icon">😔</div>
      <h1 class="gameover-title">Échec</h1>
      <p class="gameover-message">Dommage ! Le mot à trouver était {{ secretWord }}.</p>
      <div class="gameover-actions">
          <router-link to="/game">
            <button type="button" class="btn-retry">
              Lancer une nouvelle partie
          </button>
        </router-link>
        <router-link to="/">
          <button type="button" class="btn-home">
            Retourner à la page d’accueil
          </button>
        </router-link>
      </div>
    </div>
    <div class="particles">
      <div v-for="i in 20" :key="i" class="particle" :style="getParticleStyle(i)"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: "GameOver",
  computed: {
    secretWord() {
      return this.$store.getters.lastGameSecretWord;
    }
  },
  methods: {
    getParticleStyle(index) {
      const delay = index * 0.1;
      const duration = 2 + Math.random() * 2;
      return {
        left: `${Math.random() * 100}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`
      };
    }
  }
};
</script>

<style scoped>
.gameover-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #eb3349 0%, #f45c43 100%);
  position: relative;
  overflow: hidden;
  padding: 2rem;
}

.gameover-content {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 30px;
  padding: 3rem;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  z-index: 1;
  animation: scaleIn 0.6s ease;
  max-width: 500px;
  width: 100%;
}

.gameover-icon {
  font-size: 5rem;
  margin-bottom: 1rem;
  animation: shake 0.5s ease;
}

.gameover-title {
  color: #eb3349;
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  animation: fadeInUp 0.6s ease 0.2s both;
}

.gameover-message {
  color: #555;
  font-size: 1.2rem;
  margin-bottom: 2rem;
  animation: fadeInUp 0.6s ease 0.4s both;
}

.gameover-actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
  animation: fadeInUp 0.6s ease 0.6s both;
}

.btn-retry {
  background: white;
  color: #eb3349;
  border: none;
  padding: 1rem 2.5rem;
  border-radius: 30px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.btn-retry:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

.btn-home {
  background: linear-gradient(135deg, #eb3349 0%, #f45c43 100%);
  border: none;
  color: white;
  padding: 1rem 2.5rem;
  border-radius: 30px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-home:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

.particles {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  z-index: 0;
}

.particle {
  position: absolute;
  width: 10px;
  height: 10px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  animation: float infinite;
}

@keyframes scaleIn {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-10px); }
  75% { transform: translateX(10px); }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0% {
    transform: translateY(100vh) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    transform: translateY(-100vh) rotate(360deg);
    opacity: 0;
  }
}

@media (max-width: 768px) {
  .gameover-content {
    padding: 2rem;
  }

  .gameover-title {
    font-size: 2.5rem;
  }

  .gameover-icon {
    font-size: 4rem;
  }
}
</style>

