<template>
  <div class="container mt-5">
    <h2 class="mb-4 text-center">Statistiques de vos parties</h2>

    <div class="row mb-4">
      <div class="col-md-4 mb-3">
        <div class="card text-center">
          <div class="card-body">
            <h5 class="card-title">Temps moyen de jeu</h5>
            <p class="card-text display-6">
              {{ averageGameTime }}s
            </p>
          </div>
        </div>
      </div>

      <div class="col-md-4 mb-3">
        <div class="card text-center">
          <div class="card-body">
            <h5 class="card-title">Nombre moyen de tentatives</h5>
            <p class="card-text display-6">
              {{ averageAttempts }}
            </p>
          </div>
        </div>
      </div>

      <div class="col-md-4 mb-3">
        <div class="card text-center">
          <div class="card-body">
            <h5 class="card-title">Pourcentage de victoire</h5>
            <p class="card-text display-6">
              {{ winRate }}%
            </p>
          </div>
        </div>
      </div>
    </div>

    <h3 class="mt-4 mb-3">Liste des parties</h3>

    <div v-if="!games.length" class="alert alert-info">
      Aucune partie enregistrée pour le moment. Jouez une partie pour voir vos statistiques !
    </div>

    <div v-else class="table-responsive">
      <table class="table table-striped table-bordered">
        <thead class="table-light">
          <tr>
            <th>Date</th>
            <th>Temps de jeu (s)</th>
            <th>Tentatives</th>
            <th>Résultat</th>
            <th>Mot à deviner</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(game, index) in games" :key="index">
            <td>{{ formatDate(game.date) }}</td>
            <td>{{ game.durationSeconds }}</td>
            <td>{{ game.attempts }}</td>
            <td>{{ formatResult(game.result) }}</td>
            <td>{{ game.word }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  name: "Stats",

  computed: {
    games() {
      return this.$store.state.games;
    },
    averageGameTime() {
      return this.$store.getters.averageGameTime;
    },
    averageAttempts() {
      return this.$store.getters.averageAttempts;
    },
    winRate() {
      return this.$store.getters.winRate;
    }
  },

  methods: {
    formatDate(dateStr) {
      if (!dateStr) return "";
      return new Date(dateStr).toLocaleString();
    },
    formatResult(result) {
      if (result === 'succès') return 'Succès';
      if (result === 'échec') return 'Échec';
      if (result === 'abandon' || result === 'abandoned') return 'Abandon';
      return result;
    }
  }
};
</script>


