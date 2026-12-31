import { useId } from "react";

export default function Field({ label, error, hint, as: Tag = "input", ...props }) {
  const id = useId();
  const note = error?.message || hint;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">{label}</label>
      <Tag id={id} className="field" aria-invalid={Boolean(error)} aria-describedby={note ? `${id}-note` : undefined} {...props} />
      {note && <p id={`${id}-note`} className={`mt-1.5 text-sm ${error ? "text-brand" : "text-muted"}`}>{note}</p>}
    </div>
  );
}
