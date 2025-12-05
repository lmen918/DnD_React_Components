import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "../components/Button";

describe("", () => {
  test("should render a button component with styling", () => {
    render(<Button children={<p>Test</p>} />);

    expect(screen.getByRole("button", { name: "Test" })).toHaveStyle(
      "cursor: pointer",
    );
  });
});
