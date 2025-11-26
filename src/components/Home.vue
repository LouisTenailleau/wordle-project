<template>
  <div class="d-flex justify-content-center mt-5">
    <div class="card shadow rounded" style="max-width: 400px; width: 100%;">
      <div class="card-header text-center">
        <h2 class="card-title mb-0">Le jeu du Motus !</h2>
      </div>

      <div class="card-body text-center">
        <router-link to="/game">
          <button type="button" class="btn btn-primary btn-lg w-100 mb-3">
            Jouer
          </button>
        </router-link>
        

        <hr>

        <button type="button" class="btn btn-outline-secondary w-100">
          Consulter les parties précédentes
        </button>
      </div>
    </div>
  </div>
</template>
