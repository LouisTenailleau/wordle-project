<template>
  <div class="defeat-container">
    <div class="defeat-content">
      <div class="defeat-icon">😔</div>
      <h1 class="defeat-title">Partie abandonnée</h1>
      <p class="defeat-message">Vous avez abandonné la partie. Le mot était {{ secretWord }}</p>
      
      <div class="defeat-actions">
        <router-link to="/">
          <button type="button" class="btn-primary-action">
            Retourner à la page d’accueil
          </button>
        </router-link>
        <router-link to="/game">
          <button type="button" class="btn-secondary-action">
            Lancer une nouvelle partie
          </button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Defeat",
  computed: {
    secretWord() {
      return this.$store.getters.lastGameSecretWord;
    }
  }
};
</script>

<style scoped>
.defeat-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  position: relative;
  overflow: hidden;
  padding: 2rem;
}

.defeat-content {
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

.defeat-icon {
  font-size: 5rem;
  margin-bottom: 1rem;
  animation: pulse 2s ease infinite;
}

.defeat-title {
  color: #f5576c;
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  animation: fadeInUp 0.6s ease 0.2s both;
}

.defeat-message {
  color: #555;
  font-size: 1.2rem;
  margin-bottom: 2rem;
  animation: fadeInUp 0.6s ease 0.4s both;
}

.defeat-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  animation: fadeInUp 0.6s ease 0.6s both;
}

.btn-primary-action {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border: none;
  color: white;
  padding: 1rem 2rem;
  border-radius: 30px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-primary-action:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

.btn-secondary-action {
  background: white;
  border: 2px solid #f5576c;
  color: #f5576c;
  padding: 1rem 2rem;
  border-radius: 30px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-secondary-action:hover {
  background: #f5576c;
  color: white;
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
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

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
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

@media (max-width: 768px) {
  .defeat-content {
    padding: 2rem;
  }

  .defeat-title {
    font-size: 2.5rem;
  }

  .defeat-icon {
    font-size: 4rem;
  }

  .defeat-actions {
    flex-direction: column;
  }

  .btn-primary-action,
  .btn-secondary-action {
    width: 100%;
  }
}
</style>

