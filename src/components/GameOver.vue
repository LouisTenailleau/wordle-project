<template>
  <div class="container d-flex flex-column justify-content-center align-items-center min-vh-100">
    <div class="text-center">
      <h1 class="display-4 mb-4">😔 Échec</h1>
      <p class="lead mb-4">Vous n'avez pas trouvé le mot à temps.</p>
      
      <div class="mb-4">
        <router-link to="/">
          <button type="button" class="btn btn-primary btn-lg">
            Revenir à la page principale
          </button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "GameOver"
};
</script>

