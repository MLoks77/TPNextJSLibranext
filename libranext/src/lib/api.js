const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

// Renvoie le tableau de tous les livres
export async function getLivres() {
    const reponse = await fetch(`${BASE_URL}/api/livres`, { cache: "no-store" }); 
    if (!reponse.ok) { 
        throw new Error(`Erreur lors du chargement des livres (statut ${reponse.status})`); 
    } return reponse.json(); 
}

// Renvoie les livres par l'id
export async function getLivre(id) {
    const reponse = await fetch(`${BASE_URL}/api/livres/${id}`, { cache: "no-store" }); // Appelle l'API pour un seul livre
    if (reponse.status === 404) { // Si le livre n'existe pas
        return null; 
    }
    if (!reponse.ok) { // Pour toute autre erreur
        throw new Error(`Erreur lors du chargement des livres ${id} (statut ${reponse.status})`); 
    } return reponse.json(); 
}
