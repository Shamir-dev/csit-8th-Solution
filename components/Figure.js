"use client";
import { useState } from "react";

export default function Figure({ src, alt, credit, link }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <figure className="my-4 text-center">
      <img src={src} alt={alt} loading="lazy" onError={() => setOk(false)}
        className="mx-auto max-h-96 max-w-full rounded-lg border" style={{ borderColor: "var(--line)" }} />
      <figcaption className="muted mt-1 text-xs">
        {alt}{credit ? " · " : ""}{credit ? (link && /^https:\/\//.test(link) ? <a href={link} target="_blank" rel="noreferrer">{credit}</a> : credit) : null}
      </figcaption>
    </figure>
  );
}
