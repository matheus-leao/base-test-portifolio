import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

// Background
Given('I open the to-do application', () => {
  cy.visit('https://example.cypress.io/todo');
});

// Actions (When)
When('I add a new todo item {string}', (newItem) => {
  cy.get('[data-test=new-todo]').type(`${newItem}{enter}`);
});

When('I mark {string} as completed', (todoText) => {
  cy.contains(todoText)
    .parent()
    .find('input[type=checkbox]')
    .check();
});

When('I filter by {string} tasks', (filterName) => {
  cy.contains(filterName).click();
});

When('I click on {string}', (buttonText) => {
  cy.contains(buttonText).click();
});

// Assertions (Then)
Then('I should see {int} todo items', (count) => {
  cy.get('.todo-list li').should('have.length', count);
});

Then('the first todo item should be {string}', (expectedText) => {
  cy.get('.todo-list li').first().should('have.text', expectedText);
});

Then('the last todo item should be {string}', (expectedText) => {
  cy.get('.todo-list li').last().should('have.text', expectedText);
});

Then('{string} should be marked as completed', (todoText) => {
  cy.contains(todoText)
    .parents('li')
    .should('have.class', 'completed');
});

Then('{string} should not exist', (text) => {
  cy.contains(text).should('not.exist');
});

Then('no todo item should equal {string}', (todoText) => {
  cy.get('.todo-list li').should('not.have.text', todoText);
});