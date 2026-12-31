"use client";

import { useState } from "react";
import Field from "./Field";

export default function PasswordField(props) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Field label="Password" type={show ? "text" : "password"} {...props} />
      <button type="button" onClick={() => setShow(!show)} aria-pressed={show} className="absolute -top-2.5 right-0 min-h-9 px-1 text-sm font-semibold text-muted hover:text-ink">
        {show ? "Hide" : "Show"}<span className="sr-only"> password</span>
      </button>
    </div>
  );
}
