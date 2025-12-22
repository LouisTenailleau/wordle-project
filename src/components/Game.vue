<template>
  <div class="container d-flex flex-column justify-content-center align-items-center min-vh-100">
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
import WordDisplay from '@/components/WordDisplay.vue';
import VirtualKeyboardInput from '@/components/VirtualKeyboardInput.vue';

export default {
  components: { WordDisplay, VirtualKeyboardInput },

  data() {
    return {
      currentWord: "",
      submittedWords: []
    }
  },

  methods: {
    addLetter(letter) {
      if (this.currentWord.length < 5) {
        this.currentWord += letter;
      }
    },

    removeLetter() {
      this.currentWord = this.currentWord.slice(0, -1);
    },

    handleEnter() {
      if (this.currentWord.length === 5) {
        this.submittedWords.push(this.currentWord);
        console.log("Mot soumis :", this.currentWord);
        this.currentWord = "";
      }
    }
  }
};
</script>
