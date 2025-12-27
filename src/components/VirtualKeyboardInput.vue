<template>
  <div class="container text-center mt-3">
    <div class="d-flex flex-column align-items-center gap-2">
      <div
        class="d-flex justify-content-center gap-2"
        v-for="(row, rIndex) in keys"
        :key="rIndex"
      >
        <button
          v-for="key in row"
          :key="key"
          :class="['btn', 'keyboard-key', getKeyClass(key)]"
          @click="$emit('letter-pressed', key)"
        >
          {{ key }}
        </button>
      </div>
    </div>

    <div class="d-flex justify-content-center gap-2 mt-3">
      <button class="btn btn-primary mr-2" @click="$emit('enter')">Entrée</button>
      <button class="btn btn-danger keyboard-key ml-2" @click="$emit('delete')">⌫</button>
    </div>
  </div>
</template>

<script>
export default {
  name: "VirtualKeyboardInput",
  props: {
    absentLetters: {
      type: Object,
      default: () => new Set()
    },
    presentLetters: {
      type: Object,
      default: () => new Set()
    },
    correctLetters: {
      type: Object,
      default: () => new Set()
    }
  },
  emits: ["letter-pressed", "enter", "delete"],
  data() {
    return {
      keys: [
        ["A","Z","E","R","T","Y","U","I","O","P"],
        ["Q","S","D","F","G","H","J","K","L","M"],
        ["W","X","C","V","B","N"]
      ]
    }
  },
  methods: {
    getKeyClass(key) {
      if (this.correctLetters.has(key)) return 'bg-success text-white m-1';
      if (this.presentLetters.has(key)) return 'bg-warning text-dark m-1';
      if (this.absentLetters.has(key)) return 'bg-secondary text-white m-1';
      return 'btn-primary m-1';
    }
  }
}
</script>

<style scoped>
.keyboard-key {
  width: 40px;
  height: 50px;
  padding: 0;
  font-size: 1.1rem;
  font-weight: bold;
}
</style>