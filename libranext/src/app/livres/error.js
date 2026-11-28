"use client";

export default function Error({ error, reset }) {
    return (
        <main className="container py-4">
            <div className="alert alert-danger" role="alert">
                <p className="mb-3">{error.message}</p>
                <button className="btn btn-danger" onClick={() => reset()}>
                    Réessayer
                </button>
            </div>
        </main>
    );
}
