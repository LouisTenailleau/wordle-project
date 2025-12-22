<template>
  <div class="game-container" :class="{ 'game-finished': isFinished, 'game-won': isWin, 'game-lost': isFinished && !isWin }">
    <transition name="fade">
      <div v-if="showInvalidToast" class="toast-notification">
        Ce mot n'existe pas !
      </div>
    </transition>
    <div class="game-header">
      <div v-if="startTime" class="game-start-info">
        <small>Partie commencée le {{ formattedStartDate }}</small>
      </div>
      <div class="game-controls">
        <TempsRestant :key="timerKey" ref="tempsRestantRef" @temps-ecoule="handleTempsEcoule" @abandonner="abandonGame" @nouvelle-tentative="handleNouvelleTentative" />
        <button 
          type="button" 
          class="btn-abandon" 
          @click="abandonGame" 
          :disabled="isFinished"
        >
          <span>Abandonner</span>
        </button>
      </div>
    </div>

    <transition name="victory">
      <div v-if="isWin" class="victory-banner">
        <div class="victory-content">
          <div class="victory-icon">🎉</div>
          <h2 class="victory-title">Victoire !</h2>
          <p class="victory-message">Félicitations, vous avez trouvé le mot !</p>
        </div>
      </div>
    </transition>

    <div class="words-container">
      <transition-group name="word" tag="div" class="submitted-words">
        <WordDisplay
          v-for="(word, index) in submittedWords"
          :key="index"
          :letters="word"
          :maxLength="5"
          class="word-item"
        />
      </transition-group>
    </div>

    <transition name="current-word">
      <WordDisplay
        v-if="!isFinished"
        :letters="currentLetters"
        :maxLength="5"
        class="current-word-display"
        :class="{ 'shake-error': isInvalidWord }"
        @letter-pressed="addLetter"
        @delete="removeLetter"
        @enter="handleEnter"
      />
    </transition>

    <transition name="keyboard">
      <VirtualKeyboardInput
        v-if="!isFinished"
        :absent-letters="absentLetters"
        @letter-pressed="addLetter"
        @enter="handleEnter"
        @delete="removeLetter"
      />
    </transition>

    <transition name="button">
      <div v-if="isFinished" class="game-actions">
        <router-link to="/">
          <button type="button" class="btn-home">
            <span>Revenir à la page principale</span>
          </button>
        </router-link>
      </div>
    </transition>
  </div>
</template>


<script>
import axios from 'axios';
import WordDisplay from '@/components/WordDisplay.vue';
import VirtualKeyboardInput from '@/components/VirtualKeyboardInput.vue';
import TempsRestant from '@/components/TempsRestant.vue';

export default {
  components: { WordDisplay, VirtualKeyboardInput, TempsRestant },

  data() {
    return {
      currentWord: "",
      submittedWords: [],
      secretWord: "",
      baseUrl: "https://vue-project-backend-eta.vercel.app",
      startTime: null,
      isFinished: false,
      maxAttempts: 6,
      absentLetters: new Set(),
      isWin: false,
      isInvalidWord: false,
      showInvalidToast: false,
      timerKey: 0,
    };
  },

  async mounted() {
    await this.loadNewGame();
  },

  computed: {
    currentLetters() {
      return this.currentWord
        .split("")
        .map(l => ({ letter: l.toUpperCase(), status: "current" }));
    },
    formattedStartDate() {
      return this.startTime
        ? new Date(this.startTime).toLocaleString()
        : "";
    }
  },

  methods: {
    async loadNewGame() {
      try {
        const { data } = await axios.get(`${this.baseUrl}/api/new-game`);
        this.secretWord = data.word || "";
        console.log("Mot secret à deviner:", this.secretWord.toUpperCase());
        this.startTime = Date.now();
        this.isFinished = false;
        this.isWin = false;
        this.submittedWords = [];
        this.currentWord = "";
        this.absentLetters.clear();
        this.timerKey += 1; 

      } catch (e) {
        console.error("Erreur new-game", e);
      }
    },
    
    handleTempsEcoule() {
      if (this.isFinished) return;
      this.finishGame("échec", this.submittedWords.length);
      this.$router.push("/gameover");
    },

    async handleNouvelleTentative() {
      await this.loadNewGame();
    },

    addLetter(letter) {
      if (this.isFinished || this.currentWord.length >= 5) return;
      this.currentWord += letter.toUpperCase();
    },

    removeLetter() {
      if (this.isFinished) return;
      this.currentWord = this.currentWord.slice(0, -1);
    },
  
    triggerInvalidWord() {
          this.isInvalidWord = true;
          this.showInvalidToast = true;
          
          setTimeout(() => {
            this.isInvalidWord = false;
          }, 500);

          setTimeout(() => {
            this.showInvalidToast = false;
          }, 2000);
    },

    async handleEnter() {
      if (this.isFinished || this.currentWord.length !== 5) return;

      try {
        const { data } = await axios.post(
          `${this.baseUrl}/api/check-word`,
          { word: this.currentWord.toLowerCase() }
        );

        if (!data.isWord) {
          this.triggerInvalidWord();
          return;
        }

        const evaluated = this.compareWords(
          this.currentWord,
          this.secretWord
        );

        evaluated.forEach(l => {
          if (l.status === "absent") {
            this.absentLetters.add(l.letter);
          }
        });

        const attemptNumber = this.submittedWords.length + 1;
        this.submittedWords.push(evaluated);

        if (this.currentWord.toLowerCase() === this.secretWord.toLowerCase()) {
          this.finishGame("succès", attemptNumber);
        } else if (attemptNumber >= this.maxAttempts) {
          this.finishGame("échec", attemptNumber);
          this.$router.push("/gameover");
        }

        this.currentWord = "";
      } catch (e) {
        console.error("Erreur check-word", e);
      }
    },

    compareWords(guess, secret) {
      const result = [];
      const secretLetters = secret.toLowerCase().split("");
      const used = Array(secretLetters.length).fill(false);

      for (let i = 0; i < 5; i++) {
        if (guess[i].toLowerCase() === secretLetters[i]) {
          result[i] = { letter: guess[i].toUpperCase(), status: "correct" };
          used[i] = true;
        }
      }

      for (let i = 0; i < 5; i++) {
        if (result[i]) continue;

        const idx = secretLetters.findIndex(
          (l, j) => l === guess[i].toLowerCase() && !used[j]
        );

        if (idx !== -1) {
          result[i] = { letter: guess[i].toUpperCase(), status: "present" };
          used[idx] = true;
        } else {
          result[i] = { letter: guess[i].toUpperCase(), status: "absent" };
        }
      }

      return result;
    },

    abandonGame() {
      if (this.isFinished) return;
      this.finishGame("abandoned", this.submittedWords.length);
      this.$router.push("/defeat");
    },

    finishGame(result, attempts) {
      this.isFinished = true;
      this.isWin = result === "succès";
      const endTime = Date.now();
      const durationSeconds = Math.round(
        (endTime - this.startTime) / 1000
      );

      // Arrêter le chronomètre quand la partie se termine
      if (this.$refs.tempsRestantRef) {
        this.$refs.tempsRestantRef.arreter();
      }

      this.$store.commit("addGame", {
        date: new Date(this.startTime).toISOString(),
        durationSeconds,
        attempts,
        result,
        word: this.secretWord,
        isWin: this.isWin
      });
    }
  }
};
</script>

