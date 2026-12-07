import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App.jsx";
describe("analysis dashboard",()=>{it("renders the XAUUSD workspace and manual-only notice",()=>{render(<App/>);expect(screen.getByRole("heading",{name:/XAUUSD analysis workspace/i})).toBeTruthy();expect(screen.getByText(/does not place live trades/i)).toBeTruthy();});});