<template>
  <div class="stats-container">
    <div class="stats-content">
      <h2 class="stats-title">Statistiques de vos parties</h2>

      <div class="stats-cards">
        <div class="stat-card">
          <div class="stat-icon">⏱️</div>
          <h5 class="stat-label">Temps moyen</h5>
          <p class="stat-value">{{ averageGameTime }}s</p>
        </div>

        <div class="stat-card">
          <div class="stat-icon">🎯</div>
          <h5 class="stat-label">Tentatives moyennes</h5>
          <p class="stat-value">{{ averageAttempts }}</p>
        </div>

        <div class="stat-card">
          <div class="stat-icon">🏆</div>
          <h5 class="stat-label">Taux de victoire</h5>
          <p class="stat-value">{{ winRate }}%</p>
        </div>
      </div>

      <h3 class="games-title">Liste des parties</h3>

      <div v-if="!games.length" class="empty-state">
        <div class="empty-icon">📊</div>
        <p class="empty-message">Aucune partie enregistrée pour le moment.</p>
        <p class="empty-submessage">Jouez une partie pour voir vos statistiques !</p>
        <router-link to="/game">
          <button type="button" class="btn-play">
            Jouer maintenant
          </button>
        </router-link>
      </div>

      <div v-else class="games-table-container">
        <table class="games-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Temps (s)</th>
              <th>Tentatives</th>
              <th>Résultat</th>
              <th>Mot</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(game, index) in games" :key="index" class="game-row">
              <td>{{ formatDate(game.date) }}</td>
              <td>{{ game.durationSeconds }}</td>
              <td>{{ game.attempts }}</td>
              <td>
                <span class="result-badge" :class="getResultClass(game.result)">
                  {{ formatResult(game.result) }}
                </span>
              </td>
              <td class="word-cell">{{ game.word }}</td>
            </tr>
          </tbody>
        </table>
      </div>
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
    },
    getResultClass(result) {
      if (result === 'succès') return 'result-success';
      if (result === 'échec') return 'result-failure';
      if (result === 'abandon' || result === 'abandoned') return 'result-abandon';
      return '';
    }
  }
};
</script>

<style scoped>
.stats-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem 1rem;
}

.stats-content {
  max-width: 1200px;
  margin: 0 auto;
}

.stats-title {
  text-align: center;
  color: white;
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 2rem;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.stat-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
}

.stat-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.stat-label {
  color: #555;
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.stat-value {
  color: #667eea;
  font-size: 2.5rem;
  font-weight: bold;
  margin: 0;
}

.games-title {
  color: white;
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  text-align: center;
}

.empty-state {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 3rem;
  text-align: center;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-message {
  color: #555;
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.empty-submessage {
  color: #888;
  font-size: 1rem;
  margin-bottom: 1.5rem;
}

.btn-play {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
  padding: 1rem 2rem;
  border-radius: 30px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.btn-play:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
}

.games-table-container {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 1.5rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  overflow-x: auto;
}

.games-table {
  width: 100%;
  border-collapse: collapse;
}

.games-table thead {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.games-table th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  font-size: 0.95rem;
}

.games-table tbody tr {
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  transition: background 0.2s ease;
}

.games-table tbody tr:hover {
  background: rgba(102, 126, 234, 0.05);
}

.games-table td {
  padding: 1rem;
  color: #555;
}

.result-badge {
  display: inline-block;
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}

.result-success {
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
  color: white;
}

.result-failure {
  background: linear-gradient(135deg, #eb3349 0%, #f45c43 100%);
  color: white;
}

.result-abandon {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.word-cell {
  font-weight: 600;
  color: #667eea;
  text-transform: uppercase;
}

@media (max-width: 768px) {
  .stats-container {
    padding: 1rem 0.5rem;
  }

  .stats-title {
    font-size: 2rem;
  }

  .stats-cards {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .stat-card {
    padding: 1.5rem;
  }

  .games-table-container {
    padding: 1rem;
  }

  .games-table {
    font-size: 0.85rem;
  }

  .games-table th,
  .games-table td {
    padding: 0.75rem 0.5rem;
  }

  .games-table th:nth-child(1),
  .games-table td:nth-child(1) {
    min-width: 150px;
  }
}

@media (max-width: 576px) {
  .stats-title {
    font-size: 1.75rem;
  }

  .games-title {
    font-size: 1.5rem;
  }

  .games-table {
    font-size: 0.75rem;
  }

  .games-table th,
  .games-table td {
    padding: 0.5rem 0.25rem;
  }
}
</style>


