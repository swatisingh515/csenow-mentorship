"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, type LoginResult } from "@/app/actions/auth";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginResult | null, FormData>(
    login,
    null,
  );

  return (
    <div className="al-wrap">
      <div className="al-box">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: ".52rem", fontFamily: "var(--font-fraunces),'Fraunces',serif", fontSize: "1.3rem", fontWeight: 800, color: "var(--b900)", marginBottom: ".5rem" }}>
          <span className="logo-box">CSE</span>CSENow
        </div>
        <div style={{ textAlign: "center", fontFamily: "var(--font-fraunces),'Fraunces',serif", fontSize: "1.45rem", fontWeight: 700, color: "var(--ink)", marginBottom: ".3rem" }}>Mentor Login</div>
        <div style={{ textAlign: "center", fontSize: ".8rem", color: "var(--ink3)", marginBottom: "1.7rem" }}>Sign in to post daily content &amp; manage programs</div>

        {state?.error ? <div className="alert alert-err">{state.error}</div> : null}

        <form action={action}>
          <div className="fg"><label>Username</label><input type="text" name="user" placeholder="admin" defaultValue="admin" /></div>
          <div className="fg"><label>Password</label><input type="password" name="pass" placeholder="••••••••" /></div>
          <button className="fsubmit" type="submit" disabled={pending}>
            {pending ? "Signing in…" : "Sign In →"}
          </button>
        </form>

        <p style={{ textAlign: "center", fontSize: ".72rem", color: "var(--ink3)", marginTop: "1rem" }}>
          Set via <strong>ADMIN_PASSWORD</strong> env var.
        </p>
        <Link href="/" style={{ display: "block", textAlign: "center", marginTop: ".7rem", padding: ".7rem", border: "1px solid var(--border)", borderRadius: "var(--r8)", background: "var(--g50)", color: "var(--ink2)", fontSize: ".82rem", fontWeight: 600 }}>
          ← Back to Website
        </Link>
      </div>
    </div>
  );
}
