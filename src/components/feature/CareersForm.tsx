import { useState } from "react";
import useFormSubmit from "@/hooks/useFormSubmit";
import {
  FieldLabel,
  Honeypot,
  SelectInput,
  TextArea,
  TextInput,
} from "@/components/base/Field";
import { trackFormSubmission, CUSTOM_FIELDS } from "@/lib/tracking";

const INTERESTS = [
  "Commercial Services",
  "Residential Services",
  "Property Management",
  "Development & Advisory",
  "Media, Editing, & Videography",
  "General enquiry",
];

export default function CareersForm() {
  const { status, errorMsg, submit } = useFormSubmit(
    "https://readdy.ai/api/form/dau5qlom252sfkho18r0",
    (data) => {
      const name = String(data.get("name") ?? "").trim();
      const nameParts = name.split(/\s+/);
      trackFormSubmission({
        formId: "careers-form",
        formName: "Careers Enquiry Form",
        standard: {
          first_name: nameParts[0] ?? "",
          last_name: nameParts.slice(1).join(" ") || name,
          email: String(data.get("email") ?? ""),
          phone: String(data.get("phone") ?? ""),
          calendar_notes: String(data.get("additional_info") ?? ""),
        },
        custom: {
          [CUSTOM_FIELDS.interestedIn]: {
            value: String(data.get("interested_in") ?? ""),
            label: "Interested In",
          },
          [CUSTOM_FIELDS.additionalInfo]: {
            value: String(data.get("additional_info") ?? ""),
            label: "Additional Info",
          },
        },
      });
    },
  );
  const [tooLong, setTooLong] = useState(false);

  return (
    <form
      id="careers-enquiry"
      data-readdy-form
      onSubmit={submit}
      className="bg-background-50 rounded-[28px] border border-background-300 p-6 md:p-9 shadow-sm"
    >
      <Honeypot fieldId="careers_website_alt" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <FieldLabel htmlFor="careers-name">Name</FieldLabel>
          <TextInput
            id="careers-name"
            name="name"
            type="text"
            required
            placeholder="Your name"
          />
        </div>
        <div>
          <FieldLabel htmlFor="careers-email">Email</FieldLabel>
          <TextInput
            id="careers-email"
            name="email"
            type="email"
            required
            placeholder="you@email.com"
          />
        </div>
        <div>
          <FieldLabel htmlFor="careers-phone">Phone</FieldLabel>
          <TextInput
            id="careers-phone"
            name="phone"
            type="tel"
            required
            placeholder="(315) 000-0000"
          />
        </div>
        <div>
          <FieldLabel htmlFor="careers-interest">Interested in</FieldLabel>
          <SelectInput
            id="careers-interest"
            name="interested_in"
            required
            defaultValue=""
          >
            <option value="" disabled>
              Select an area
            </option>
            {INTERESTS.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </SelectInput>
        </div>
        <div className="sm:col-span-2">
          <FieldLabel htmlFor="careers-info">Additional info</FieldLabel>
          <TextArea
            id="careers-info"
            name="additional_info"
            rows={4}
            maxLength={500}
            onChange={(e) => setTooLong(e.target.value.length > 500)}
            placeholder="Tell us a little about yourself and what you are looking for."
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
            Send enquiry
            <span className="w-5 h-5 flex items-center justify-center transition-transform group-hover:translate-x-1">
              <i className="ri-arrow-right-line" />
            </span>
          </>
        )}
      </button>

      {tooLong && (
        <p className="mt-4 text-sm text-primary-600">
          Please keep your note under 500 characters.
        </p>
      )}
      {status === "success" && (
        <div className="mt-6 rounded-2xl bg-foreground-950 text-background-50 px-4 py-3 text-sm flex items-center gap-3">
          <i className="ri-checkbox-circle-fill text-primary-400" />
          Thanks. We will be in touch soon.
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
