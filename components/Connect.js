"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ShareIcon, GithubIcon, LinkedinIcon, InstagramIcon } from "./Icons";

const links = [
  { name: "Instagram", href: "https://www.instagram.com/shamiraryal?utm_source=qr&jplx=dG54bzc4a3NjbnV1", Icon: InstagramIcon, color: "#e1306c" },
  { name: "GitHub", href: "https://github.com/Shamir-dev", Icon: GithubIcon, color: "#6e7681" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/shamir-aryal-06754b352", Icon: LinkedinIcon, color: "#0a66c2" },
];

export default function Connect() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const away = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("keydown", esc); };
  }, []);
  if (pathname !== "/") return null; // shown on the home page only
  return (
    <div ref={ref} className="connect">
      <button className="pill" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen(!open)}>
        <ShareIcon /><span>Connect</span>
      </button>
      <div className="connect-pop" hidden={!open}>
        <div className="muted text-xs">Connect with the creator</div>
        <div className="mt-3 flex gap-3">
          {links.map(({ name, href, Icon, color }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="soc" style={{ "--c": color }} aria-label={name} title={name}>
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
