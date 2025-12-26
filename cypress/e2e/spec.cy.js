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



describe("Vérifie qu\'un mot invalide affiche un message d\'erreur", () => {
  it('affiche le message d\'erreur pour "zzzzz"', () => {
    cy.visit('http://localhost:4000/game');
    cy.get('body').type('zzzzz{enter}');
    cy.contains("Ce mot n'existe pas !").should('be.visible');
    cy.get('.toast-notification').should('be.visible');
  });
});

describe("Vérifie qu'un mot valide est accepté", () => {
  it('accepte le mot "jante" et passe à la ligne suivante', () => {
    cy.visit('http://localhost:4000/game');
    cy.wait(1000);
    cy.get('body').type('jante{enter}');
    cy.get('.toast-notification').should('not.exist');
    cy.get('.current-word-display').should('contain', 'JANTE');
    cy.get('.submitted-words').should('have.length', 1);
  });
});

describe('Vérifier que le bouton "Abandonner" redirige correctement', () => {
  it('redirige vers l\'écran de defeat lors du clic sur Abandonner', () => {
    cy.visit('http://localhost:4000/game');
    cy.wait(1000);
    cy.get('.btn-abandon').click();
    cy.url().should('include', '/defeat');
  });
});

describe('Vérifier que la navigation vers la page des statistiques fonctionne', () => {
  it('redirige vers la page des statistiques et affiche le titre', () => {
    cy.visit('http://localhost:4000/');
    cy.contains('button', 'Consulter les statistiques').click();
    cy.url().should('include', '/stats');
    cy.get('.stats-title').should('contain', 'Statistiques de vos parties');
  });
});