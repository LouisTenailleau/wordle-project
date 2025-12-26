<template>
  <nav class="navbar-modern">
    <div class="navbar-container">
      <router-link to="/" class="navbar-brand">
        <span class="brand-icon">🎯</span>
        <span class="brand-text">Motus</span>
      </router-link>
      
      <button 
        class="navbar-toggler" 
        @click="toggleMenu"
        :aria-expanded="isMenuOpen"
        aria-label="Toggle navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div class="navbar-menu" :class="{ 'menu-open': isMenuOpen }">
        <router-link to="/" class="nav-link" @click="closeMenu">
          <span>Accueil</span>
        </router-link>
        <router-link to="/stats" class="nav-link" @click="closeMenu">
          <span>Statistiques</span>
        </router-link>
        <router-link 
          to="/game" 
          class="nav-link nav-link-primary" 
          :class="{ 'nav-link-disabled': gameInProgress }"
          @click="handleJouerClick"
          :event="gameInProgress ? '' : 'click'"
        >
          <span>Jouer</span>
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navbar',
  data() {
    return {
      isMenuOpen: false
    };
  },
  computed: {
    gameInProgress() {
      return this.$store.state.gameInProgress;
    }
  },
  methods: {
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen;
    },
    closeMenu() {
      this.isMenuOpen = false;
    },
    handleJouerClick(event) {
      if (this.gameInProgress) {
        event.preventDefault();
        return;
      }
      this.closeMenu();
    }
  }
};
</script>

<style scoped>
.navbar-modern {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom: 1px solid rgba(102, 126, 234, 0.1);
}

.navbar-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: bold;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  transition: transform 0.3s ease;
}

.navbar-brand:hover {
  transform: scale(1.05);
}

.brand-icon {
  font-size: 1.8rem;
}

.brand-text {
  font-size: 1.5rem;
}

.navbar-toggler {
  display: none;
  flex-direction: column;
  gap: 4px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
}

.navbar-toggler span {
  width: 25px;
  height: 3px;
  background: #667eea;
  border-radius: 2px;
  transition: all 0.3s ease;
}

.navbar-menu {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-link {
  text-decoration: none;
  color: #555;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  transition: all 0.3s ease;
  position: relative;
}

.nav-link:hover {
  color: #667eea;
  background: rgba(102, 126, 234, 0.1);
}

.nav-link.router-link-active {
  color: #667eea;
  background: rgba(102, 126, 234, 0.1);
}

.nav-link-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white !important;
  padding: 0.6rem 1.5rem;
  box-shadow: 0 2px 10px rgba(102, 126, 234, 0.3);
}

.nav-link-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
}

.nav-link-disabled {
  opacity: 0.5;
  cursor: not-allowed !important;
  pointer-events: none;
  user-select: none;
}

.nav-link-disabled:hover {
  transform: none !important;
  box-shadow: 0 2px 10px rgba(102, 126, 234, 0.3) !important;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
}

@media (max-width: 768px) {
  .navbar-toggler {
    display: flex;
  }

  .navbar-container {
    padding: 1rem;
  }

  .navbar-menu {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(10px);
    flex-direction: column;
    padding: 1rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    transform: translateY(-10px);
    opacity: 0;
    pointer-events: none;
    transition: all 0.3s ease;
    gap: 0.5rem;
  }

  .navbar-menu.menu-open {
    transform: translateY(0);
    opacity: 1;
    pointer-events: all;
  }

  .nav-link {
    width: 100%;
    text-align: center;
    padding: 1rem;
  }

  .nav-link-primary {
    width: 100%;
  }
}
</style>