import LivreList from "@/components/LivreList";
import { getLivres } from "@/lib/api";
export default async function LivresPage() {
    const listelivre = await getLivres();

    return (
        <main className="container py-4">
            <h1 className="mb-4 text-dark">Catalogue</h1>
            <LivreList livres={listelivre} />
        </main>
    );
}
