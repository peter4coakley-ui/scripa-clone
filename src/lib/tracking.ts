// CRM form-tracking integration helper.
// Wires form submissions into the connected tracking pipeline.

// trackingPayload.formData/formLabels are only for standard CRM field keys.
// Non-standard/custom fields must go through customFields/fileFields/imageDataFields
// using the id returned by register_custom_field. Labels stay human-readable.
type StandardTrackingFieldKey = string;
type RegisteredCustomFieldId = string;
type TrackingCustomField = { value?: unknown; label: string };
type TrackingFileField = { file?: File; label: string };
type TrackingImageDataField = { dataUrl?: string; label: string };

const TRACKING_ID = "tk_f6d9009d055344ffbea228118a5e5329";
const LOCATION_ID = "5DLmqLerc80g3FsUQySy";
const PROJECT_ID = "1796099721975765423";

const postTrackingEvent = (
  trackingPayload: Record<string, unknown> & {
    formData: Record<StandardTrackingFieldKey, unknown>;
    formLabels: Record<StandardTrackingFieldKey, string>;
  },
  options: {
    customFields?: Record<RegisteredCustomFieldId, TrackingCustomField>;
    fileFields?: Record<RegisteredCustomFieldId, TrackingFileField>;
    imageDataFields?: Record<RegisteredCustomFieldId, TrackingImageDataField>;
  } = {},
) => {
  const { customFields = {}, fileFields = {}, imageDataFields = {} } = options;
  const eventPayload = {
    ...trackingPayload,
    formData: { ...trackingPayload.formData },
    formLabels: { ...trackingPayload.formLabels },
  };
  const body = new FormData();

  for (const [key, field] of Object.entries(customFields)) {
    if (field.value === undefined) continue;
    eventPayload.formData[key] = field.value;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(imageDataFields)) {
    const dataUrl = field.dataUrl;
    if (!dataUrl) continue;
    if (!dataUrl.startsWith("data:image/")) {
      throw new Error("Image data field must be a data:image/* base64 string");
    }
    eventPayload.formData[key] = dataUrl;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(fileFields)) {
    const file = field.file;
    if (!file) continue;
    if (file.size > 50 * 1024 * 1024) {
      throw new Error("File must be 50 MB or smaller");
    }
    eventPayload.formData[key] = {
      filename: file.name,
      size: file.size,
      type: file.type || "application/octet-stream",
    };
    eventPayload.formLabels[key] = field.label;
    body.append(key, file, file.name);
  }

  for (const key of Object.keys(eventPayload.formData)) {
    eventPayload.formLabels[key] ||= key;
  }

  body.append("event", JSON.stringify(eventPayload));

  fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
    method: "POST",
    headers: {
      version: "2021-07-28",
    },
    body,
  }).catch(() => {}); // Fire-and-forget — don't block form UX
};

// Reuse the published site's analytics session (set by /__vibe/analytics.js) so the
// submission joins the visit's page views; fall back to a fresh id when it is absent
// or unreadable (document.cookie throws in a sandboxed iframe).
const getTrackingSessionId = () => {
  try {
    const sid = document.cookie.match(
      /(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/,
    )?.[1];
    if (sid) return sid;
  } catch {}
  return crypto.randomUUID();
};

// Custom field IDs registered through the form-tracking integration.
export const CUSTOM_FIELDS = {
  preferredAgent: "vJVZMbw6DkQTaUQJThkQ",
  interestedIn: "7nmBxucguEIRGAlPE9CL",
  additionalInfo: "1EY3lSdb1gktYn6cJMJY",
  consentTimestamp: "c6MJNs5lqr7MbyI3oDtc",
  consentStatement: "QprjICyA425GCFGr5NhY",
  marketingConsent: "uZ6AnNjdUjVRtYFbua7M",
  property: "yA5KzBtMoZDzTnpVqmSQ",
  interest: "jL4AxUdo8MLXroDHzumj",
} as const;

interface TrackFormOptions {
  formId: string;
  formName: string;
  // Standard CRM fields mapped to standard keys.
  standard?: {
    first_name?: string;
    last_name?: string;
    email?: string;
    phone?: string;
    calendar_notes?: string;
  };
  // Custom fields keyed by their registered id.
  custom?: Record<RegisteredCustomFieldId, TrackingCustomField>;
}

export function trackFormSubmission({
  formId,
  formName,
  standard = {},
  custom = {},
}: TrackFormOptions) {
  const trackingPayload = {
    type: "external_form_submission",
    timestamp: Date.now(),
    formId,
    formData: { ...standard } as Record<string, unknown>,
    formLabels: {
      first_name: "First Name",
      last_name: "Last Name",
      email: "Email",
      phone: "Phone",
      calendar_notes: "Message",
    } as Record<string, string>,
    url: window.location.href,
    title: document.title,
    path: window.location.pathname,
    userAgent: navigator.userAgent,
    trackingId: TRACKING_ID,
    locationId: LOCATION_ID,
    projectId: PROJECT_ID,
    sessionId: getTrackingSessionId(),
    properties: {
      deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent)
        ? "mobile"
        : "desktop",
      source: "ai_studio",
      projectId: PROJECT_ID,
      formName,
    },
  };

  postTrackingEvent(trackingPayload, { customFields: custom });
}
