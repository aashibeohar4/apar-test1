"use client";

import { useRef, useState } from "react";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Field = "name" | "email" | "company" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY: Values = { name: "", email: "", company: "", message: "" };

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Please tell us your name.";
  if (!values.email.trim()) {
    errors.email = "Please add an email so we can reply.";
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = "That email doesn't look right.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "A little more detail helps — at least 10 characters.";
  }
  return errors;
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState<string>("");

  const update = (field: Field) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    // Clear a field error as the user corrects it.
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const focusFirstInvalid = () => {
    const el = formRef.current?.querySelector<HTMLElement>(
      '[aria-invalid="true"]',
    );
    el?.focus();
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setServerMessage("");
      // Let the DOM update with aria-invalid before focusing.
      requestAnimationFrame(focusFirstInvalid);
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      // botField is a honeypot — see the hidden field below.
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, botField: "" }),
      });

      if (!res.ok) {
        const data: { error?: string; errors?: Errors } = await res
          .json()
          .catch(() => ({}));
        if (data.errors) setErrors(data.errors);
        setStatus("error");
        setServerMessage(
          data.error ?? "Something went wrong. Please try again.",
        );
        requestAnimationFrame(focusFirstInvalid);
        return;
      }

      setStatus("success");
      setValues(EMPTY);
    } catch {
      setStatus("error");
      setServerMessage(
        "We couldn't reach the server. Check your connection and try again.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-5 border border-border bg-muted/40 p-8 md:p-10"
      >
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <Check className="size-6" aria-hidden />
        </span>
        <div>
          <h3 className="font-display text-2xl tracking-tight">
            Thanks — message received.
          </h3>
          <p className="mt-2 max-w-sm text-muted-foreground">
            We read every note ourselves and usually reply within two business
            days.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setStatus("idle");
            setServerMessage("");
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  const describedBy = (field: Field, hint?: string) =>
    [errors[field] ? `${field}-error` : null, hint ? `${field}-hint` : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      {/* Honeypot: hidden from users, catches naive bots. */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden" tabIndex={-1}>
        <label htmlFor="botField">Leave this field empty</label>
        <input id="botField" name="botField" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FieldRow id="name" label="Name" error={errors.name}>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={update("name")}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            required
          />
        </FieldRow>

        <FieldRow id="email" label="Email" error={errors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update("email")}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            required
          />
        </FieldRow>
      </div>

      <FieldRow id="company" label="Company" optional>
        <Input
          id="company"
          name="company"
          autoComplete="organization"
          value={values.company}
          onChange={update("company")}
        />
      </FieldRow>

      <FieldRow id="message" label="What can we help with?" error={errors.message}>
        <Textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={update("message")}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy("message")}
          placeholder="A sentence or two about your project, timeline and goals."
          required
        />
      </FieldRow>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button
          type="submit"
          variant="accent"
          size="lg"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending…" : "Send message"}
        </Button>

        {/* Live region announces the form-level outcome to assistive tech. */}
        <p
          role="status"
          aria-live="polite"
          className="text-sm text-destructive empty:hidden"
        >
          {status === "error" && serverMessage ? serverMessage : ""}
        </p>
      </div>
    </form>
  );
}

function FieldRow({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-2">
        <Label htmlFor={id}>{label}</Label>
        {optional && (
          <span className="text-xs text-muted-foreground">Optional</span>
        )}
      </div>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
