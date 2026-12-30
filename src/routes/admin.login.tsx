import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Wand2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Field } from "@/components/site/Field";
import { SmartImage } from "@/components/site/SmartImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ADMIN_EMAIL, ADMIN_PASSWORD } from "@/lib/data";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [{ title: "Admin Login — JP Sanghvi" }, { name: "description", content: "Demo admin login for the JP Sanghvi website." }, { name: "robots", content: "noindex" }] }),
  component: Page,
});

function Page() {
  const { login, adminAuth, ready } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (ready && adminAuth) void navigate({ to: "/admin/dashboard", replace: true });
  }, [ready, adminAuth, navigate]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return setError("Enter both username and password.");
    if (!login(email, password)) return setError("Incorrect username or password.");
    setError("");
  };

  return (
    <div className="relative isolate grid min-h-dvh place-items-center bg-primary-deep p-4">
      <SmartImage src="/images/fabric-display.jpg" alt="" eager className="absolute inset-0 -z-10 size-full opacity-30" />
      <div className="w-full max-w-md animate-fade-up rounded-lg bg-card p-6 shadow-elegant sm:p-9">
        <p className="eyebrow">JP Sanghvi</p>
        <h1 className="mt-2 text-4xl font-medium text-primary">Admin Login</h1>
        <div className="mt-5 rounded-md border border-gold/50 bg-background p-4 text-sm">
          <p className="font-medium text-primary">Demo Admin Credentials</p>
          <p className="mt-1">Username: <span className="font-medium">{ADMIN_EMAIL}</span></p>
          <p>Password: <span className="font-medium">{ADMIN_PASSWORD}</span></p>
          <Button type="button" variant="gold" className="mt-3 h-11 w-full" onClick={() => { setEmail(ADMIN_EMAIL); setPassword(ADMIN_PASSWORD); setError(""); }}>
            <Wand2 /> Auto Fill Credentials
          </Button>
        </div>
        <form onSubmit={submit} noValidate className="mt-5 space-y-4">
          <Field label="Email / Username" htmlFor="adm-email"><Input id="adm-email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" className="h-11" /></Field>
          <Field label="Password" htmlFor="adm-pass" error={error || undefined}>
            <div className="relative">
              <Input id="adm-pass" type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" className="h-11 pr-11" />
              <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-0 top-0 grid size-11 place-items-center text-muted-foreground">
                {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </Field>
          <Button type="submit" size="xl" className="w-full">Login</Button>
        </form>
        <p className="mt-4 text-xs text-muted-foreground">Demo-only sign-in kept in this browser. It is not production-grade security.</p>
        <Link to="/" className="mt-3 inline-block text-sm text-secondary hover:underline">← Back to website</Link>
      </div>
    </div>
  );
}
