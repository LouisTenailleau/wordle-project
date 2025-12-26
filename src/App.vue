<template>
  <div id="app">
    <Navbar />
    
    <main class="main">
      <router-view />
    </main>

    <Footer v-if="$route.path !== '/game'" />
  </div>
</template>

<script>
import Navbar from '@/components/Navbar.vue';
import Home from '@/components/Home.vue';
import Footer from '@/components/Footer.vue';

export default {
  name: 'App',
  components: { Navbar, Home, Footer },
  mounted() {
    this.$store.commit('setGameInProgress', false);
  }
}
</script>

<style>
* {
  box-sizing: border-box;
}

html, body, #app {
  height: 100%;
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  overflow-x: hidden !important;
  margin: 0 !important;
  padding: 0 !important;
  height: 100vh !important;
  width: 100vw !important;
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #f5f5f5;
}

.main {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Remove default button styles */
button {
  font-family: inherit;
}

/* Remove default link styles */
a {
  text-decoration: none;
  color: inherit;
}
</style>
