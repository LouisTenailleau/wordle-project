<template>
  <div class="container text-center mt-3">

    <!-- Lignes de lettres -->
    <div class="d-flex flex-column align-items-center gap-2">
      <div
        class="d-flex justify-content-center gap-2"
        v-for="(row, rIndex) in keys"
        :key="rIndex"
      >
        <button
          v-for="key in row"
          :key="key"
          :class="['btn', 'keyboard-key', absentLetters.has(key) ? 'bg-secondary text-white m-1' : 'btn-primary m-1']"
          @click="pressKey(key)"
        >
          {{ key }}
        </button>
      </div>
    </div>

    <!-- Ligne spéciale Entrée et Suppression -->
    <div class="d-flex justify-content-center gap-2 mt-3">
      <button class="btn btn-primary mr-2" @click="pressEnter">Entrée</button>
      <button class="btn btn-danger keyboard-key ml-2" @click="pressDelete">⌫</button>
    </div>

  </div>
</template>

<script>
export default {
  name: "VirtualKeyboardInput",
  props: {
    absentLetters: {
      type: Object, // un Set
      default: () => new Set()
    }
  },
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
    pressKey(key) {
      this.$emit("letter-pressed", key)
    },
    pressEnter() {
      this.$emit("enter")
    },
    pressDelete() {
      this.$emit("delete")
    }
  },

  mounted() {
  },

  unmounted() {
  }
}
</script>

<style scoped>
.keyboard-key {
  width: 50px;
  height: 50px;
  padding: 0;
  font-size: 1.2rem;
}
</style>
