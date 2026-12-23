"use client";
import { useEffect, useState } from "react";
import { Sun, Moon } from "./Icons";

export default function ThemeToggle() {
  const [theme, setTheme] = useState("dark");
  useEffect(() => setTheme(document.documentElement.dataset.theme || "dark"), []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    setTheme(next);
  };
  return (
    <button onClick={toggle} className="pill" aria-label="Toggle theme">
      {theme === "dark" ? <Sun /> : <Moon />}
      <span>{theme === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
}
