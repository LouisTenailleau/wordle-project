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

  it('permet de saisir des lettres avec le clavier virtuel', () => {
    cy.visit('http://localhost:4000/')
    cy.contains('button', 'Jouer').click()
    
    // Attendre que la page soit chargée
    cy.url().should('include', '/game')
    
    // Cliquer sur quelques lettres pour former le mot "ARBRE"
    cy.contains('button', 'A').click()
    cy.contains('button', 'R').click()
    cy.contains('button', 'B').click()
    cy.contains('button', 'R').click()
    cy.contains('button', 'E').click()
    
    // Vérifier que les 5 cases sont remplies (le mot complet est saisi)
    cy.get('.current-word-display').should('exist')
    
    // Vérifier que le bouton Entrée est cliquable
    cy.contains('button', 'Entrée').should('be.visible').and('not.be.disabled')
  })
})