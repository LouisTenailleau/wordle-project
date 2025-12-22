<template>
  <div class="container d-flex flex-column justify-content-center align-items-center min-vh-100">
    <div class="mb-3 w-100 d-flex justify-content-between">
      <div v-if="startTime">
        <small class="text-muted">Partie commencée le {{ formattedStartDate }}</small>
      </div>
      <button type="button" class="btn btn-outline-danger btn-sm" @click="abandonGame" :disabled="isFinished">
        Abandonner
      </button>
    </div>
    <div class="mb-3">
      <WordDisplay
        v-for="(word, index) in submittedWords"
        :key="index"
        :word="word"
        :maxLength="5"
      />
    </div>

    <WordDisplay
      :word="currentWord"
      :maxLength="5"
      class="mb-3"
      @letter-pressed="addLetter"
      @delete="removeLetter"
      @enter="handleEnter"
    />

    <VirtualKeyboardInput
      @letter-pressed="addLetter"
      @enter="handleEnter"
      @delete="removeLetter"
    />
  </div>
</template>


<script>
import axios from 'axios';
import WordDisplay from '@/components/WordDisplay.vue';
import VirtualKeyboardInput from '@/components/VirtualKeyboardInput.vue';

export default {
  components: { WordDisplay, VirtualKeyboardInput },

  data() {
    return {
      currentWord: "",
      submittedWords: [],
      secretWord: "",
      baseUrl: "https://vue-project-backend-eta.vercel.app",
      startTime: null,
      isFinished: false,
      maxAttempts: 6
    }
  },

  async created() {
    await this.loadNewGame();
  },

  computed: {
    formattedStartDate() {
      if (!this.startTime) return '';
      return new Date(this.startTime).toLocaleString();
    }
  },

  methods: {
    async loadNewGame() {
      try {
        const response = await axios.get(`${this.baseUrl}/api/new-game`);
        const data = response.data;
        // On suppose que l'API renvoie un champ "word"
        this.secretWord = data.word || "";
        this.startTime = Date.now();
        this.isFinished = false;
        this.submittedWords = [];
        this.currentWord = "";
        console.log('Nouveau mot de jeu récupéré :', this.secretWord);
      } catch (e) {
        console.error('Erreur lors de la récupération du nouveau mot', e);
      }
    },

    addLetter(letter) {
      if (this.isFinished) return;
      if (this.currentWord.length < 5) {
        this.currentWord += letter;
      }
    },

    removeLetter() {
      if (this.isFinished) return;
      this.currentWord = this.currentWord.slice(0, -1);
    },

    handleEnter() {
      if (this.isFinished) return;
      if (this.currentWord.length === 5) {
        const attemptNumber = this.submittedWords.length + 1;
        this.submittedWords.push(this.currentWord);

        const guess = this.currentWord.toLowerCase();
        const target = (this.secretWord || '').toLowerCase();

        if (guess === target) {
          this.finishGame('succès', attemptNumber);
        } else if (attemptNumber >= this.maxAttempts) {
          this.finishGame('échec', attemptNumber);
        }

        this.currentWord = "";
      }
    },

    abandonGame() {
      if (this.isFinished) return;
      const attempts = this.submittedWords.length;
      this.finishGame('abandon', attempts);
    },

    finishGame(result, attempts) {
      this.isFinished = true;
      const endTime = Date.now();
      const durationSeconds = this.startTime ? Math.round((endTime - this.startTime) / 1000) : 0;

      this.$store.commit('addGame', {
        date: new Date(this.startTime || endTime).toISOString(),
        durationSeconds,
        attempts,
        result,
        word: this.secretWord
      });

      console.log('Partie terminée :', { durationSeconds, attempts, result, word: this.secretWord });
    }
  }
};
</script>
