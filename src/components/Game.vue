<template>
  <div class="game-container" :class="{ 'game-finished': isFinished, 'game-won': isWin, 'game-lost': isFinished && !isWin }">
    
    <transition name="fade">
      <div v-if="showInvalidToast" class="toast-notification">
        Ce mot n'existe pas !
      </div>
    </transition>

    <div class="game-card">
      
      <div class="play-area">
        
        <transition name="victory">
          <div v-if="isWin" class="victory-banner">
            <div class="victory-content">
              <div class="victory-icon">🎉</div>
              <h2 class="victory-title">Bravo! Vous avez trouvé le mot {{ secretWord.toUpperCase() }}</h2>
              <button class="btn-restart-win" @click="handleNouvelleTentative">
                Lancer une nouvelle partie
              </button>
            </div>
          </div>
        </transition>

        <div class="words-wrapper">
          <div class="words-scroll-area">
            
            <transition-group name="word" tag="div" class="submitted-words">
              <WordDisplay
                v-for="(word, index) in submittedWords"
                :key="index"
                :letters="word"
                :maxLength="5"
                class="word-item"
              />
            </transition-group>

            <transition name="current-word">
              <div 
                v-if="!isFinished && !isLoading" 
                class="current-word-display" 
                :class="{ 'shake-error': isInvalidWord }"
              >
                <PhysicalKeyboardInput
                  v-model="currentWord"
                  :maxLength="5"
                  @enter="handleEnter"
                />
              </div>
            </transition>

          </div>
        </div>

        <div class="keyboard-section">
           <transition name="keyboard">
            <VirtualKeyboardInput
              v-if="!isFinished && !isLoading"
              :absent-letters="absentLetters"
              :present-letters="presentLetters"
              :correct-letters="correctLetters"
              @letter-pressed="addLetter"
              @enter="handleEnter"
              @delete="removeLetter"
            />
          </transition>
        </div>
      </div>

      <div class="info-sidebar">
        
        <div class="info-header">
          <h2 class="game-title">Motus</h2>
          <div v-if="startTime" class="game-date">
            Partie commencée le {{ formattedStartDate }}
          </div>
        </div>

        <div class="timer-container">
           <TempsRestant 
             :key="timerKey" 
             ref="tempsRestantRef" 
             @temps-ecoule="handleTempsEcoule" 
             @abandonner="abandonGame" 
             @nouvelle-tentative="handleNouvelleTentative" 
           />
        </div>

        <div class="controls-container">
          <button 
            v-if="!isWin"
            type="button" 
            class="btn-abandon" 
            @click="abandonGame" 
            :disabled="isFinished"
          >
            Abandonner
          </button>
          
          <router-link v-if="isFinished" to="/" class="link-home">
            <button type="button" class="btn-home">
              Retourner à la page d’accueil
            </button>
          </router-link>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
import axios from 'axios';
import WordDisplay from '@/components/WordDisplay.vue';
import VirtualKeyboardInput from '@/components/VirtualKeyboardInput.vue';
import PhysicalKeyboardInput from '@/components/PhysicalKeyboardInput.vue';
import TempsRestant from '@/components/TempsRestant.vue';

