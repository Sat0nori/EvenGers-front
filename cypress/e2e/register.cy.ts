import { faker } from "@faker-js/faker"

describe("register test", () => {
  beforeEach(() => {
    cy.visit("/register")
  })
  it("load successfully signup", () => {
    cy.visit("/register")
  })

  it("display alert on email check", () => {
    cy.get('[data-cy="alert"]').should("not.exist")
    cy.get('[data-cy="email"]').type("toto@gmail.com")
    cy.get('[data-cy="password"]').type("12345678")
    cy.get('[data-cy="confirmPassword"]').type("12345678")
    cy.get('[data-cy="register"]').click()
    cy.get('[data-cy="alert"]').should("exist")
    cy.get('[data-cy="alert"]').should("contain", "Identifiants invalides")
  })

  it("display alert on password check", () => {
    cy.get('[data-cy="alert"]').should("not.exist")
    cy.get('[data-cy="email"]').type("toto1@gmail.com")
    cy.get('[data-cy="password"]').type("12345678")
    cy.get('[data-cy="confirmPassword"]').type("123456789")
    cy.get('[data-cy="register"]').click()
    cy.get('[data-cy="alert"]').should("exist")
  })

  it("redirect to signin", () => {
    cy.get('[data-cy="alert"]').should("not.exist")
    cy.get('[data-cy="email"]').type(faker.internet.email())
    cy.get('[data-cy="password"]').type("12345678")
    cy.get('[data-cy="confirmPassword"]').type("12345678")
    cy.get('[data-cy="register"]').click()
    cy.url().should("include", "/login")
  })
})
