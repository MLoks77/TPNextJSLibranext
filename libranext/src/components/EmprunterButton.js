"use client";
import { useState } from "react";

export default function EmprunterButton({ id }) {
    const [alerte, setAlerte] = useState(null); // Message et couleur de l'alerte (null = pas d'alerte)

    async function emprunter() {
        const reponse = await fetch(`/api/livres/${id}/emprunter`, { method: "POST" }); // Appelle la route POST
        const data = await reponse.json(); // Lit le message renvoyé
        setAlerte({ // Vert si l'emprunt a réussi (201), orange sinon (404 ou 409)
            message: data.message,
            type: reponse.status === 201 ? "success" : "warning",
        });
    }

    return (
        <div className="mt-3">
            <button className="btn btn-primary" onClick={emprunter}>
                Emprunter
            </button>
            {alerte && (
                <div className={`alert alert-${alerte.type} mt-3 mb-0`} role="alert">
                    {alerte.message}
                </div>
            )}
        </div>
    );
}
