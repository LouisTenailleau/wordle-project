describe('Chargement de la page Home.vue', () => {
  it('Affiche le titre, le sous-titre et les boutons', () => {
    cy.visit('http://localhost:4000/')

    cy.contains(' Motus')

    cy.contains('Trouvez le mot mystère en 6 tentatives !')

    cy.contains('button', 'Jouer')

    cy.contains('button', 'Consulter les statistiques')
  })
})