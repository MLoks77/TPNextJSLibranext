import { NextResponse } from "next/server";
import livres from "@/data/livres.json";
export async function POST(_request, { params }) {
    const { id } = await params; // Récupère l'id depuis l'URL
    const livre = livres.find((paramLivre) => paramLivre.id === Number(id)); // Cherche le livre
    if (!livre) { // Le livre n'existe pas
        return NextResponse.json({ message: "Livre introuvable" }, { status: 404 });
    }
    if (!livre.disponible) { // Le livre est déjà emprunté
        return NextResponse.json({ message: "Ce livre est déjà emprunté" }, { status: 409 });
    }
    livre.disponible = false; // Marque le livre comme emprunté
    return NextResponse.json({ message: `Vous avez emprunté « ${livre.titre} »` }, { status: 201 });
}