<style scoped>
.game-container {
  min-height: 100vh;
  padding: 2rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  transition: background 0.6s ease;
  position: relative;
  overflow-x: hidden;
}

.game-container.game-won {
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
}

.game-container.game-lost {
  background: linear-gradient(135deg, #eb3349 0%, #f45c43 100%);
}

.game-header {
  width: 100%;
  max-width: 1200px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
  gap: 1rem;
  flex-wrap: wrap;
}

.game-start-info {
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.9rem;
}

.game-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn-abandon {
  background: rgba(255, 255, 255, 0.2);
  border: 2px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 0.5rem 1.5rem;
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.btn-abandon:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.btn-abandon:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.victory-banner {
  width: 100%;
  max-width: 600px;
  margin-bottom: 2rem;
  animation: slideDown 0.6s ease;
}

.victory-content {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  animation: scaleIn 0.5s ease;
}

.victory-icon {
  font-size: 4rem;
  animation: bounce 1s ease infinite;
  margin-bottom: 1rem;
}

.victory-title {
  color: #11998e;
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  animation: fadeInUp 0.6s ease 0.2s both;
}

.victory-message {
  color: #555;
  font-size: 1.1rem;
  animation: fadeInUp 0.6s ease 0.4s both;
}

.words-container {
  width: 100%;
  max-width: 600px;
  margin-bottom: 1.5rem;
}

.submitted-words {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-items: center;
}

.word-item {
  animation: slideInLeft 0.4s ease;
}

.current-word-display {
  margin-bottom: 2rem;
}

.game-actions {
  margin-top: 2rem;
  animation: fadeInUp 0.6s ease;
}

.btn-home {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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

/* Transitions */
.victory-enter-active, .victory-leave-active {
  transition: all 0.6s ease;
}

.victory-enter-from {
  opacity: 0;
  transform: translateY(-30px) scale(0.9);
}

.victory-leave-to {
  opacity: 0;
  transform: translateY(-30px) scale(0.9);
}

.word-enter-active {
  transition: all 0.4s ease;
}

.word-enter-from {
  opacity: 0;
  transform: translateX(-50px);
}

.current-word-enter-active, .current-word-leave-active {
  transition: all 0.3s ease;
}

.current-word-enter-from, .current-word-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

.keyboard-enter-active, .keyboard-leave-active {
  transition: all 0.4s ease;
}

.keyboard-enter-from, .keyboard-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

.button-enter-active {
  transition: all 0.5s ease;
}

.button-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

/* Animations */
@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}


.toast-notification {
  position: absolute;
  top: 15%;
  left: 50%;
  transform: translateX(-50%);
  background-color: #333;
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
  font-weight: bold;
  z-index: 100;
  box-shadow: 0 4px 10px rgba(0,0,0,0.3);
}

.shake-error {
  animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
  /* Optional: Make the letters glow red */
  filter: drop-shadow(0 0 5px rgba(255, 0, 0, 0.5)); 
}

@keyframes shake {
  10%, 90% { transform: translate3d(-1px, 0, 0); }
  20%, 80% { transform: translate3d(2px, 0, 0); }
  30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
  40%, 60% { transform: translate3d(4px, 0, 0); }
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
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

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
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

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Responsive */
@media (max-width: 768px) {
  .game-container {
    padding: 1rem 0.5rem;
  }

  .game-header {
    flex-direction: column;
    align-items: center;
  }

  .victory-content {
    padding: 1.5rem;
  }

  .victory-title {
    font-size: 2rem;
  }

  .victory-icon {
    font-size: 3rem;
  }
}

@media (max-width: 576px) {
  .game-controls {
    flex-direction: column;
    width: 100%;
  }

  .btn-abandon {
    width: 100%;
  }
}
</style>

