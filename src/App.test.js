import { render, screen } from "@testing-library/react";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";

test("renders name and main sections", () => {
  render(
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Elysha Sophia Ridzuan");
  ["Experience", "Projects", "Skills & Credentials"].forEach((title) => {
    expect(screen.getByRole("heading", { level: 2, name: title })).toBeInTheDocument();
  });
});
