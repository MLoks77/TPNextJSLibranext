import { NextResponse } from "next/server";
import livres from "@/data/livres.json";
export async function GET(_request, { params }) {

    const { id } = await params; // Récupère l'id 

    const livre = livres.find((paramLivre) => paramLivre.id === Number(id));
    if (!livre) { // Si aucun livre n'a cet id
        return NextResponse.json({ message: "Livre introuvable" }, { status: 404 }); 
    }

    return NextResponse.json(livre); 
    // Renvoie le livre trouvé au format JSON
} 
