import { safeUrl } from "@/lib/cms";

export default function Ext({ href, children }) {
  const u = safeUrl(href);
  if (!u) return null;
  return <a href={u} target="_blank" rel="noopener noreferrer" className="pill" style={{ padding: "2px 12px", fontSize: 13 }}>{children}</a>;
}
