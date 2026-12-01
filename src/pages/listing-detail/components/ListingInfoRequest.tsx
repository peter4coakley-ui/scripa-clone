import useFormSubmit from "@/hooks/useFormSubmit";
import {
  FieldLabel,
  Honeypot,
  SelectInput,
  TextArea,
  TextInput,
} from "@/components/base/Field";
import { trackFormSubmission, CUSTOM_FIELDS } from "@/lib/tracking";

interface ListingInfoRequestProps {
  propertyName: string;
  propertyArea: string;
}

export default function ListingInfoRequest({
  propertyName,
  propertyArea,
}: ListingInfoRequestProps) {
  const { status, errorMsg, submit } = useFormSubmit(
    "https://readdy.ai/api/form/dbvjbrdi2vh805afsc5g",
    (data) => {
      const name = String(data.get("name") ?? "").trim();
      const nameParts = name.split(/\s+/);
      trackFormSubmission({
        formId: "listing-inquiry",
        formName: "Listing Info Request",
        standard: {
          first_name: nameParts[0] ?? "",
          last_name: nameParts.slice(1).join(" ") || name,
          email: String(data.get("email") ?? ""),
          phone: String(data.get("phone") ?? ""),
          calendar_notes: String(data.get("message") ?? ""),
        },
        custom: {
          [CUSTOM_FIELDS.property]: {
            value: String(data.get("property") ?? ""),
            label: "Property",
          },
          [CUSTOM_FIELDS.interest]: {
            value: String(data.get("interest") ?? ""),
            label: "Interest",
          },
        },
      });
    },
  );

  return (
    <form
      id="listing-inquiry"
      data-readdy-form
      onSubmit={submit}
      className="bg-background-50 rounded-[28px] border border-background-300 p-6 md:p-8 w-full box-border"
    >
      <Honeypot fieldId="listing_website_alt" />
      <input
        type="hidden"
        name="property"
        value={`${propertyName}, ${propertyArea}`}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="min-w-0">
          <FieldLabel htmlFor="listing-name">Name</FieldLabel>
          <TextInput
            id="listing-name"
            name="name"
            type="text"
            required
            placeholder="Your name"
          />
        </div>
        <div className="min-w-0">
          <FieldLabel htmlFor="listing-email">Email</FieldLabel>
          <TextInput
            id="listing-email"
            name="email"
            type="email"
            required
            placeholder="you@email.com"
          />
        </div>
        <div className="min-w-0">
          <FieldLabel htmlFor="listing-phone">Phone</FieldLabel>
          <TextInput
            id="listing-phone"
            name="phone"
            type="tel"
            placeholder="(315) 000-0000"
          />
        </div>
        <div className="min-w-0">
          <FieldLabel htmlFor="listing-interest">What do you need</FieldLabel>
          <SelectInput
            id="listing-interest"
            name="interest"
            defaultValue="Everything available"
          >
            <option value="Everything available">Everything available</option>
            <option value="Current pricing">Current pricing</option>
            <option value="Plans and dimensions">Plans and dimensions</option>
            <option value="Lease terms">Lease terms</option>
            <option value="Schedule a showing">Schedule a showing</option>
          </SelectInput>
        </div>
        <div className="sm:col-span-2 min-w-0">
          <FieldLabel htmlFor="listing-message">Anything else</FieldLabel>
          <TextArea
            id="listing-message"
            name="message"
            rows={4}
            maxLength={500}
            placeholder="Timeline, budget or questions you want answered."
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold text-base px-7 py-4 whitespace-nowrap cursor-pointer transition-all disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <i className="ri-loader-4-line animate-spin" aria-hidden="true" />{" "}
            Sending
          </>
        ) : (
          <>
            Send request
            <span className="w-5 h-5 flex items-center justify-center transition-transform group-hover:translate-x-1">
              <i className="ri-arrow-right-line" aria-hidden="true" />
            </span>
          </>
        )}
      </button>

      <p className="mt-4 text-xs text-foreground-500">
        We reply on business days. No automated listings, a person answers.
      </p>

      {status === "success" && (
        <div className="mt-5 rounded-2xl bg-foreground-950 text-background-50 px-4 py-3 text-sm flex items-center gap-3">
          <i
            className="ri-checkbox-circle-fill text-primary-400"
            aria-hidden="true"
          />
          Got it. We will send the information over shortly.
        </div>
      )}
      {status === "error" && (
        <div className="mt-5 rounded-2xl bg-primary-100 text-primary-900 px-4 py-3 text-sm flex items-start gap-3">
          <i className="ri-error-warning-fill mt-0.5" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}
    </form>
  );
}
