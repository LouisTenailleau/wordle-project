<template>
  <footer class="footer-modern">
    <div class="footer-container">
      <div class="footer-content">
        <h5 class="footer-title">Équipe du projet</h5>

        <div class="footer-team">
          <span class="team-member">Nesrine REKAI</span>
          <span class="team-member">Louis TENAILLEAU-SERVANT</span>
          <span class="team-member">Abderrahman YOUABD</span>
        </div>

        <p class="footer-group">Groupe de TP : A52</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "Footer",
};
</script>

<style scoped>
.footer-modern {
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  color: white;
  padding: 2rem 1rem;
  margin-top: auto;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
}

.footer-content {
  text-align: center;
}

.footer-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 1.2rem;
  color: rgba(255, 255, 255, 0.9);
}

.footer-team {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 3rem; /* BIG spacing */
  white-space: nowrap; /* force one line */
  margin-bottom: 1rem;
  font-size: 1rem;
}

.team-member {
  color: rgba(255, 255, 255, 0.85);
}

.footer-group {
  margin: 0;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
}
</style>
