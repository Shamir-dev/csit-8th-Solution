import Link from "next/link";
import "./globals.css";
import ThemeToggle from "@/components/ThemeToggle";
import Connect from "@/components/Connect";
import { CapIcon } from "@/components/Icons";

export const metadata = { title: "CSIT 8th Sem Exam Assistant", description: "Free notes and solved papers" };

const initTheme = `try{var t=localStorage.getItem("theme")||"dark";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: initTheme }} /></head>
      <body>
        <div className="wrap py-6">
          <header className="flex items-center justify-between pb-6">
            <Link href="/" className="flex items-center gap-3 text-lg font-semibold"><CapIcon />CSIT 8th Sem Exam Assistant</Link>
            <div className="flex items-center gap-3"><ThemeToggle /><Connect /></div>
          </header>
          <main className="pb-16">{children}</main>
        </div>
      </body>
    </html>
  );
}
