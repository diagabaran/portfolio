"use client";

import { useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
} from "lucide-react";
import { cn } from "@/lib/utils";

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  // No key configured: hide the form instead of showing a dead button.
  if (!accessKey) return null;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const nextErrors: FieldErrors = {};
    if (name.length < 2) nextErrors.name = "Please enter your name.";
    if (!EMAIL_PATTERN.test(email))
      nextErrors.email = "Please enter a valid email address.";
    if (message.length < 10)
      nextErrors.message = "Please write at least 10 characters.";

    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      form
        .querySelector<HTMLElement>(`[name="${firstError}"]`)
        ?.focus();
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New message from ${name} (portfolio)`,
          from_name: name,
          name,
          email,
          message,
          botcheck: false,
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (response.ok && result?.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setFeedback(
          result?.message ??
            "Something went wrong. Please try again or email me directly.",
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Network error. Please check your connection and try again.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex h-full flex-col justify-center rounded-2xl border border-line bg-surface p-8"
      >
        <CheckCircle2 className="size-9 text-accent" aria-hidden="true" />
        <h3 className="mt-5 font-display text-xl tracking-tight">
          Message sent
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
          Thanks for reaching out. I&apos;ll get back to you as soon as I can.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 self-start rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-accent"
        >
          Send another message
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      onChange={(event) => {
        const target = event.target;
        if (
          !(target instanceof HTMLInputElement) &&
          !(target instanceof HTMLTextAreaElement)
        ) {
          return;
        }
        const field = target.name;
        if (field === "name" || field === "email" || field === "message") {
          setErrors((current) => ({ ...current, [field]: undefined }));
        }
      }}
      className="rounded-2xl border border-line bg-surface p-6 sm:p-8"
    >
      <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        <span aria-hidden="true" className="size-1.5 bg-accent" />
        Send a message
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field
          label="Name"
          name="name"
          error={errors.name}
          disabled={submitting}
          autoComplete="name"
          placeholder="Your name"
        />
        <Field
          label="Email"
          name="email"
          type="email"
          error={errors.email}
          disabled={submitting}
          autoComplete="email"
          placeholder="you@example.com"
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          disabled={submitting}
          placeholder="Tell me about your project, question or opportunity..."
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={cn(
            "mt-2 w-full resize-y rounded-lg border bg-bg px-3.5 py-2.5 text-sm placeholder:text-muted/60 focus:border-accent focus:outline-none",
            errors.message ? "border-red-500" : "border-line",
          )}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-2 text-xs text-red-600 dark:text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot for bots */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {status === "error" && feedback && (
        <p
          role="alert"
          className="mt-5 flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-3 text-sm text-red-700 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-on-accent shadow-lg shadow-accent/20 transition-all hover:bg-accent/90 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            Sending
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          </>
        ) : (
          <>
            Send message
            <Send className="size-4" aria-hidden="true" />
          </>
        )}
      </button>

      <p aria-live="polite" className="sr-only">
        {submitting ? "Sending your message" : ""}
      </p>
    </form>
  );
}

type FieldProps = {
  label: string;
  name: "name" | "email";
  type?: string;
  error?: string;
  disabled: boolean;
  autoComplete: string;
  placeholder: string;
};

function Field({
  label,
  name,
  type = "text",
  error,
  disabled,
  autoComplete,
  placeholder,
}: FieldProps) {
  const id = `contact-${name}`;
  return (
    <div>
      <label
        htmlFor={id}
        className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
      >
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        disabled={disabled}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "mt-2 w-full rounded-lg border bg-bg px-3.5 py-2.5 text-sm placeholder:text-muted/60 focus:border-accent focus:outline-none",
          error ? "border-red-500" : "border-line",
        )}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
