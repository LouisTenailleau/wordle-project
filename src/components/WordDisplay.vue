<template>
  <div class="d-flex gap-2 p-2 border rounded">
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
  }
};
</script>

<style scoped>
div {
  user-select: none;
}
.cell {
  width: 45px;
  height: 45px;
  line-height: 45px;
  border: 2px solid #ccc;
  border-radius: 6px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.correct {
  background-color: #6aaa64;
  color: white;
  border-color: #6aaa64;
}

.present {
  background-color: #ffd000;
  color: white;
  border-color: #ffd000;
}

.absent {
  background-color: #787c7e;
  color: white;
  border-color: #787c7e;
}
</style>