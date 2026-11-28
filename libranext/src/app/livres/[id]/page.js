import Link from "next/link";
import { notFound } from "next/navigation";
import { getLivre } from "@/lib/api";
import EmprunterButton from "@/components/EmprunterButton";

// pour régler un problème dans la console sur la page des livres
export const instant = false;

// Titre de l'onglet : « Titre du livre – LibraNext »
export async function generateMetadata({ params }) {
    const { id } = await params;
    const livre = await getLivre(id);
    return { title: livre ? `${livre.titre} / LibraNext` : "Livre introuvable / LibraNext" };
}

export default async function LivrePage({ params }) {
    const { id } = await params;
    const livre = await getLivre(id); 

    if (!livre) { // Si le livre n'existe pas
        notFound(); // Affiche la page not-found.js
    }

    return (
        <main className="container py-4">
            {/* Fil d'Ariane : Accueil > Catalogue > titre du livre */}
            <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item text-secondary-emphasis"><Link href="/" className="text-decoration-underline">Accueil</Link></li>
                    <li className="breadcrumb-item text-secondary-emphasis"><Link href="/livres" className="text-decoration-underline">Catalogue</Link></li>
                    <li className="breadcrumb-item active text-black font-weight-bold" aria-current="page">{livre.titre}</li>
                </ol>
            </nav>

            <div className="card shadow-sm">
                <div className="card-body">
                    {/* Titre, auteur et résumé */}
                    <h1 className="card-title">{livre.titre}</h1>
                    <h2 className="h5 text-body-secondary mb-3">{livre.auteur}</h2>
                    <p>{livre.resume}</p>

                    {/* Liste des informations du livre */}
                    <ul className="list-group list-group-flush">
                        <li className="list-group-item">Année : {livre.annee}</li>
                        <li className="list-group-item">Catégorie : {livre.categorie}</li>
                        <li className="list-group-item">Note : {livre.note} / 5</li>
                        <li className="list-group-item">
                            Statut :{" "}
                            {livre.disponible ? (
                                <span className="badge text-bg-success">Disponible</span>
                            ) : (
                                <span className="badge text-bg-danger">Emprunté</span>
                            )}
                        </li>
                    </ul>

                    {/* Bouton d'emprunt (composant client) */}
                    <EmprunterButton id={livre.id} />
                </div>
            </div>
        </main>
    );
}
