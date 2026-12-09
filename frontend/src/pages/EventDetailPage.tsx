import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import EventDetail from "../components/events/EventDetail";
import type { CampusEvent } from "../types/campus-event";

import { getEventById } from "../api/event-service";
import { getErrorMessage } from "../api/client";

export default function EventDetailPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [event, setEvent] = useState<CampusEvent | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function loadEvent() {
            setLoading(true);
            setError("");
            setEvent(null);

            try {
                if (!id) {
                    throw new Error("Etkinlik ID bulunamadı.");
                }

                const data = await getEventById(id);

                if (!cancelled) {
                    setEvent(data);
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

        void loadEvent();

        return () => {
            cancelled = true;
        };
    }, [id]);

    if (loading) {
        return <p>Yükleniyor...</p>;
    }

    if (error) {
        return <p role="alert">{error}</p>;
    }

    if (!event) {
        return <p>Etkinlik bulunamadı.</p>;
    }

    return (
        <>
            <h2>Etkinlik Detayları</h2>

            <EventDetail
                event={event}
                onBack={() => navigate("/events")}
            />
        </>
    );
}