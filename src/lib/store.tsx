import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";

import {
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
  FALLBACK_IMAGE,
  seedBrands,
  seedCategories,
  seedCustomerAccounts,
  seedEnquiries,
  seedHome,
  seedOrders,
  seedProducts,
  seedSettings,
  type Brand,
  type CartItem,
  type Category,
  type Customer,
  type CustomerAccount,
  type Enquiry,
  type HomeContent,
  type Order,
  type Product,
  type Settings,
} from "./data";
import { clampQty, makeOrderNumber, normaliseMobile } from "./rules";

export type StoreState = {
  products: Product[];
  categories: Category[];
  brands: Brand[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  enquiries: Enquiry[];
  settings: Settings;
  home: HomeContent;
  adminAuth: boolean;
  customerAccounts: CustomerAccount[];
  customerSessionId: string | null;
};

const seed: StoreState = {
  products: seedProducts,
  categories: seedCategories,
  brands: seedBrands,
  cart: [],
  wishlist: [],
  orders: seedOrders,
  enquiries: seedEnquiries,
  settings: seedSettings,
  home: seedHome,
  adminAuth: false,
  customerAccounts: seedCustomerAccounts,
  customerSessionId: null,
};

const PREFIX = "jps:v2:";
const KEYS = Object.keys(seed) as (keyof StoreState)[];

export type EnquiryTarget = { productId: string; productName: string } | null;

type AuthResult = { ok: boolean; error?: string };

type Store = StoreState & {
  /** False until saved data has been read from the browser. */
  ready: boolean;
  set: <K extends keyof StoreState>(key: K, updater: (prev: StoreState[K]) => StoreState[K]) => void;
  getProduct: (id: string) => Product | undefined;
  categoryName: (id: string) => string;
  cartCount: number;
  addToCart: (product: Product, qty?: number) => void;
  setCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  toggleWishlist: (product: Product) => void;
  addEnquiry: (e: Omit<Enquiry, "id" | "date" | "status">) => void;
  placeOrder: (customer: Customer) => Order | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  currentCustomer: CustomerAccount | null;
  customerLogin: (identifier: string, password: string) => AuthResult;
  customerRegister: (input: Omit<CustomerAccount, "id" | "createdAt">) => AuthResult;
  customerLogout: () => void;
  updateCustomerProfile: (patch: Partial<Omit<CustomerAccount, "id" | "createdAt" | "password">>) => void;
  enquiryTarget: EnquiryTarget;
  enquiryOpen: boolean;
  openEnquiry: (target?: EnquiryTarget) => void;
  closeEnquiry: () => void;
  resetDemo: () => void;
};

const Ctx = createContext<Store | null>(null);

export const stepFor = (p: Pick<Product, "unit">) => (p.unit === "metre" ? 0.5 : 1);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoreState>(seed);
  const [ready, setReady] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryTarget, setEnquiryTarget] = useState<EnquiryTarget>(null);

  // Saved data is read after the first render so server and browser markup match.
  useEffect(() => {
    const loaded: Partial<StoreState> = {};
    for (const key of KEYS) {
      try {
        const raw = window.localStorage.getItem(PREFIX + key);
        if (raw !== null) (loaded as Record<string, unknown>)[key] = JSON.parse(raw);
      } catch {
        // ignore unreadable entries and keep the default
      }
    }
    setState((s) => ({
      ...s,
      ...loaded,
      settings: { ...s.settings, ...loaded.settings },
      home: { ...s.home, ...loaded.home, sections: { ...s.home.sections, ...loaded.home?.sections } },
    }));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      for (const key of KEYS) window.localStorage.setItem(PREFIX + key, JSON.stringify(state[key]));
    } catch {
      toast.error("Browser storage is full. Remove some uploaded images and try again.");
    }
  }, [state, ready]);

  const set = useCallback<Store["set"]>((key, updater) => {
    setState((s) => ({ ...s, [key]: updater(s[key]) }));
  }, []);

  const value = useMemo<Store>(() => {
    const getProduct = (id: string) => state.products.find((p) => p.id === id);
    const currentCustomer =
      state.customerSessionId
        ? state.customerAccounts.find((c) => c.id === state.customerSessionId) ?? null
        : null;

    return {
      ...state,
      ready,
      set,
      getProduct,
      categoryName: (id) => state.categories.find((c) => c.id === id)?.name ?? "Uncategorised",
      cartCount: state.cart.length,
      addToCart: (product, qty) => {
        if (product.stock <= 0) {
          toast.error("This item is currently out of stock.");
          return;
        }
        const step = stepFor(product);
        set("cart", (cart) => {
          const existing = cart.find((c) => c.productId === product.id);
          const next = clampQty((existing?.qty ?? 0) + (qty ?? 1), product.stock, step);
          return existing
            ? cart.map((c) => (c.productId === product.id ? { ...c, qty: next } : c))
            : [...cart, { productId: product.id, qty: next }];
        });
        toast.success(`${product.name} added to cart`);
      },
      setCartQty: (productId, qty) => {
        const product = getProduct(productId);
        if (!product) return;
        set("cart", (cart) =>
          cart.map((c) => (c.productId === productId ? { ...c, qty: clampQty(qty, product.stock, stepFor(product)) } : c)),
        );
      },
      removeFromCart: (productId) => set("cart", (cart) => cart.filter((c) => c.productId !== productId)),
      toggleWishlist: (product) => {
        const has = state.wishlist.includes(product.id);
        set("wishlist", (w) => (has ? w.filter((id) => id !== product.id) : [...w, product.id]));
        toast(has ? "Removed from wishlist" : "Saved to wishlist");
      },
      addEnquiry: (e) =>
        set("enquiries", (list) => [{ ...e, id: uid(), date: new Date().toISOString(), status: "Pending" }, ...list]),
      placeOrder: (customer) => {
        const items = state.cart.flatMap((c) => {
          const p = getProduct(c.productId);
          return p
            ? [{ productId: p.id, name: p.name, image: p.images[0] ?? FALLBACK_IMAGE, price: p.price, qty: c.qty, unit: p.unit }]
            : [];
        });
        if (items.length === 0) return null;
        const now = new Date();
        const order: Order = {
          id: uid(),
          number: makeOrderNumber(now, Math.random()),
          date: now.toISOString(),
          customer,
          items,
          total: items.reduce((s, l) => s + l.price * l.qty, 0),
          status: "Pending",
        };
        setState((s) => ({
          ...s,
          orders: [order, ...s.orders],
          cart: [],
          products: s.products.map((p) => {
            const l = items.find((i) => i.productId === p.id);
            return l ? { ...p, stock: Math.max(0, p.stock - l.qty) } : p;
          }),
        }));
        return order;
      },
      login: (email, password) => {
        const ok = email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD;
        if (ok) set("adminAuth", () => true);
        return ok;
      },
      logout: () => set("adminAuth", () => false),
      currentCustomer,
      customerLogin: (identifier, password) => {
        const raw = identifier.trim();
        const mob = normaliseMobile(raw);
        const lower = raw.toLowerCase();
        const found = state.customerAccounts.find((c) => {
          const matchesMobile = mob !== null && (normaliseMobile(c.mobile) ?? c.mobile) === mob;
          const matchesEmail = c.email.trim().length > 0 && c.email.trim().toLowerCase() === lower;
          return (matchesMobile || matchesEmail) && c.password === password;
        });
        if (!found) {
          return { ok: false, error: "Invalid mobile/email or password." };
        }
        set("customerSessionId", () => found.id);
        toast.success(`Welcome back, ${found.name.split(/\s+/)[0]}`);
        return { ok: true };
      },
      customerRegister: (input) => {
        const mob = normaliseMobile(input.mobile) ?? input.mobile.trim();
        const emailLower = input.email.trim().toLowerCase();
        const dup = state.customerAccounts.some((c) => {
          const sameMobile = (normaliseMobile(c.mobile) ?? c.mobile) === mob;
          const sameEmail = emailLower.length > 0 && c.email.trim().toLowerCase() === emailLower;
          return sameMobile || sameEmail;
        });
        if (dup) {
          return { ok: false, error: "An account with this mobile number or email already exists." };
        }
        const account: CustomerAccount = {
          ...input,
          id: `c-${uid()}`,
          mobile: mob,
          email: input.email.trim(),
          name: input.name.trim(),
          createdAt: new Date().toISOString(),
        };
        setState((s) => ({
          ...s,
          customerAccounts: [account, ...s.customerAccounts],
          customerSessionId: account.id,
        }));
        toast.success(`Account created! Welcome, ${account.name.split(/\s+/)[0]}`);
        return { ok: true };
      },
      customerLogout: () => {
        set("customerSessionId", () => null);
        toast("Signed out");
      },
      updateCustomerProfile: (patch) => {
        if (!state.customerSessionId) return;
        const id = state.customerSessionId;
        set("customerAccounts", (list) =>
          list.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        );
        toast.success("Profile updated");
      },
      enquiryTarget,
      enquiryOpen,
      openEnquiry: (target) => {
        setEnquiryTarget(target ?? null);
        setEnquiryOpen(true);
      },
      closeEnquiry: () => setEnquiryOpen(false),
      resetDemo: () => setState((s) => ({ ...seed, adminAuth: s.adminAuth })),
    };
  }, [state, ready, set, enquiryOpen, enquiryTarget]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
