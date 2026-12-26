import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("../lib/api", () => ({ waitUntilAwake: () => Promise.resolve() }));

import EmployeeLogin from "../components/crm/EmployeeLogin";
import { NotificationsProvider } from "../lib/crm/notifications";
import { api, setToken } from "../lib/crm/api";

const show = (onBackToSite = vi.fn()) => {
  render(<NotificationsProvider><EmployeeLogin onBackToSite={onBackToSite} /></NotificationsProvider>);
  return onBackToSite;
};

/** /portal used to bounce signed-out staff to the homepage with no explanation. */
describe("opening /portal signed out", () => {
  beforeEach(() => {
    setToken(null);
    vi.restoreAllMocks();
  });

  it("shows the sign-in box and does not leave the page", async () => {
    const back = show();
    expect(await screen.findByRole("dialog", { name: "Employee sign in" })).toHaveAttribute("aria-hidden", "false");
    expect(back).not.toHaveBeenCalled();
  });

  it("goes back to the website only when the box is closed", async () => {
    const back = show();
    fireEvent.click(await screen.findByRole("button", { name: "Close sign in" }));
    expect(back).toHaveBeenCalledTimes(1);
  });

  it("opens the CRM after signing in, and explains a wrong password", async () => {
    const login = vi.spyOn(api, "login").mockRejectedValueOnce(new Error("Wrong password."));
    const me = vi.spyOn(api, "me").mockReturnValue(new Promise(() => {}));
    show();
    fireEvent.change(await screen.findByPlaceholderText("Enter your ID"), { target: { value: "T1" } });
    fireEvent.change(screen.getByPlaceholderText("Enter your password"), { target: { value: "x" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Wrong password.");
    login.mockResolvedValueOnce({ token: "t" });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
    await waitFor(() => expect(me).toHaveBeenCalledTimes(1));
    expect(await screen.findByText("Opening your workspace…")).toBeInTheDocument();
  });
});
