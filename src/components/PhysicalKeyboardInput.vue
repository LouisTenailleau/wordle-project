<template>
  <div class="p-3 border rounded">
    <div class="d-flex gap-2 justify-content-center">
      <div
        v-for="i in maxLength"
        :key="i"
        class="cell text-center fw-bold fs-4"
        style="width: 45px; height: 45px; line-height: 45px;"
      >
        {{ modelValue[i - 1] || "" }}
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
  emits: ["update:modelValue", "enter"],

  methods: {
    onKeydown(event) {
      const key = event.key;

      if (key === "Enter") {
        this.$emit("enter"); 
        return;
      }

      if (key === "Backspace") {
        const newValue = this.modelValue.slice(0, -1);
        this.$emit("update:modelValue", newValue);
        return;
      }

      if (key.length === 1 && /^[a-zA-Z]$/.test(key)) {
        if (this.modelValue.length < this.maxLength) {
          const newValue = this.modelValue + key.toUpperCase();
          this.$emit("update:modelValue", newValue);
        }
      }
    }
  },

  mounted() {
    window.addEventListener("keydown", this.onKeydown);
  },

  unmounted() {
    window.removeEventListener("keydown", this.onKeydown);
  }
};
</script>

<style scoped>
.cell {
  border: 2px solid #ccc;
  border-radius: 6px;
  background-color: white;
}
</style>