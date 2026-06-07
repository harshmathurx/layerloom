import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CompletionPanel } from "../components/CompletionPanel";
import type { GameState } from "../lib/types";

const completedState = {
  score: 128,
  longestCombo: 24
} as GameState;

describe("completion panel", () => {
  it("offers copy and replay actions without mode clutter", () => {
    const onNewPuzzle = vi.fn();

    render(<CompletionPanel state={completedState} onNewPuzzle={onNewPuzzle} />);

    expect(screen.getByRole("heading", { name: "24-thread clear" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Copy result" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Blitz" })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "New board" }));
    expect(onNewPuzzle).toHaveBeenCalledTimes(1);
  });
});
