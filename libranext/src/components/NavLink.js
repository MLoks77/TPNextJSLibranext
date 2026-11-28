"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, children }) {
    const pathname = usePathname(); // Adresse de la page courante (ex : "/livres/3")
    const actif = pathname === href || pathname.startsWith(`${href}/`); // Actif sur la page elle-même et ses sous-pages

    return (
        <Link
            href={href}
            className={actif ? "nav-link active" : "nav-link"}
            aria-current={actif ? "page" : undefined}
        >
            {children}
        </Link>
    );
}
