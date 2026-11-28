"use client";
import { useState } from "react";
import LivreCard from "@/components/LivreCard";
// Props : livres (tableau de livres)
export default function LivreList({ livres }) {
    const [recherche, setRecherche] = useState("");
    const [categorie, setCategorie] = useState("Toutes");
    const [dispoSeulement, setDispoSeulement] = useState(false);
    const [tri, setTri] = useState("titre");

    const categories = ["Toutes", ...new Set(livres.map((livre) => livre.categorie))]; // "Toutes" + les catégories sans doublons

    const texte = recherche.toLowerCase(); // Recherche en minuscules 
    const livresAffiches = livres.filter((livre) => { // Garde les livres qui respectent les filtres
        const okRecherche = livre.titre.toLowerCase().includes(texte) || livre.auteur.toLowerCase().includes(texte); // Titre OU auteur
        const okCategorie = categorie === "Toutes" || livre.categorie === categorie; // Bonne catégorie
        const okDispo = !dispoSeulement || livre.disponible; // Disponibles
        return okRecherche && okCategorie && okDispo; // Les trois critères se combinent
    }).sort((a, b) => { // Trie la liste filtrée
        if (tri === "annee") return a.annee - b.annee; // Du plus ancien au plus récent
        if (tri === "note") return b.note - a.note; // De la meilleure note à la moins bonne
        return a.titre.localeCompare(b.titre); // Par titre, ordre alphabétique
    });

    return (
        <>
            <div className="row g-3 mb-4">

                <div className="col-md-4">
                    <input
                        type="search"
                        className="form-control"
                        placeholder="Rechercher un titre ou un auteur"
                        value={recherche}
                        onChange={(e) => setRecherche(e.target.value)}
                    />
                </div>

                <div className="col-md-3">
                    <select
                        className="form-select"
                        value={categorie}
                        onChange={(e) => setCategorie(e.target.value)}
                    >
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                <div className="col-md-3">
                    <select
                        className="form-select"
                        value={tri}
                        onChange={(e) => setTri(e.target.value)}
                    >
                        <option value="titre">Trier par titre</option>
                        <option value="annee">Trier par année</option>
                        <option value="note">Trier par note</option>
                    </select>
                </div>

                <div className="col-md-2 d-flex align-items-center">
                    <div className="form-check">
                        <input
                            type="checkbox"
                            className="form-check-input"
                            id="dispo"
                            checked={dispoSeulement}
                            onChange={(e) => setDispoSeulement(e.target.checked)}
                        />
                        <label className="form-check-label text-black" htmlFor="dispo">Disponibles</label>
                    </div>
                </div>

            </div>

            {/* Nombre de résultats */}
            <p className="text-body-secondary">{livresAffiches.length} livre(s)</p>

            {/* Message si aucun résultat, sinon la grille de cartes */}
            {livresAffiches.length === 0 ? (
                <div className="alert alert-info">Aucun livre ne correspond à votre recherche.</div>
            ) : (
                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
                    {livresAffiches.map((livre) => (
                        <LivreCard key={livre.id} livre={livre} />
                    ))}
                </div>
            )}
        </>
    );
}
