import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import EmptyState from "./empty-state";

describe("EmptyState", () => {
  it("renders the empty state message", () => {
    render(<EmptyState />);

    expect(screen.getByText("No products found")).toBeInTheDocument();
    expect(
      screen.getByText("Try a different search or filter.")
    ).toBeInTheDocument();
  });
});