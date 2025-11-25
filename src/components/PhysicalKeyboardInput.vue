<!--
  Description:
    UI component that captures PHYSICAL KEYBOARD input and displays
    the typed letters in Bootstrap boxes. Used for 5-letter word entry
    (configurable).

  Behavior:
    - Accepts only A–Z letters (case-insensitive).
    - Converts input to lowercase automatically.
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

<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  modelValue: { type: String, default: "" },
  maxLength: { type: Number, default: 5 }
});

const emit = defineEmits(["update:modelValue", "enter"]);

const currentWord = ref(props.modelValue);

watch(
  () => props.modelValue,
  (value) => {
    currentWord.value = (value || "").slice(0, props.maxLength);
  }
);

watch(currentWord, (value) => {
  emit("update:modelValue", value);
});

const onKeydown = (event) => {
  const key = event.key;

  if (key === "Enter") {
    emit("enter", currentWord.value);
    return;
  }

  if (key === "Backspace") {
    currentWord.value = currentWord.value.slice(0, -1);
    return;
  }

  if (key.length === 1 && /^[a-zA-Z]$/.test(key)) {
    if (currentWord.value.length < props.maxLength) {
      currentWord.value += key.toLowerCase();
    }
  }
};
</script>
