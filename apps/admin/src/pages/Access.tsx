import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router";
import { Button } from "../components/ui";
import { safeDestination } from "../data/commands";
import {
  staffGrant,
  effectiveActor,
  profilePermissions,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
export default function Access() {
  const mock = useWorkspace();
  const navigate = useNavigate();
  const location = useLocation();
  const source = location.state as {
    returnTo?: string;
    returnState?: unknown;
  } | null;
  const [email, setEmail] = useState(mock.identity);
  const [step, setStep] = useState<"email" | "code">("email");
  const [code, setCode] = useState("");
  const [expired, setExpired] = useState(false);
  const [error, setError] = useState("");
  function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    const identity = email.trim().toLowerCase();
    if (step === "email") {
      if (
        !staffGrant(mock.business, identity).active ||
        !effectiveActor(mock.business, {
          id: identity,
          active: true,
          permissions: profilePermissions("assigned"),
          assignmentRequired: true,
        }).active
      ) {
        setError(
          "This sample staff identity is not authorised. No access was granted.",
        );
        return;
      }
      setStep("code");
      return;
    }
    if (expired) {
      setError("The sample code expired. Request another code.");
      return;
    }
    if (code !== "246810") {
      setError("The code is incorrect. Use the displayed sample code.");
      return;
    }
    if (!mock.signIn(identity)) {
      setError("Staff access is unavailable.");
      return;
    }
    navigate(safeDestination(source?.returnTo), {
      replace: true,
      state: source?.returnState,
    });
  }
  return (
    <main className="auth-shell">
      <p className="small secondary">
        Mock Admin access · No real authentication
      </p>
      <section className="card">
        <h1>{step === "email" ? "Sign in" : "Verify staff access"}</h1>
        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor="staff-email">Staff email address</label>
            <input
              id="staff-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              readOnly={step === "code"}
            />
          </div>
          {step === "code" && (
            <div className="field">
              <label htmlFor="staff-code">Email code</label>
              <input
                id="staff-code"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                aria-describedby="sample-code"
              />
              <p id="sample-code" className="small secondary">
                Mock code: 246810. No message is sent.
              </p>
            </div>
          )}
          {error && (
            <p className="inline-note" role="alert">
              {error}
            </p>
          )}
          <div className="dialog-actions">
            <Button type="submit" variant="primary">
              {step === "email" ? "Continue" : "Verify and sign in"}
            </Button>
            {step === "code" && (
              <>
                <Button
                  type="button"
                  onClick={() => {
                    setExpired(false);
                    setCode("");
                    setError("");
                  }}
                >
                  Request another code
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setExpired(true);
                    setError("Sample code expired. Request another code.");
                  }}
                >
                  Expire sample code
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setStep("email");
                    setError("");
                  }}
                >
                  Back to sign in
                </Button>
              </>
            )}
          </div>
        </form>
        <p className="small secondary">
          Authorised fixtures: staff@example.test (full mock access),
          readonly@example.test (read-only), plus existing employee identities
          with a reviewed active capability assignment. Selecting a workspace
          grants no access.
        </p>
      </section>
    </main>
  );
}
