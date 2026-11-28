import { Suspense } from "react";
import Link from "next/link";
import NavLink from "@/components/NavLink";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container">
        <Link href="/" className="navbar-brand">
          📚 LibraNext
        </Link>
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <Suspense fallback={<Link href="/livres" className="nav-link">Catalogue des livres</Link>}>
              <NavLink href="/livres">Catalogue des livres</NavLink>
            </Suspense>
          </li>
        </ul>
      </div>
    </nav>
  );
}
