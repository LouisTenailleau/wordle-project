<template>
  <div class="d-flex gap-2 p-2 border rounded" tabindex="0" @keydown="onKeydown">
    <div
      v-for="i in maxLength"
      :key="i"
      class="border rounded text-center fw-bold fs-4"
      style="width: 45px; height: 45px; line-height: 45px;"
    >
      {{ word[i - 1] || "" }}
    </div>
  </div>
</template>

<script>
export default {
  name: "WordDisplay",
  props: {
    word: { type: String, default: "" },
    maxLength: { type: Number, default: 5 }
  },
  emits: ["letter-pressed", "delete", "enter"],
  methods: {
    onKeydown(event) {
      const key = event.key;

      if (key === "Enter") {
        this.$emit("enter");
        return;
      }

      if (key === "Backspace") {
        this.$emit("delete");
        return;
      }

      if (key.length === 1 && /^[a-zA-Z]$/.test(key)) {
        this.$emit("letter-pressed", key.toUpperCase());
      }
    }
  }
};
</script>

<style scoped>
div {
  cursor: text;
  user-select: none;
}
</style>
