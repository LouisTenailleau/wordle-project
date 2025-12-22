<template>
  <div class="home-container">
    <div class="home-content">
      <div class="home-header">
        <h1 class="home-title">🎯 Motus</h1>
        <p class="home-subtitle">Trouvez le mot mystère en 6 tentatives !</p>
      </div>

      <div class="home-actions">
        <router-link to="/game">
          <button type="button" class="btn-primary-home">
            <span>Jouer</span>
          </button>
        </router-link>

        <router-link to="/stats">
          <button type="button" class="btn-secondary-home">
            <span>Consulter les statistiques</span>
          </button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Home"
};
</script>

<style scoped>
.home-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem 1rem;
  position: relative;
  overflow-x: hidden;
  overflow-y: visible;

}

.home-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="2" fill="rgba(255,255,255,0.1)"/></svg>');
  opacity: 0.3;
  animation: float 20s infinite linear;
}

.home-content {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 30px;
  padding: 3rem;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  z-index: 1;
  animation: scaleIn 0.6s ease;
  max-width: 500px;
  width: 100%;
  backdrop-filter: blur(10px);
}

.home-header {
  margin-bottom: 2.5rem;
  animation: fadeInUp 0.6s ease;
}

.home-title {
  font-size: 4rem;
  font-weight: bold;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
  animation: bounce 2s ease infinite;
}

.home-subtitle {
  color: #555;
  font-size: 1.2rem;
  margin: 0;
  animation: fadeInUp 0.6s ease 0.2s both;
}

.home-actions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  animation: fadeInUp 0.6s ease 0.4s both;
}

.btn-primary-home {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
  padding: 1.25rem 2.5rem;
  border-radius: 30px;
  font-size: 1.2rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  width: 100%;
}

.btn-primary-home:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 25px rgba(102, 126, 234, 0.6);
}

.btn-secondary-home {
  background: white;
  border: 2px solid #667eea;
  color: #667eea;
  padding: 1rem 2rem;
  border-radius: 30px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
}

.btn-secondary-home:hover {
  background: #667eea;
  color: white;
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

@keyframes scaleIn {
  from {
    transform: scale(0.9);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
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

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes float {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(-100px);
  }
}

@media (max-width: 768px) {
  .home-content {
    padding: 2rem 1.5rem;
  }

  .home-title {
    font-size: 3rem;
  }

  .home-subtitle {
    font-size: 1rem;
  }

  .btn-primary-home {
    font-size: 1.1rem;
    padding: 1rem 2rem;
  }
}

@media (max-width: 576px) {
  .home-container {
    padding: 1rem;
  }

  .home-content {
    padding: 1.5rem;
  }

  .home-title {
    font-size: 2.5rem;
  }
}
</style>
