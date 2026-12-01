import { FormEvent, useRef, useState } from "react";
import useFormSubmit from "@/hooks/useFormSubmit";
import { Honeypot } from "@/components/base/Field";
import { trackFormSubmission, CUSTOM_FIELDS } from "@/lib/tracking";

const CONSENT_STATEMENT =
  "I agree to receive marketing emails, market updates and listing alerts from The Scripa Group. I understand I can unsubscribe at any time.";

export default function NewsletterSignup() {
  const { status, errorMsg, submit } = useFormSubmit(
    "https://readdy.ai/api/form/davj4dmoc082o2i1k0r0",
    (data) => {
      trackFormSubmission({
        formId: "newsletter-signup",
        formName: "Newsletter Signup",
        standard: {
          email: String(data.get("email") ?? ""),
        },
        custom: {
          [CUSTOM_FIELDS.consentTimestamp]: {
            value: String(data.get("consent_timestamp") ?? ""),
            label: "Consent Timestamp",
          },
          [CUSTOM_FIELDS.consentStatement]: {
            value: String(data.get("consent_statement") ?? ""),
            label: "Consent Statement",
          },
          [CUSTOM_FIELDS.marketingConsent]: {
            value: data.get("marketing_consent") ? "yes" : "",
            label: "Marketing Consent",
          },
        },
      });
    },
  );
  const [consented, setConsented] = useState(false);
  const [showConsentError, setShowConsentError] = useState(false);
  const stampRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (stampRef.current) {
      stampRef.current.value = new Date().toISOString();
    }
    if (!consented) {
      event.preventDefault();
      setShowConsentError(true);
      return;
    }
    setShowConsentError(false);
    submit(event);
  };

  return (
    <div className="border-b border-background-300">
      <div className="px-6 md:px-10 lg:px-14 py-12 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-4">
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              Newsletter
            </div>
            <h3 className="font-heading font-extrabold text-2xl md:text-3xl tracking-[-0.02em] leading-[1.05] text-foreground-950">
              Market insights, straight to your inbox.
            </h3>
            <p className="mt-3 max-w-md text-sm text-foreground-700 leading-relaxed">
              Occasional updates on new listings, local market moves and Central
              New York real estate. No spam, unsubscribe anytime.
            </p>
          </div>

          <div className="lg:col-span-7">
            <form
              id="newsletter-signup"
              data-readdy-form
              onSubmit={handleSubmit}
              noValidate
            >
              <Honeypot fieldId="newsletter_website_alt" />
              <input
                ref={stampRef}
                type="hidden"
                name="consent_timestamp"
                defaultValue=""
              />
              <input
                type="hidden"
                name="consent_statement"
                value={CONSENT_STATEMENT}
              />

              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@email.com"
                  autoComplete="email"
                  className="flex-1 w-full rounded-full bg-background-50 border border-background-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none px-5 py-4 text-sm text-foreground-950 placeholder:text-foreground-400 transition-all"
                />
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold text-sm px-7 py-4 whitespace-nowrap cursor-pointer transition-all disabled:opacity-60"
                >
                  {status === "submitting" ? (
                    <>
                      <i className="ri-loader-4-line animate-spin" /> Joining
                    </>
                  ) : (
                    <>
                      Subscribe
                      <span className="w-4 h-4 flex items-center justify-center transition-transform group-hover:translate-x-1">
                        <i className="ri-arrow-right-line" />
                      </span>
                    </>
                  )}
                </button>
              </div>

              <label
                htmlFor="newsletter-consent"
                className="mt-4 flex items-start gap-3 cursor-pointer group"
              >
                <span className="mt-0.5 w-5 h-5 shrink-0 flex items-center justify-center">
                  <input
                    id="newsletter-consent"
                    name="marketing_consent"
                    type="checkbox"
                    value="yes"
                    checked={consented}
                    onChange={(e) => {
                      setConsented(e.target.checked);
                      if (e.target.checked) setShowConsentError(false);
                    }}
                    className="appearance-none w-5 h-5 rounded-md border border-background-400 bg-background-50 checked:bg-primary-500 checked:border-primary-500 cursor-pointer transition-colors relative checked:after:content-[''] checked:after:absolute checked:after:left-[6px] checked:after:top-[2px] checked:after:w-[5px] checked:after:h-[10px] checked:after:border-background-50 checked:after:border-r-2 checked:after:border-b-2 checked:after:rotate-45"
                  />
                </span>
                <span className="text-xs text-foreground-600 leading-relaxed group-hover:text-foreground-800 transition-colors">
                  {CONSENT_STATEMENT}
                </span>
              </label>

              {showConsentError && (
                <p className="mt-3 text-xs text-primary-700 flex items-center gap-2">
                  <i className="ri-error-warning-line" />
                  Please tick the box to confirm you would like to receive
                  marketing emails.
                </p>
              )}

              {status === "success" && (
                <div className="mt-4 rounded-2xl bg-foreground-950 text-background-50 px-4 py-3 text-sm flex items-center gap-3">
                  <i className="ri-checkbox-circle-fill text-primary-400" />
                  You are on the list. Watch your inbox.
                </div>
              )}
              {status === "error" && (
                <div className="mt-4 rounded-2xl bg-primary-100 text-primary-900 px-4 py-3 text-sm flex items-start gap-3">
                  <i className="ri-error-warning-fill mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
