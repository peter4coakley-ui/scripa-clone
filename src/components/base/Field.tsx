import {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

const fieldBase =
  "mt-2 w-full rounded-2xl bg-background-50 border border-background-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none px-4 py-3.5 text-sm text-foreground-950 placeholder:text-foreground-400 transition-all";

export function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="text-[11px] uppercase tracking-[0.25em] text-foreground-500 font-label"
    >
      {children}
    </label>
  );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={fieldBase} />;
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${fieldBase} resize-none`} />;
}

export function SelectInput(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`${fieldBase} cursor-pointer`} />;
}

export function Honeypot({ fieldId = "website_alt" }: { fieldId?: string }) {
  return (
    <div className="sg-form-aux" aria-hidden="true">
      <label htmlFor={fieldId}>Website</label>
      <input
        id={fieldId}
        type="text"
        name="website_alt"
        tabIndex={-1}
        autoComplete="off"
        readOnly
        aria-hidden="true"
      />
    </div>
  );
}
