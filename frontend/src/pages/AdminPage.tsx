import { useState } from "react";
import { Link } from "react-router-dom";

import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/client";

export default function AdminPage() {
    const { events, loading, error, deleteEvent } = useEvents();
    const { user } = useAuth();

    const [actionError, setActionError] = useState("");

    async function handleDelete(id: string, title: string) {
        if (!window.confirm(`"${title}" silinsin mi?`)) {
            return;
        }

        setActionError("");

        try {
            await deleteEvent(id);
        } catch (err) {
            setActionError(getErrorMessage(err));
        }
    }

    return (
        <>
            {actionError && (
                <p className="hata-metni" role="alert">
                    {actionError}
                </p>
            )}

            {error && (
                <p className="hata-metni" role="alert">
                    {error}
                </p>
            )}

            {loading && <p>Etkinlikler yükleniyor...</p>}

            <h2>
                <div style={{ marginBottom: "20px" }}>
                    <Link className="buton" to="/admin/new">
                        + Yeni etkinlik
                    </Link>
                </div>
            </h2>

            {events.length === 0 ? (
                <p>Henüz hiç etkinlik bulunmuyor.</p>
            ) : (
                <table className="tablo">
                    <thead>
                        <tr>
                            <th>Etkinlik</th>
                            <th>Tarih</th>
                            <th>Kategori</th>
                            <th>İşlemler</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map((event) => (
                            <tr key={event._id}>
                                <td data-baslik="Etkinlik">{event.title}</td>
                                <td data-baslik="Tarih">{event.date}</td>
                                <td data-baslik="Kategori">{event.category}</td>
                                <td data-baslik="İşlemler" className="islemler">
                                    {user && event.owner === user._id && (
                                        <>
                                            <Link to={`/admin/${event._id}/edit`}>
                                                Düzenle
                                            </Link>

                                            <button
                                                className="buton buton-sil"
                                                onClick={() => {
                                                    void handleDelete(event._id, event.title);
                                                }}
                                            >
                                                Sil
                                            </button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </>
    );
}