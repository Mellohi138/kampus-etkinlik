import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import EventList from "../components/events/EventList";
import type { CampusEvent } from "../types/campus-event";

import { getUpcomingEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";

export default function HomePage() {
    const [upcoming, setUpcoming] = useState<CampusEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        let cancelled = false;

        async function loadUpcoming() {
            try {
                const data = await getUpcomingEvents();

                if (!cancelled) {
                    setUpcoming(data);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(getErrorMessage(err));
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void loadUpcoming();

        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <>
            {loading ? (
                <p>Yükleniyor...</p>
            ) : error ? (
                <p role="alert">{error}</p>
            ) : (
                <EventList
                    events={upcoming}
                    emptyText="Henüz etkinlik yok."
                    onShowDetail={(id) =>
                        navigate(`/events/${id}`)
                    }
                />
            )}

            <Link className="buton" to="/events">
                Tüm Etkinlikleri Gör
            </Link>
        </>
    );
}