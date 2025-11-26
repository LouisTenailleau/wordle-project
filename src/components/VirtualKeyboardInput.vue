<template>
  <div class="container text-center mt-3">

    <div class="row mb-2" v-for="(row, rIndex) in keys" :key="rIndex">
      <div class="d-flex justify-content-center gap-2">
        <button
            v-for="key in row"
            :key="key"
            class="btn"
            :class="getKeyClass(key)"
            @click="pressKey(key)"
        >
          {{ key }}
        </button>
      </div>
    </div>

    <div class="d-flex justify-content-center gap-2 mt-2">
      <button class="btn btn-primary" @click="pressEnter">Entrée</button>
      <button class="btn btn-danger" @click="pressDelete">⌫</button>
    </div>

  </div>
</template>

<script>
export default {
  name: "VirtualKeyboardInput",
  props: {
    letterStatus: {
      type: Object,
      default: () => ({})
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
    },
    getKeyClass(key) {
      const status = this.letterStatus[key]

      return {
        "btn-success": status === "correct",
        "btn-warning": status === "present",
        "btn-dark": status === "absent",
        "btn-secondary": !status
      }
    }
  }
}
</script>