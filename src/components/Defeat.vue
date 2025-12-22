<template>
  <div class="container d-flex flex-column justify-content-center align-items-center min-vh-100">
    <div class="text-center">
      <h1 class="display-4 mb-4">😔 Partie abandonnée</h1>
      <p class="lead mb-4">Vous avez abandonné la partie.</p>
      
      <div class="mb-4">
        <router-link to="/">
          <button type="button" class="btn btn-primary btn-lg me-3">
            Revenir à la page principale
          </button>
        </router-link>
        <router-link to="/game">
          <button type="button" class="btn btn-outline-primary btn-lg">
            Nouvelle partie
          </button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Defeat"
};
</script>

