import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Info, Sparkles, UserCheck, Wand2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Field } from "@/components/site/Field";
import { SmartImage } from "@/components/site/SmartImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DEMO_CUSTOMER_LOGIN,
  DEMO_CUSTOMER_PASSWORD,
  type BuyerType,
} from "@/lib/data";
import { isValidEmail, isValidMobile, normaliseMobile } from "@/lib/rules";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>): { redirect?: string | undefined } => ({
    redirect: typeof search["redirect"] === "string" ? search["redirect"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Customer Login — JP Sanghvi" },
      { name: "description", content: "Sign in or create a demo customer account to track orders, enquiries and saved addresses at JP Sanghvi." },
      { property: "og:title", content: "Customer Login — JP Sanghvi" },
      { property: "og:description", content: "Sign in or create a demo customer account to track orders, enquiries and saved addresses at JP Sanghvi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { ready, currentCustomer, customerLogin, customerRegister } = useStore();
  const navigate = useNavigate();
  const { redirect } = Route.useSearch();
  const target = redirect === "/checkout" ? "/checkout" : "/account";

  const [tab, setTab] = useState<"signin" | "register">("signin");

  // Sign In state
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loginError, setLoginError] = useState("");

  // Register state
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [buyerType, setBuyerType] = useState<BuyerType>("Retail");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [regPass, setRegPass] = useState("");
  const [showRegPass, setShowRegPass] = useState(false);
  const [regErrors, setRegErrors] = useState<{
    name?: string;
    mobile?: string;
    email?: string;
    password?: string;
    form?: string;
  }>({});

  useEffect(() => {
    if (ready && currentCustomer) {
      void navigate({ to: target, replace: true });
    }
  }, [ready, currentCustomer, navigate, target]);

  const handleSignIn = (e: FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setLoginError("Enter your mobile number or email and password.");
      return;
    }
    const res = customerLogin(identifier, password);
    if (!res.ok) {
      setLoginError(res.error ?? "Unable to sign in.");
      return;
    }
    setLoginError("");
  };

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    const errs: typeof regErrors = {};
    if (name.trim().length < 2) errs.name = "Enter your full name.";
    if (!isValidMobile(mobile)) errs.mobile = "Enter a valid 10-digit Indian mobile number.";
    if (email.trim() && !isValidEmail(email)) errs.email = "Enter a valid email address.";
    if (regPass.length < 4) errs.password = "Choose a password of at least 4 characters.";
    setRegErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const res = customerRegister({
      name: name.trim(),
      mobile: normaliseMobile(mobile) ?? mobile.trim(),
      email: email.trim(),
      buyerType,
      city: city.trim() || "Ichalkaranji",
      state: "Maharashtra",
      pincode: "416115",
      address: address.trim(),
      password: regPass,
    });
    if (!res.ok) {
      setRegErrors({ form: res.error ?? "Registration failed." });
    }
  };

  return (
    <div className="container-x py-10 pb-24 md:py-14">
      <div className="mx-auto grid max-w-5xl grid-cols-1 overflow-hidden rounded-2xl border bg-card shadow-elegant lg:grid-cols-[1fr_1.15fr]">
        {/* Left Brand Showcase Panel */}
        <div className="relative isolate flex flex-col justify-between bg-primary-deep p-7 text-ivory sm:p-10">
          <SmartImage src="/images/mens-kurta.jpg" alt="" eager className="absolute inset-0 -z-10 size-full opacity-35" />
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-primary-deep/85 via-primary-deep/75 to-primary-deep/95" />
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-primary-deep/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
              <Sparkles className="size-3" /> Customer Portal
            </span>
            <h1 className="mt-4 font-display text-4xl font-medium leading-tight sm:text-5xl">
              Your Wardrobe &amp; Orders in One Place
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ivory/80">
              Sign in as a retail customer or wholesale buyer to view order status, reorder signature fabrics in one click, and auto-fill checkout details.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-gold/40 bg-primary/60 p-4 text-sm backdrop-blur-xs">
            <p className="flex items-center gap-2 font-medium text-gold">
              <UserCheck className="size-4" /> Demo Customer Account (Rahul Deshmukh)
            </p>
            <p className="mt-1.5 text-xs text-ivory/85">
              Mobile / Email: <span className="font-semibold text-ivory">{DEMO_CUSTOMER_LOGIN}</span> or{" "}
              <span className="font-semibold text-ivory">rahul.d@example.com</span>
            </p>
            <p className="text-xs text-ivory/85">
              Password: <span className="font-semibold text-ivory">{DEMO_CUSTOMER_PASSWORD}</span>
            </p>
            <Button
              type="button"
              variant="gold"
              size="sm"
              className="mt-3 w-full rounded-full"
              onClick={() => {
                setTab("signin");
                setIdentifier(DEMO_CUSTOMER_LOGIN);
                setPassword(DEMO_CUSTOMER_PASSWORD);
                setLoginError("");
              }}
            >
              <Wand2 className="size-4" /> Auto Fill Demo Customer
            </Button>
          </div>
        </div>

        {/* Right Auth Forms */}
        <div className="p-6 sm:p-10">
          <Tabs value={tab} onValueChange={(v) => setTab(v as "signin" | "register")}>
            <TabsList className="grid w-full grid-cols-2 rounded-full">
              <TabsTrigger value="signin" className="rounded-full">Sign In</TabsTrigger>
              <TabsTrigger value="register" className="rounded-full">Create Account</TabsTrigger>
            </TabsList>

            <TabsContent value="signin" className="mt-6">
              <h2 className="font-display text-3xl font-medium text-primary">Welcome Back</h2>
              <p className="mt-1 text-sm text-muted-foreground">Sign in using your registered mobile number or email.</p>

              <form onSubmit={handleSignIn} noValidate className="mt-6 space-y-4">
                <Field label="Mobile Number or Email" htmlFor="cust-id" required>
                  <Input
                    id="cust-id"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="10-digit mobile or email"
                    autoComplete="username"
                    className="h-11"
                  />
                </Field>
                <Field label="Password" htmlFor="cust-pass" error={loginError || undefined} required>
                  <div className="relative">
                    <Input
                      id="cust-pass"
                      type={showPass ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      className="h-11 pr-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((s) => !s)}
                      aria-label={showPass ? "Hide password" : "Show password"}
                      className="absolute right-0 top-0 grid size-11 place-items-center text-muted-foreground"
                    >
                      {showPass ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </Field>
                <Button type="submit" size="xl" className="w-full rounded-full">
                  Sign In
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="register" className="mt-6">
              <h2 className="font-display text-3xl font-medium text-primary">Create Account</h2>
              <p className="mt-1 text-sm text-muted-foreground">Register as a retail or wholesale buyer for faster checkout.</p>

              <form onSubmit={handleRegister} noValidate className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Full Name" htmlFor="reg-name" error={regErrors.name} required className="sm:col-span-2">
                  <Input id="reg-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
                </Field>
                <Field label="Mobile Number" htmlFor="reg-mobile" error={regErrors.mobile} required>
                  <Input id="reg-mobile" value={mobile} onChange={(e) => setMobile(e.target.value)} inputMode="tel" placeholder="10-digit mobile" />
                </Field>
                <Field label="Buyer Type" htmlFor="reg-type">
                  <select
                    id="reg-type"
                    value={buyerType}
                    onChange={(e) => setBuyerType(e.target.value as BuyerType)}
                    className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm outline-hidden focus:ring-1 focus:ring-ring"
                  >
                    <option value="Retail">Retail Customer</option>
                    <option value="Wholesale">Wholesale / Boutique</option>
                  </select>
                </Field>
                <Field label="Email (Optional)" htmlFor="reg-email" error={regErrors.email}>
                  <Input id="reg-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
                </Field>
                <Field label="City" htmlFor="reg-city">
                  <Input id="reg-city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Pune" />
                </Field>
                <Field label="Delivery Address (Optional)" htmlFor="reg-addr" className="sm:col-span-2">
                  <Input id="reg-addr" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street, landmark" />
                </Field>
                <Field label="Password" htmlFor="reg-pass" error={regErrors.password} required className="sm:col-span-2">
                  <div className="relative">
                    <Input
                      id="reg-pass"
                      type={showRegPass ? "text" : "password"}
                      value={regPass}
                      onChange={(e) => setRegPass(e.target.value)}
                      autoComplete="new-password"
                      className="h-10 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPass((s) => !s)}
                      aria-label={showRegPass ? "Hide password" : "Show password"}
                      className="absolute right-0 top-0 grid size-10 place-items-center text-muted-foreground"
                    >
                      {showRegPass ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </Field>
                {regErrors.form ? (
                  <p className="text-xs text-destructive sm:col-span-2" role="alert">{regErrors.form}</p>
                ) : null}
                <div className="sm:col-span-2">
                  <Button type="submit" size="xl" className="w-full rounded-full">
                    Create Demo Account
                  </Button>
                </div>
              </form>
            </TabsContent>
          </Tabs>

          <p className="mt-6 flex items-start gap-2 rounded-lg border bg-background p-3 text-xs text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0 text-gold-deep" />
            Demo-only customer sign-in saved in this browser’s localStorage. No real authentication or server account is created.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <Link to="/checkout" className="text-secondary hover:underline">
              Continue as guest →
            </Link>
            <Link to="/admin/login" className="hover:text-primary hover:underline">
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
