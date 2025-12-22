<template>
  <div class="d-flex gap-2 p-2 border rounded" tabindex="0" @keydown="onKeydown">
    <div
      v-for="i in maxLength"
      :key="i"
      class="cell text-center fw-bold fs-4"
      :class="letters[i - 1]?.status"
    >
      {{ letters[i - 1]?.letter || "" }}
    </div>
  </div>
</template>

<script>
export default {
  name: "WordDisplay",
  props: {
    letters: {
      type: Array,
      default: []
    },
    maxLength: {
      type: Number,
      default: 5
    }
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
.cell {
  width: 45px;
  height: 45px;
  line-height: 45px;
  border: 2px solid #ccc;
  border-radius: 6px;
}

.correct {
  background-color: #6aaa64;
  color: white;
}

.present {
  background-color: #ffd000;
  color: black;
}

.absent {
  background-color: #b7b7b7;
  color: black;
}

</style>
