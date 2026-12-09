import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import EventForm from "../components/forms/EventForm";
import NotFoundPage from "./NotFoundPage";

import { useEvents, type EventFormData } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";

import { findEventById } from "../utils/filter-events";
import { apiDateToInputDate } from "../utils/formatDate";
import { getErrorMessage } from "../api/client";

export default function EditEventPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { events, loading, updateEvent } = useEvents();
    const { user } = useAuth();

    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const event = findEventById(events, id ?? "");

    if (loading) return <p>Etkinlik yükleniyor...</p>;

    if (!event) return <NotFoundPage />;

    if (!user || event.owner !== user._id) {
        return <p role="alert">Bu etkinliği düzenleme yetkiniz yok.</p>;
    }

    const initialData: EventFormData = {
        title: event.title,
        category: event.category,
        capacity: String(event.capacity),
        date: apiDateToInputDate(event.date),
        time: event.time,
        location: event.location,
        description: event.description,
        image: event.image,
    };

    async function handleSubmit(data: EventFormData) {
        if (!id) return;

        setError("");
        setIsSubmitting(true);

        try {
            await updateEvent(id, data);
            navigate(`/events/${id}`);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <>
            <h2>Etkinliği Güncelle</h2>

            {error && (
                <p className="hata-metni" role="alert">
                    {error}
                </p>
            )}

            <EventForm
                initialData={initialData}
                submitText="Güncelle"
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
            />
        </>
    );
}