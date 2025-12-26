// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('startGame', () => { // Lancer une partie
    cy.contains('button', 'Jouer').click();
    cy.get('.current-word-display', { timeout: 10000 }).should('be.visible');
});

Cypress.Commands.add('typeWord', (word) => {
    cy.get('body').type(word, { delay: 100 });
    cy.get('button').contains('Entrée').click();
});

Cypress.Commands.add('visitStats', () => { // Aller voir les statistiques
    cy.contains('button', 'Consulter les statistiques').click();
});

Cypress.Commands.add('abandonGame', () => { // Abandonner la partie
    cy.get('.btn-abandon').click();
});
