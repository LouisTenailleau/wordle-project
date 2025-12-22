<template>
  <div class="container d-flex flex-column justify-content-center align-items-center min-vh-100">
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
      maxAttempts: 6
    };
  },

  async mounted() {
    await this.loadNewGame();
  },

  computed: {
    currentLetters() {
      return this.currentWord.split("").map(l => ({ letter: l.toUpperCase(), status: "current" }));
    }
  },

  methods: {
    async loadNewGame() {
      try {
        const response = await axios.get(`${this.baseUrl}/api/new-game`);
        const data = response.data;
        // On suppose que l'API renvoie un champ "word"
        this.secretWord = data.word || "";
        console.log('Nouveau mot de jeu récupéré :', this.secretWord);
      } catch (e) {
        console.error('Erreur lors de la récupération du nouveau mot', e);
      }
    },

    addLetter(letter) {
      if (this.currentWord.length < 5) {
        this.currentWord += letter.toUpperCase();
      }
    },

    removeLetter() {
      this.currentWord = this.currentWord.slice(0, -1);
    },

    async handleEnter() {
      if (this.currentWord.length !== 5) return;

      if (this.submittedWords.length >= this.maxAttempts) {
        alert(`😢 Partie terminée ! Le mot était "${this.secretWord.toUpperCase()}"`);
        return;
      }

      try {
        const response = await axios.post(
          `${this.baseUrl}/api/check-word`,
          { word: this.currentWord.toLowerCase() }
        );

        if (!response.data.isWord) {
          alert("Ce mot n'existe pas !");
          return;
        }

        const evaluatedWord = this.compareWords(this.currentWord, this.secretWord);
        this.submittedWords.push(evaluatedWord);

        if (this.currentWord.toLowerCase() === this.secretWord.toLowerCase()) {
          alert("🎉 Bravo, mot trouvé !");
          return;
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

      for (let i = 0; i < guess.length; i++) {
        if (guess[i].toLowerCase() === secretLetters[i]) {
          result[i] = { letter: guess[i].toUpperCase(), status: "correct" };
          used[i] = true;
        }
      }

      for (let i = 0; i < guess.length; i++) {
        if (result[i]) continue;

        const index = secretLetters.findIndex(
          (l, idx) => l === guess[i].toLowerCase() && !used[idx]
        );

        if (index !== -1) {
          result[i] = { letter: guess[i].toUpperCase(), status: "present" };
          used[index] = true;
        } else {
          result[i] = { letter: guess[i].toUpperCase(), status: "absent" };
        }
      }

      return result;
    }
  }
};
</script>
