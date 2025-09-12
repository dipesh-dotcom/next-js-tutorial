"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./styles.css";

const navLinks = [
  { name: "Register", href: "/register" },
  { name: "Login", href: "/login" },
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathName = usePathname();
  const [input, setInput] = useState("");
  return (
    <div>
      <div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </div>
      {navLinks.map(({ name, href }) => {
        const isActive =
          pathName === href || (pathName.startsWith(href) && href !== "/");
        return (
          <Link
            className={isActive ? "font-bold mr-4" : "text-blue-600 mr-4"}
            href={href}
            key={name}
          >
            {name}{" "}
          </Link>
        );
      })}
      {children}
    </div>
  );
}
