<template>
  <div class="container d-flex flex-column justify-content-center align-items-center min-vh-100">
    <div class="mb-3 w-100 d-flex justify-content-between align-items-start">
      <div v-if="startTime">
        <small class="text-muted">Partie commencée le {{ formattedStartDate }}</small>
      </div>
      <div class="d-flex align-items-center gap-3">
        <TempsRestant ref="tempsRestantRef" @temps-ecoule="handleTempsEcoule" @abandonner="abandonGame" />
        <button type="button" class="btn btn-outline-danger btn-sm" @click="abandonGame" :disabled="isFinished">
          Abandonner
        </button>
      </div>
    </div>

    <div v-if="isWin" class="alert alert-success mb-4 text-center" role="alert">
      <h2 class="mb-3">🎉 Victoire !</h2>
      <p class="mb-0">Félicitations, vous avez trouvé le mot !</p>
    </div>

    <div class="mb-3">
      <WordDisplay
        v-for="(word, index) in submittedWords"
        :key="index"
        :letters="word"
        :maxLength="5"
      />
    </div>

    <WordDisplay
      :letters="currentLetters"
      :maxLength="5"
      class="mb-3"
      @letter-pressed="addLetter"
      @delete="removeLetter"
      @enter="handleEnter"
    />

    <VirtualKeyboardInput
      v-if="!isFinished"
      :absent-letters="absentLetters"
      @letter-pressed="addLetter"
      @enter="handleEnter"
      @delete="removeLetter"
    />

    <div v-if="isFinished" class="mt-4">
      <router-link to="/">
        <button type="button" class="btn btn-primary btn-lg">
          Revenir à la page principale
        </button>
      </router-link>
    </div>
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
        // Réinitialiser le chronomètre
        if (this.$refs.tempsRestantRef) {
          this.$refs.tempsRestantRef.recommencer();
        }
      } catch (e) {
        console.error("Erreur new-game", e);
      }
    },
    
    handleTempsEcoule() {
      if (this.isFinished) return;
      this.finishGame("échec", this.submittedWords.length);
      this.$router.push("/gameover");
    },

    addLetter(letter) {
      if (this.isFinished || this.currentWord.length >= 5) return;
      this.currentWord += letter.toUpperCase();
    },

    removeLetter() {
      if (this.isFinished) return;
      this.currentWord = this.currentWord.slice(0, -1);
    },

    async handleEnter() {
      if (this.isFinished || this.currentWord.length !== 5) return;

      try {
        const { data } = await axios.post(
          `${this.baseUrl}/api/check-word`,
          { word: this.currentWord.toLowerCase() }
        );

        if (!data.isWord) {
          alert("Ce mot n'existe pas !");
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

