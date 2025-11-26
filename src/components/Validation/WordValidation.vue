<template>
  <div class="mt-3" @keydown.enter="validateWord" tabindex="0">

    <div v-if="errorMessage" class="alert alert-danger mt-3">
      {{ errorMessage }}
    </div>

  </div>
</template>

<script>
export default {
  name: "WordValidation",

  props: {
    word: { type: String, required: true }
  },

  data() {
    return {
      isLoading: false,
      errorMessage: "",
      baseUrl: "https://vue-project-backend-eta.vercel.app"
    };
  },

  methods: {
    async validateWord() {
      if (!this.word || this.word.length !== 5) {
        this.errorMessage = "Mot incomplet";
        return;
      }

      this.errorMessage = "";
      this.isLoading = true;

      try {
        const response = await fetch(
          `${this.baseUrl}/api/check-word`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ word: this.word.toLowerCase() })
          }
        );

        const data = await response.json();

        if (!data.isWord) {
          this.errorMessage = "Mot invalide";
          this.$emit("invalid", this.word);
        } else {
          this.$emit("validated", data.letters);
        }

      } catch (error) {
        this.errorMessage = "Erreur serveur";
      }

      this.isLoading = false;
    }
  }
};
</script>