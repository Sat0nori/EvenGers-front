describe("login test", () => {
  beforeEach(() => {
    cy.visit("/login")
  })

  it("display alert on email check", () => {
    cy.visit("login")
    cy.get('[data-cy="alert"]').should("not.exist")
    cy.get('[data-cy="email"]').type("toto12345@gmail.com")
    cy.get('[data-cy="password"]').type("12345678")
    cy.get('[data-cy="login"]').click()
    cy.get('[data-cy="alert"]').should("exist")
    cy.get('[data-cy="alert"]').should("contain", "Identifiants invalides")
  })

  it("display alert on password check", () => {
    cy.visit("login")
    cy.get('[data-cy="alert"]').should("not.exist")
    cy.get('[data-cy="email"]').type("toto@gmail.com")
    cy.get('[data-cy="password"]').type("123456789897")
    cy.get('[data-cy="login"]').click()
    cy.get('[data-cy="alert"]').should("exist")
    cy.get('[data-cy="alert"]').should("contain", "Identifiants invalides")
  })

  it("redictect to home", () => {
    cy.visit("login")
    cy.get('[data-cy="alert"]').should("not.exist")
    cy.get('[data-cy="email"]').type("toto42@gmail.com")
    cy.get('[data-cy="password"]').type("Motdepasse123?!")
    cy.get('[data-cy="login"]').click()
    cy.get('[data-cy="alert"]').should("not.exist")
    cy.url().should("include", "/")
  })
})
