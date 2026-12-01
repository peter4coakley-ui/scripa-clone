import { useState, type FormEvent } from "react";
import { PhoneField, type ContactField } from "./PhoneField";

export interface ContactFieldState {
  detectedCountry?: string | null;
}

export interface ChatStateLike {
  config?: {
    contactForm?: {
      enabled?: boolean;
      fields?: ContactField[];
    };
    compliance?: {
      consentText?: string;
      showConsentCheckbox?: boolean;
      defaultConsentCheck?: boolean;
      consentRequired?: boolean;
      a2pConsentText?: string;
    };
  } | null;
  error?: { message?: string; field?: string } | null;
  requestState?: string;
  captchaRequired?: boolean;
}

export interface ChatClientLike {
  submitContactForm: (payload: Record<string, unknown>) => Promise<void>;
}

export function ContactForm({
  state,
  chat,
}: {
  state: ContactFieldState & ChatStateLike;
  chat: ChatClientLike;
}) {
  const fields = state.config?.contactForm?.fields ?? [];
  const [values, setValues] = useState<Record<string, string>>({});
  const [missing, setMissing] = useState<string[]>([]);
  const [consent, setConsent] = useState(
    state.config?.compliance?.defaultConsentCheck ?? false,
  );
  const submitting = state.requestState === "in_progress";
  const compliance = state.config?.compliance;

  const setField = (key: string, v: string) =>
    setValues((prev) => ({ ...prev, [key]: v }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const req = fields.filter((f) => f.required);
    const miss = req.filter((f) => !(values[f.value] ?? "").trim());
    if (miss.length) {
      setMissing(miss.map((f) => f.label));
      return;
    }
    if (compliance?.consentRequired && !consent) return;
    setMissing([]);
    const payload = Object.fromEntries(
      fields.map((f) => [f.value, values[f.value] ?? ""]),
    );
    await chat.submitContactForm({ ...payload, consentGiven: consent });
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 p-4">
      {fields.map((field) => {
        const isPhone = field.dataType === "PHONE";
        const isEmail = field.dataType === "EMAIL";
        return (
          <div key={field.value} className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-foreground-700">
              {field.label}
              {field.required && <span className="text-primary-500"> *</span>}
            </label>
            {isPhone ? (
              <PhoneField field={field} state={state} onChange={setField} />
            ) : (
              <input
                type={isEmail ? "email" : "text"}
                name={field.value}
                required={field.required}
                placeholder={field.placeholder}
                value={values[field.value] ?? ""}
                onChange={(e) => setField(field.value, e.target.value)}
                className="rounded-lg border border-foreground-900/15 bg-background-50 px-3 py-2.5 text-sm outline-none focus:border-primary-500"
              />
            )}
            {state.error?.field === field.value && (
              <span className="text-xs text-primary-500">
                {state.error.message}
              </span>
            )}
          </div>
        );
      })}

      {compliance?.consentText && !compliance?.showConsentCheckbox && (
        <p className="text-xs leading-relaxed text-foreground-500">
          {compliance.consentText}
        </p>
      )}
      {compliance?.a2pConsentText && (
        <p className="text-xs leading-relaxed text-foreground-500">
          {compliance.a2pConsentText}
        </p>
      )}
      {compliance?.showConsentCheckbox && (
        <label className="flex items-start gap-2 text-xs text-foreground-700">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5"
          />
          <span>{compliance.consentText}</span>
        </label>
      )}

      {missing.length > 0 && (
        <p className="text-xs text-primary-500">
          Please fill in: {missing.join(", ")}
        </p>
      )}
      {state.error && !state.error.field && (
        <p className="text-xs text-primary-500">{state.error.message}</p>
      )}

      <button
        type="submit"
        disabled={
          submitting ||
          (compliance?.consentRequired && !consent) ||
          state.captchaRequired
        }
        className="mt-1 rounded-lg bg-primary-500 px-4 py-3 text-sm font-semibold text-background-50 transition-colors hover:bg-primary-600 disabled:opacity-50"
      >
        {submitting ? "Sending…" : "Start chat"}
      </button>
    </form>
  );
}
