<!--
  Description:
    UI component that captures PHYSICAL KEYBOARD input and displays
    the typed letters in Bootstrap boxes. Used for 5-letter word entry
    (configurable).

  Behavior:
    - Accepts only A–Z letters (case-insensitive).
    - Converts input to uppercase automatically.
    - Stops accepting input after maxLength characters.
    - Backspace removes the last character.

  Usage Example:

    <PhysicalKeyboardInput
      v-model="word"
      :maxLength="5"
      @enter="handleEnter"
    />
-->

<template>
  <div class="p-3 border rounded" tabindex="0" @keydown="onKeydown">
    <div class="d-flex gap-2">
      <div
        v-for="i in maxLength"
        :key="i"
        class="border rounded text-center fw-bold fs-4"
        style="width: 45px; height: 45px; line-height: 45px;"
      >
        {{ currentWord[i - 1] || "" }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "PhysicalKeyboardInput",

  props: {
    modelValue: { type: String, default: "" },
    maxLength: { type: Number, default: 5 }
  },

  data() {
    return {
      currentWord: this.modelValue.slice(0, this.maxLength)
    };
  },

  watch: {
    modelValue(value) {
      this.currentWord = (value || "").slice(0, this.maxLength);
    },

    currentWord(value) {
      this.$emit("update:modelValue", value);
    }
  },

  methods: {
    onKeydown(event) {
      const key = event.key;

      if (key === "Enter") {
        this.$emit("enter", this.currentWord);
        return;
      }

      if (key === "Backspace") {
        this.currentWord = this.currentWord.slice(0, -1);
        return;
      }

      // Ajout en MAJUSCULE
      if (key.length === 1 && /^[a-zA-Z]$/.test(key)) {
        if (this.currentWord.length < this.maxLength) {
          this.currentWord += key.toUpperCase();
        }
      }
    }
  }
};
</script>
