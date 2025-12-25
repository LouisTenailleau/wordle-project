describe('Chargement de la page Home.vue', () => {
  it('Affiche le titre, le sous-titre et les boutons', () => {
    cy.visit('http://localhost:4000/')

    // Vérifie le titre principal
    cy.contains(' Motus')

    // Vérifie le sous-titre
    cy.contains('Trouvez le mot mystère en 6 tentatives !')

    // Vérifie le bouton "Jouer"
    cy.contains('button', 'Jouer')

    // Vérifie le bouton "Consulter les statistiques"
    cy.contains('button', 'Consulter les statistiques')
  })
})

