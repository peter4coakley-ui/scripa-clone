import { FormEvent, useState } from "react";

export type FormStatus = "idle" | "submitting" | "success" | "error";

interface ParsedResponse {
  code?: string;
  meta?: { message?: string; detail?: string };
}

/**
 * Shared submission handler for the built-in Form capability.
 * Handles honeypot, urlencoded payload, response parsing, and status.
 * Optionally fires a CRM tracking event on successful submission.
 */
export default function useFormSubmit(
  endpoint: string,
  onTrack?: (formData: FormData) => void,
) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const honey = (formData.get("website_alt") as string) ?? "";
    if (honey.trim().length > 0) {
      setStatus("success");
      form.reset();
      return;
    }
    formData.delete("website_alt");

    const payload = new URLSearchParams();
    formData.forEach((value, key) => payload.append(key, String(value)));

    try {
      setStatus("submitting");
      setErrorMsg("");
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload.toString(),
      });

      const responseText = await response.text();
      let parsed: ParsedResponse | null = null;
      try {
        parsed = JSON.parse(responseText) as ParsedResponse;
      } catch {
        parsed = null;
      }

      const serverMsg =
        parsed?.meta?.message || parsed?.meta?.detail || responseText || "";

      if (response.ok && parsed?.code === "OK") {
        setStatus("success");
        if (onTrack) {
          try {
            onTrack(new FormData(form));
          } catch {
            /* tracking is fire-and-forget */
          }
        }
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg(
          serverMsg ||
            "Something went wrong. Please try again or call us directly.",
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network issue. Please try again or call us directly.");
    }
  };

  return { status, errorMsg, submit };
}
