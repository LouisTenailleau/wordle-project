describe('Tests de l\'application', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4000/');
    cy.wait(1000);
  });

  describe('Vérifier que l\'application se charge bien', () => {
    it('Affiche le titre, le sous-titre et les boutons', () => {
      cy.contains('Motus');
      cy.contains('Trouvez le mot mystère en 6 tentatives !');
      cy.contains('button', 'Jouer');
      cy.contains('button', 'Consulter les statistiques');
    });
  });

  describe('Lancement d\'une partie', () => {
    it('Redirige vers /game et affiche l\'interface de jeu', () => {
      cy.startGame();
      cy.url().should('include', '/game');
      cy.get('.current-word-display').should('be.visible');
      cy.get('.keyboard-section').should('be.visible');
      cy.get('.timer-container').should('be.visible');
      cy.get('.btn-abandon').should('be.visible').and('not.be.disabled');
      cy.get('.game-date').should('be.visible');
    });
  });

  describe("Vérifie qu\'un mot invalide affiche un message d\'erreur", () => {
    it('affiche le message d\'erreur pour "zzzzz"', () => {
      cy.startGame();
      cy.typeWord('zzzzz');
      cy.contains("Ce mot n'existe pas !").should('be.visible');
      cy.get('.toast-notification').should('be.visible');
    });
  });

  describe("Vérifie qu'un mot valide est accepté", () => {
    it('accepte le mot "jante" et passe à la ligne suivante', () => {
      cy.startGame();
      cy.typeWord('jante');
      cy.get('.toast-notification').should('not.exist');
      cy.get('.current-word-display').should('contain', 'JANTE');
      cy.get('.submitted-words').should('have.length', 1);
    });
  });

  describe('Vérifier que le bouton "Abandonner" redirige correctement', () => {
    it('redirige vers l\'écran de defeat lors du clic sur Abandonner', () => {
      cy.startGame();
      cy.abandonGame();
      cy.url().should('include', '/defeat');
    });
  });

  describe('Vérifier que la navigation vers la page des statistiques fonctionne', () => {
    it('redirige vers la page des statistiques et affiche le titre', () => {
      cy.visitStats();
      cy.url().should('include', '/stats');
      cy.get('.stats-title').should('contain', 'Statistiques de vos parties');
    });
  });
});