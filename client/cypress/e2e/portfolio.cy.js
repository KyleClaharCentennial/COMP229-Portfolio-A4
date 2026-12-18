// End-to-end test: a real browser visits the portfolio, moves between pages, then signs in and out
describe("Portfolio end-to-end", () => {
  const stamp = Date.now();
  const email = `e2e${stamp}@example.com`;
  const password = "test123";

  // Create a fresh user through the API so the test does not depend on existing data
  before(() => {
    cy.request("POST", "http://localhost:3000/api/users", { name: "E2E User", email, password });
  });

  it("navigates the pages and signs in and out", () => {
    cy.visit("/");
    cy.contains("h1", "Welcome to Kyle Clahar's portfolio").should("be.visible");

    cy.contains("button", "Learn More About Me").click();
    cy.contains("h1", "About Me").should("be.visible");

    cy.contains("nav a", "Projects").click();
    cy.url().should("include", "/projects");

    cy.contains("nav a", "Sign In").click();
    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(password);
    cy.get('form').submit();
    cy.contains("nav", "Hello, E2E User").should("be.visible");   // navbar greets the signed-in user
    cy.screenshot("signed-in");

    cy.contains("button", "Sign Out").click();
    cy.contains("nav a", "Sign In").should("be.visible");          // back to signed-out links
  });
});
