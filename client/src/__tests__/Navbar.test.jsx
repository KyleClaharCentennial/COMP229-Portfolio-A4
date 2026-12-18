import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

// Unit tests for the Navbar component: page links always show; account links change after sign in
const renderNavbar = () => render(<MemoryRouter><Navbar /></MemoryRouter>);

describe("Navbar", () => {
  beforeEach(() => { cleanup(); localStorage.clear(); });

  it("shows all portfolio page links", () => {
    renderNavbar();
    for (const page of ["Home", "About", "Projects", "Education", "Services", "Contact"]) {
      expect(screen.getByText(page)).toBeInTheDocument();
    }
  });

  it("shows Sign In and Sign Up when signed out", () => {
    renderNavbar();
    expect(screen.getByText("Sign In")).toBeInTheDocument();
    expect(screen.getByText("Sign Up")).toBeInTheDocument();
  });

  it("greets the user and shows Sign Out when signed in", () => {
    localStorage.setItem("auth", JSON.stringify({ token: "abc", user: { name: "Kyle", role: "user" } }));
    renderNavbar();
    expect(screen.getByText(/Hello, Kyle/)).toBeInTheDocument();
    expect(screen.getByText("Sign Out")).toBeInTheDocument();
  });
});
