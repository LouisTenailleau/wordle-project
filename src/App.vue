<template>
  <div id="app">
    <Navbar />
    
    <main class="main">
      <router-view />
    </main>

    <Footer />
  </div>
</template>

<script>
import Navbar from '@/components/Navbar.vue';
import Home from '@/components/Home.vue';
import Footer from '@/components/Footer.vue';

export default {
  name: 'App',
  components: { Navbar, Home, Footer }
}
</script>

<style>
html, body, #app {
  height: 100%;
  margin: 0; /* important */
  padding: 0;
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* Le contenu principal prend toute la place disponible */
.main {
  flex: 1;
}

/* Tu peux remettre du padding si besoin */
</style>
