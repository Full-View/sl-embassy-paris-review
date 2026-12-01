"use client";

import { useEffect, useState } from "react";

/** Current year, updated in the browser so the static export never shows a stale year. */
export function Year() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span>{year}</span>;
}
