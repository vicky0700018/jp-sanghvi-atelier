import { CheckCircle2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { isValidEmail, isValidMobile, normaliseMobile } from "@/lib/rules";
import { useStore, type EnquiryTarget } from "@/lib/store";

import { Field } from "./Field";

type Form = { name: string; mobile: string; email: string; productName: string; quantity: string; message: string };
const empty = (productName: string, cust?: { name: string; mobile: string; email: string } | null): Form => ({
  name: cust?.name ?? "",
  mobile: cust?.mobile ?? "",
  email: cust?.email ?? "",
  productName,
  quantity: "",
  message: "",
});

export function EnquiryForm({
  target,
  defaultSubject = "General Wholesale Enquiry",
  onDone,
  idPrefix = "enq",
}: {
  target: EnquiryTarget;
  defaultSubject?: string;
  onDone?: () => void;
  idPrefix?: string;
}) {
  const { addEnquiry, currentCustomer } = useStore();
  const subject = target?.productName ?? defaultSubject;
  const [form, setForm] = useState<Form>(() => empty(subject, currentCustomer));
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setForm(empty(subject, currentCustomer));
    setErrors({});
    setSent(false);
  }, [subject, currentCustomer]);

  const update = (key: keyof Form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof Form, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!isValidMobile(form.mobile)) next.mobile = "Enter a valid 10-digit mobile number.";
    if (form.email.trim() && !isValidEmail(form.email)) next.email = "Enter a valid email address.";
    if (!form.productName.trim()) next.productName = "Please tell us which product you need.";
    if (!form.quantity.trim()) next.quantity = "Please enter the quantity you need.";
    if (form.message.trim().length < 5) next.message = "Please add a short message.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    addEnquiry({
      name: form.name.trim(),
      mobile: normaliseMobile(form.mobile) ?? form.mobile.trim(),
      email: form.email.trim(),
      productId: target?.productId ?? "",
      productName: form.productName.trim(),
      quantity: form.quantity.trim(),
      message: form.message.trim(),
    });
    setSent(true);
  };

  if (sent) {
    return (
      <div className="animate-fade-up py-6 text-center" role="status">
        <CheckCircle2 className="mx-auto size-12 text-success" />
        <h3 className="mt-4 text-2xl">Enquiry Submitted</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
          Thank you, {form.name.trim()}. Your enquiry for <span className="font-medium text-foreground">{form.productName}</span> has been
          recorded. This is a demo submission — our team would normally contact you shortly.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button variant="outline" onClick={() => { setForm(empty(subject, currentCustomer)); setSent(false); }}>
            Send Another
          </Button>
          {onDone ? <Button onClick={onDone}>Close</Button> : null}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Field label="Customer Name" htmlFor={`${idPrefix}-name`} error={errors.name} required>
        <Input id={`${idPrefix}-name`} value={form.name} onChange={update("name")} autoComplete="name" />
      </Field>
      <Field label="Mobile Number" htmlFor={`${idPrefix}-mobile`} error={errors.mobile} required>
        <Input id={`${idPrefix}-mobile`} value={form.mobile} onChange={update("mobile")} inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" />
      </Field>
      <Field label="Email Address (Optional)" htmlFor={`${idPrefix}-email`} error={errors.email}>
        <Input id={`${idPrefix}-email`} type="email" value={form.email} onChange={update("email")} autoComplete="email" />
      </Field>
      <Field label="Required Quantity" htmlFor={`${idPrefix}-qty`} error={errors.quantity} required>
        <Input id={`${idPrefix}-qty`} value={form.quantity} onChange={update("quantity")} placeholder="e.g. 250 metres" />
      </Field>
      <Field label="Product Name" htmlFor={`${idPrefix}-product`} error={errors.productName} required className="sm:col-span-2">
        <Input
          id={`${idPrefix}-product`}
          value={form.productName}
          onChange={update("productName")}
          readOnly={Boolean(target)}
          className={target ? "bg-muted" : undefined}
        />
      </Field>
      <Field label="Enquiry Message" htmlFor={`${idPrefix}-message`} error={errors.message} required className="sm:col-span-2">
        <Textarea id={`${idPrefix}-message`} rows={4} value={form.message} onChange={update("message")} placeholder="Tell us about your requirement" />
      </Field>
      <div className="sm:col-span-2">
        <Button type="submit" size="xl" className="w-full">
          Submit Enquiry
        </Button>
      </div>
    </form>
  );
}
