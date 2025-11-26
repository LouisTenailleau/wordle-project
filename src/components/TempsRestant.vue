<template>
  <div class="card text-center p-4 shadow-sm" style="max-width: 350px; margin-left: 2rem; border-radius: 15px;">
    <!-- Icône du chronomètre -->
    <div class="mb-3">
      <svg
          width="80"
          height="80"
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
    <p class="text-muted mb-2" style="font-size: 0.95rem; font-weight: 500;">
      Temps restant pour trouver le mot
    </p>

    <!-- Affichage du temps -->
    <h2 class="mb-3" style="font-size: 2.5rem; font-weight: bold; color: #2c3e50;">
      {{ minutes }} : {{ secondes }}
    </h2>

    <!-- Boutons d'action -->
    <div class="d-flex justify-content-center gap-3">
      <!-- Bouton arrêter (X rouge) -->
      <button
          @click="arreter"
          class="btn btn-danger rounded-circle"
          style="width: 50px; height: 50px;"
          :disabled="!estEnCours"
      >
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            stroke-width="2"
        >
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>

      <!-- Bouton recommencer (icône refresh) -->
      <button
          @click="recommencer"
          class="btn btn-secondary rounded-circle"
          style="width: 50px; height: 50px;"
      >
        <svg
            width="24"
            height="24"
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
      // Vous pouvez ajouter ici une alerte ou un événement de fin de jeu
      alert('Temps écoulé !')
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

// Recommencer une nouvelle tentative
const recommencer = () => {
  arreter()
  tempsRestant.value = DUREE_INITIALE
  demarrer()
}

onMounted(() => {
  demarrer()
})

onUnmounted(() => {
  arreter()
})
</script>

<style scoped>
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.gap-3 {
  gap: 1rem;
}
</style>