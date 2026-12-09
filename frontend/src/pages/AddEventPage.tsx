import { useState } from "react";
import { useNavigate } from "react-router-dom";

import EventForm from "../components/forms/EventForm";
import { useEvents, type EventFormData } from "../context/EventsContext";
import { getErrorMessage } from "../api/client";

export default function AddEventPage() {
    const navigate = useNavigate();
    const { addEvent } = useEvents();

    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const initialData: EventFormData = {
        title: "",
        category: "",
        capacity: "",
        date: "",
        time: "",
        location: "",
        description: "",
    };

    async function handleSubmit(data: EventFormData) {
        setError("");
        setIsSubmitting(true);

        try {
            const createdEvent = await addEvent(data);

            navigate(`/events/${createdEvent._id}`);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <>
            <h2>Yeni Etkinlik Ekle</h2>

            {error && (
                <p className="hata-metni" role="alert">
                    {error}
                </p>
            )}

            <EventForm
                initialData={initialData}
                submitText="Kaydet"
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
            />
        </>
    );
}
