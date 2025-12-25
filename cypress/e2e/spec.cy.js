describe('Chargement de la page Home.vue', () => {
  it('Affiche le titre, le sous-titre et les boutons', () => {
    cy.visit('http://localhost:4000/')

    cy.contains('Motus')

    cy.contains('Trouvez le mot mystère en 6 tentatives !')

    cy.contains('button', 'Jouer')

    cy.contains('button', 'Consulter les statistiques')
  })
})


describe('Test 02 – Lancer une partie', () => {
  it('redirige vers /game et affiche l\'interface de jeu avec les éléments nécessaires', () => {
    // Visite la page d'accueil
    cy.visit('http://localhost:4000/')

    // Clique sur le bouton "Jouer"
    cy.contains('button', 'Jouer').click()

    // Vérifie que l'URL contient bien /game
    cy.url().should('include', '/game')

    // Vérifie que la zone de saisie du mot actuel est présente
    cy.get('.current-word-display').should('be.visible')

    // Vérifie que le clavier virtuel est affiché
    cy.get('.keyboard-section').should('be.visible')

    // Vérifie que les boutons du clavier sont présents (au moins quelques lettres)
    cy.contains('button', 'A').should('be.visible')
    cy.contains('button', 'G').should('be.visible')
    cy.contains('button', 'C').should('be.visible')

    // Vérifie que le bouton "Entrée" est présent
    cy.contains('button', 'Entrée').should('be.visible')

    // Vérifie que le timer est présent
    cy.get('.timer-container').should('be.visible')

    // Vérifie que le bouton "Abandonner" est présent et activé
    cy.get('.btn-abandon').should('be.visible').and('not.be.disabled')

    // Vérifie que la date de début de partie est affichée
    cy.get('.game-date').should('be.visible').and('contain', 'Partie commencée le')
  }) 
})   



describe('Test mot invalide', () => {
  
  it('affiche le message d\'erreur pour "zzzzz"', () => {
    cy.visit('http://localhost:4000/game');
    
    // Attendre que le jeu soit chargé
    cy.wait(3000);
    
    // Mock l'API AVANT d'interagir
    cy.intercept('POST', '**/api/check-word', (req) => {
      console.log('API appelée avec:', req.body);
      req.reply({
        statusCode: 200,
        body: { isWord: false }
      });
    }).as('checkWord');

    // Vérifier que le clavier est visible
    cy.get('button').contains('Z').should('be.visible');
    
    // Cliquer 5 fois sur Z
    cy.get('button').contains('Z').click();
    cy.get('button').contains('Z').click();
    cy.get('button').contains('Z').click();
    cy.get('button').contains('Z').click();
    cy.get('button').contains('Z').click();
    
    // Vérifier que les 5 lettres sont saisies
    cy.wait(500);
    
    // Cliquer sur Entrée
    cy.get('button').contains('Entrée').click();

    // Attendre la réponse API
    cy.wait('@checkWord').then((interception) => {
      console.log('Réponse API:', interception.response);
    });

    // Vérifier le message d'erreur avec plusieurs sélecteurs possibles
    cy.get('body').then(($body) => {
      // Debug: afficher tout le HTML
      console.log($body.html());
    });
    
    cy.get('.toast-notification, [class*="toast"], [class*="error"]', { timeout: 10000 })
      .should('exist')
      .and('be.visible');
  });

});