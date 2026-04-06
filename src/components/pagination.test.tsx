import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Pagination from "./pagination";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    children: React.ReactNode;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("Pagination", () => {
  it("shows current page information", () => {
    render(
      <Pagination
        currentPage={2}
        total={100}
        limit={20}
        search=""
        category=""
      />
    );

    expect(screen.getByText("Page 2 of 5")).toBeInTheDocument();
  });

  it("shows prev and next links when needed", () => {
    render(
      <Pagination
        currentPage={2}
        total={100}
        limit={20}
        search=""
        category=""
      />
    );

    expect(screen.getByRole("link", { name: "Prev" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Next" })).toBeInTheDocument();
  });
});