export default {
  components: { WordDisplay, VirtualKeyboardInput, TempsRestant, PhysicalKeyboardInput },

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
      presentLetters: new Set(),
      correctLetters: new Set(),
      isWin: false,
      isInvalidWord: false,
      showInvalidToast: false,
      timerKey: 0,
      isLoading: true, // État de chargement
    };
  },

  async mounted() {
    await this.loadNewGame();
  },

  beforeUnmount() {
    // Si la partie est toujours en cours quand on quitte la page, la marquer comme abandonnée
    if (!this.isFinished && this.startTime) {
      this.finishGame("abandoned", this.submittedWords.length);
    }
  },

  computed: {
    currentLetters() {
      return this.currentWord
        .split("")
        .map(l => ({ letter: l.toUpperCase(), status: "current" }));
    },
    formattedStartDate() {
      if (!this.startTime) return "";
      return new Date(this.startTime).toLocaleString('fr-FR');
    }
  },

  methods: {
    async loadNewGame() {
      this.isLoading = true; // Début du chargement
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
        this.presentLetters.clear();
        this.correctLetters.clear();
        this.timerKey += 1;
        this.$store.commit('setGameInProgress', true);
      } catch (e) {
        console.error("Erreur new-game", e);
      } finally {
        this.isLoading = false; // Fin du chargement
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
          setTimeout(() => { this.isInvalidWord = false; }, 500);
          setTimeout(() => { this.showInvalidToast = false; }, 2000);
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

        const evaluated = this.compareWords(this.currentWord, this.secretWord);

        evaluated.forEach(l => {
          const letter = l.letter;

          if (l.status === "correct") {
            this.correctLetters.add(letter);
            this.presentLetters.delete(letter);
            this.absentLetters.delete(letter);
          }
          else if (l.status === "present") {
            if (!this.correctLetters.has(letter)) {
              this.presentLetters.add(letter);
              this.absentLetters.delete(letter);
            }
          }
          else if (l.status === "absent") {
            if (!this.correctLetters.has(letter) && !this.presentLetters.has(letter)) {
              this.absentLetters.add(letter);
            }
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
        const idx = secretLetters.findIndex((l, j) => l === guess[i].toLowerCase() && !used[j]);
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
      const durationSeconds = Math.round((endTime - this.startTime) / 1000);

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

      this.$store.commit('setGameInProgress', false);
    }
  }
};
</script>

<style scoped>
/* BACKGROUND */
.game-container {
  min-height: 100vh;
  width: 100vw;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  transition: background 0.6s ease;
  padding: 2rem;
  box-sizing: border-box;
  position: relative;
}

.game-container.game-won { background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%); }
.game-container.game-lost { background: linear-gradient(135deg, #eb3349 0%, #f45c43 100%); }

/* MAIN CARD */
.game-card {
  display: flex;
  flex-direction: row;
  width: 100%;
  max-width: 1100px;
  height: 85vh;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 30px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

/* LEFT PANEL */
.play-area {
  flex: 2;
  display: flex;
  flex-direction: column;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  position: relative;
}

.words-wrapper {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  overflow-y: auto;
  padding: 2rem;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
}

.words-scroll-area {
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.submitted-words {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
  align-items: center;
}

.current-word-display {
  display: flex;
  justify-content: center;
  margin-top: 0.5rem;
  width: 100%;
}

.keyboard-section {
  padding: 1.5rem;
  background: rgba(0, 0, 0, 0.1);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: center;
}

/* RIGHT PANEL */
.info-sidebar {
  flex: 1;
  min-width: 300px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%);
}

.info-header { text-align: center; }

.game-title {
  color: white;
  font-size: 2rem;
  font-weight: 800;
  margin: 0;
  letter-spacing: 1px;
  text-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.game-date {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.85rem;
  margin-top: 0.5rem;
  background: rgba(0,0,0,0.2);
  padding: 5px 10px;
  border-radius: 15px;
}

.timer-container {
  flex-grow: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  transform: scale(1.1);
}

.controls-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* BUTTONS */
.btn-abandon, .btn-home {
  width: 100%;
  padding: 1rem;
  border-radius: 15px;
  border: none;
  font-weight: bold;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-abandon {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn-abandon:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.25);
  transform: translateY(-2px);
}

.btn-home {
  background: white;
  color: #667eea;
  width: 100%;
  cursor: pointer;
}

.btn-home:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

.link-home { 
  text-decoration: none; 
  width: 100%; 
  display: block;
  cursor: pointer;
}


.toast-notification {
  position: absolute;
  top: 5%;
  left: 50%;
  transform: translateX(-50%);
  background: #333;
  color: white;
  padding: 12px 24px;
  border-radius: 50px;
  font-weight: bold;
  z-index: 9999;
  box-shadow: 0 5px 20px rgba(0,0,0,0.3);
  pointer-events: none;
}

.victory-banner {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
  background: rgba(0,0,0,0.2);
}

.victory-content {
  background: white;
  padding: 2rem;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  animation: scaleIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.victory-icon { font-size: 3rem; margin-bottom: 0.5rem; }
.victory-title { color: #11998e; margin-bottom: 1rem; }
.btn-restart-win {
  background: #11998e;
  color: white;
  border: none;
  padding: 0.8rem 2rem;
  border-radius: 50px;
  font-weight: bold;
  cursor: pointer;
}

.shake-error {
  animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
  filter: drop-shadow(0 0 5px rgba(255, 0, 0, 0.5)); 
}

@keyframes shake { 10%, 90% { transform: translate3d(-1px, 0, 0); } 20%, 80% { transform: translate3d(2px, 0, 0); } 30%, 50%, 70% { transform: translate3d(-4px, 0, 0); } 40%, 60% { transform: translate3d(4px, 0, 0); } }
@keyframes scaleIn { from { transform: scale(0.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 900px) {
  .game-card {
    flex-direction: column;
    height: auto;
    min-height: 100vh;
    border-radius: 0;
    background: transparent;
    border: none;
    box-shadow: none;
  }
  
  .info-sidebar { order: 1; padding: 1rem; min-height: auto; flex-direction: row; flex-wrap: wrap; background: rgba(0,0,0,0.2); border-radius: 20px; margin-bottom: 1rem;}
  .play-area { order: 2; border: none; overflow: visible; }
  .info-header { text-align: left; }
  .timer-container { justify-content: flex-end; }
  .controls-container { display: none; }
  .keyboard-section { background: transparent; padding: 0.5rem; position: sticky; bottom: 0; }
}
</style>