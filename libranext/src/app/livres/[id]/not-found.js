import Link from "next/link";

export default function NotFound() {
    return (
        <main className="container py-5 text-center">
            <h1 className="mb-3 text-body-secondary">Livre introuvable</h1>
            <p className="text-body-secondary mb-4">
                Le livre que vous cherchez n’est plus disponible.
            </p>
            {/* Bouton qui ramène au catalogue */}
            <Link href="/livres" className="btn btn-primary">
                Retour au catalogue
            </Link>
        </main>
    );
}
