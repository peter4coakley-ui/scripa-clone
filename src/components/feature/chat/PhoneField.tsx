import { useEffect, useMemo, useRef, useState } from "react";
import {
  parsePhoneNumberFromString,
  getCountries,
  getCountryCallingCode,
  type CountryCode,
} from "libphonenumber-js";

export interface ContactField {
  label: string;
  placeholder?: string;
  required?: boolean;
  dataType?: string;
  value: string;
  fieldKey?: string;
}

export interface PhoneFieldState {
  detectedCountry?: string | null;
}

export function PhoneField({
  field,
  state,
  onChange,
}: {
  field: ContactField;
  state: PhoneFieldState;
  onChange: (key: string, value: string) => void;
}) {
  const [raw, setRaw] = useState("");
  const [country, setCountry] = useState<CountryCode>(
    (state.detectedCountry as CountryCode) ?? "US",
  );
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!raw && state.detectedCountry)
      setCountry(state.detectedCountry as CountryCode);
  }, [state.detectedCountry, raw]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (listRef.current && !listRef.current.contains(e.target as Node))
        setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  const countries = useMemo(
    () =>
      getCountries()
        .map((c) => ({
          c,
          name: new Intl.DisplayNames(["en"], { type: "region" }).of(c) ?? c,
          dial: `+${getCountryCallingCode(c)}`,
        }))
        .sort((a, b) => a.name.localeCompare(b.name)),
    [],
  );

  const update = (text: string, c: CountryCode = country) => {
    setRaw(text);
    const p = parsePhoneNumberFromString(text, c);
    onChange(field.value, p?.isValid() ? p.number : "");
  };

  const dial = `+${getCountryCallingCode(country)}`;
  const filtered = countries.filter((x) =>
    x.name.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div className="relative flex gap-2">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="shrink-0 rounded-lg border border-foreground-900/15 bg-background-50 px-2.5 py-2.5 text-sm font-medium text-foreground-900 hover:bg-background-100"
      >
        {dial}
      </button>
      {open && (
        <div
          ref={listRef}
          role="listbox"
          className="absolute z-30 mt-10 w-64 max-h-56 overflow-y-auto rounded-lg border border-foreground-900/15 bg-background-50 shadow-xl"
        >
          <input
            autoFocus
            placeholder="Search countries"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full border-b border-foreground-900/10 px-3 py-2 text-sm outline-none"
          />
          {filtered.map((x) => (
            <div
              key={x.c}
              role="option"
              aria-selected={x.c === country}
              onClick={() => {
                setCountry(x.c);
                setOpen(false);
                update(raw, x.c);
              }}
              className="flex cursor-pointer items-center justify-between px-3 py-2 text-sm hover:bg-background-100"
            >
              <span>{x.name}</span>
              <span className="text-foreground-500">{x.dial}</span>
            </div>
          ))}
        </div>
      )}
      <input
        type="tel"
        name={field.value}
        required={field.required}
        placeholder={field.placeholder}
        value={raw}
        onChange={(e) => update(e.target.value)}
        className="flex-1 rounded-lg border border-foreground-900/15 bg-background-50 px-3 py-2.5 text-sm outline-none focus:border-primary-500"
      />
    </div>
  );
}
