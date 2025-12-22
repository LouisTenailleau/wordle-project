<template>
  <div class="chrono-card">
    <!-- Icône du chronomètre -->
    <div class="chrono-icon">
      <svg
          width="60"
          height="60"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
      >
        <circle cx="12" cy="13" r="8"></circle>
        <path d="M12 9v4l2 2"></path>
        <path d="M8 4h8"></path>
        <path d="M12 2v2"></path>
      </svg>
    </div>

    <!-- Message informatif -->
    <p class="chrono-message">
      Temps restant pour trouver le mot
    </p>

    <!-- Affichage du temps -->
    <h2 class="chrono-time">
      {{ minutes }} : {{ secondes }}
    </h2>

    <!-- Boutons d'action -->
    <div class="chrono-buttons">
      <!-- Bouton abandonner (X rouge) -->
      <button
          @click="abandonner"
          class="btn btn-danger chrono-btn"
          :disabled="!estEnCours"
          title="Abandonner"
      >
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            stroke-width="2"
        >
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>

      <!-- Bouton recommencer une nouvelle tentative (icône refresh) -->
      <button
          @click="recommencer"
          class="btn btn-secondary chrono-btn"
          title="Recommencer"
      >
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            stroke-width="2"
        >
          <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
          <path d="M21 3v5h-5"></path>
          <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
          <path d="M3 21v-5h5"></path>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

// Durée initiale en secondes (10 minutes = 600 secondes)
const DUREE_INITIALE = 600
const tempsRestant = ref(DUREE_INITIALE)
const estEnCours = ref(true)
let intervalId = null

// Définir les emits pour communiquer avec le parent
const emit = defineEmits(['temps-ecoule', 'abandonner', 'nouvelle-tentative'])

// Format avec zéro devant si nécessaire
const minutes = computed(() => {
  const min = Math.floor(tempsRestant.value / 60)
  return min.toString().padStart(2, '0')
})

const secondes = computed(() => {
  const sec = tempsRestant.value % 60
  return sec.toString().padStart(2, '0')
})

// Démarrer le chronomètre
const demarrer = () => {
  if (intervalId) return // Éviter les doublons

  estEnCours.value = true
  intervalId = setInterval(() => {
    if (tempsRestant.value > 0) {
      tempsRestant.value--
    } else {
      arreter()
      emit('temps-ecoule')
    }
  }, 1000)
}

// Arrêter le chronomètre
const arreter = () => {
  estEnCours.value = false
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
  }
}

// Abandonner la partie
const abandonner = () => {
  arreter()
  emit('abandonner')
}

// Recommencer une nouvelle tentative
const recommencer = () => {
  arreter()
  tempsRestant.value = DUREE_INITIALE
  demarrer()
  emit('nouvelle-tentative')
}

// Exposer les méthodes pour le parent
defineExpose({
  recommencer,
  arreter
})

onMounted(() => {
  demarrer()
})

onUnmounted(() => {
  arreter()
})
</script>

<style scoped>
.chrono-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 1.25rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  text-align: center;
  min-width: 200px;
  max-width: 280px;
  width: 100%;
  flex-shrink: 0;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}

.chrono-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
}

.chrono-icon {
  margin-bottom: 0.75rem;
  display: flex;
  justify-content: center;
  align-items: center;
}

.chrono-icon svg {
  color: #2c3e50;
}

.chrono-message {
  color: #6c757d;
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
  line-height: 1.2;
}

.chrono-time {
  font-size: 2rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 1rem;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.05em;
  min-height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.3s ease;
}

.chrono-buttons {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  flex-wrap: nowrap;
}

.chrono-btn {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.chrono-btn:hover:not(:disabled) {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.chrono-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.chrono-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.chrono-btn svg {
  flex-shrink: 0;
}

/* Responsive pour petits écrans */
@media (max-width: 768px) {
  .chrono-card {
    min-width: 180px;
    max-width: 240px;
    padding: 0.75rem;
  }

  .chrono-icon svg {
    width: 50px;
    height: 50px;
  }

  .chrono-time {
    font-size: 1.75rem;
  }

  .chrono-message {
    font-size: 0.8rem;
  }

  .chrono-btn {
    width: 40px;
    height: 40px;
  }

  .chrono-btn svg {
    width: 18px;
    height: 18px;
  }
}

@media (max-width: 576px) {
  .chrono-card {
    min-width: 160px;
    max-width: 200px;
    padding: 0.5rem;
  }

  .chrono-time {
    font-size: 1.5rem;
    min-height: 2rem;
  }

  .chrono-buttons {
    gap: 0.5rem;
  }
}
</style>