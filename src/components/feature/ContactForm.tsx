import useFormSubmit from "@/hooks/useFormSubmit";
import {
  FieldLabel,
  Honeypot,
  SelectInput,
  TextArea,
  TextInput,
} from "@/components/base/Field";
import { CONTACT_AGENT_OPTIONS } from "@/mocks/team";
import { trackFormSubmission, CUSTOM_FIELDS } from "@/lib/tracking";

export default function ContactForm() {
  const { status, errorMsg, submit } = useFormSubmit(
    "https://readdy.ai/api/form/dau5qlom252sfkho18rg",
    (data) => {
      const name = String(data.get("name") ?? "").trim();
      const nameParts = name.split(/\s+/);
      trackFormSubmission({
        formId: "contact-form",
        formName: "Contact Form",
        standard: {
          first_name: nameParts[0] ?? "",
          last_name: nameParts.slice(1).join(" ") || name,
          email: String(data.get("email") ?? ""),
          phone: String(data.get("phone") ?? ""),
          calendar_notes: String(data.get("message") ?? ""),
        },
        custom: {
          [CUSTOM_FIELDS.preferredAgent]: {
            value: String(data.get("preferred_agent") ?? ""),
            label: "Preferred Agent",
          },
        },
      });
    },
  );

  return (
    <form
      id="contact-enquiry"
      data-readdy-form
      onSubmit={submit}
      className="bg-background-50 rounded-[28px] border border-background-300 p-6 md:p-9 shadow-sm"
    >
      <Honeypot fieldId="contact_website_alt" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <FieldLabel htmlFor="contact-name">Name</FieldLabel>
          <TextInput
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Your name"
          />
        </div>
        <div>
          <FieldLabel htmlFor="contact-email">Email</FieldLabel>
          <TextInput
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="you@email.com"
          />
        </div>
        <div className="sm:col-span-2">
          <FieldLabel htmlFor="contact-phone">Phone</FieldLabel>
          <TextInput
            id="contact-phone"
            name="phone"
            type="tel"
            required
            placeholder="(315) 000-0000"
          />
        </div>
        <div className="sm:col-span-2 min-w-0">
          <FieldLabel htmlFor="contact-agent">Preferred agent</FieldLabel>
          <SelectInput
            id="contact-agent"
            name="preferred_agent"
            defaultValue="No preference"
          >
            <option value="No preference">
              No preference (first available)
            </option>
            {CONTACT_AGENT_OPTIONS.map((agent) => (
              <option key={agent} value={agent}>
                {agent}
              </option>
            ))}
          </SelectInput>
          <p className="mt-2 text-xs text-foreground-500">
            Pick a specific agent or let us match you with the right one.
          </p>
        </div>
        <div className="sm:col-span-2">
          <FieldLabel htmlFor="contact-message">How can we help</FieldLabel>
          <TextArea
            id="contact-message"
            name="message"
            rows={5}
            maxLength={500}
            placeholder="Tell us what you are working on."
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group mt-6 inline-flex items-center gap-3 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold text-base px-7 py-4 whitespace-nowrap cursor-pointer transition-all disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <i className="ri-loader-4-line animate-spin" /> Sending
          </>
        ) : (
          <>
            Send message
            <span className="w-5 h-5 flex items-center justify-center transition-transform group-hover:translate-x-1">
              <i className="ri-arrow-right-line" />
            </span>
          </>
        )}
      </button>

      {status === "success" && (
        <div className="mt-6 rounded-2xl bg-foreground-950 text-background-50 px-4 py-3 text-sm flex items-center gap-3">
          <i className="ri-checkbox-circle-fill text-primary-400" />
          Got it. We will get back to you shortly.
        </div>
      )}
      {status === "error" && (
        <div className="mt-6 rounded-2xl bg-primary-100 text-primary-900 px-4 py-3 text-sm flex items-start gap-3">
          <i className="ri-error-warning-fill mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}
    </form>
  );
}
