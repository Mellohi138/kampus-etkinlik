import {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    type ReactNode
} from "react";

import type {
    CampusEvent,
    Category
} from "../types/campus-event";

import {
    createEvent,
    getEvents,
    type EventFilters,
    type EventPayload
} from "../api/event-service";

import { getErrorMessage } from "../api/client";
import { inputDateToApiDate } from "../utils/formatDate";

export interface EventFormData {
    title: string;
    category: Category | "";
    capacity: string;
    date: string;
    time: string;
    location: string;
    description: string;
    image?: string;
}

interface EventsContextValue {
    events: CampusEvent[];
    loading: boolean;
    error: string;
    loadEvents: (params?: EventFilters) => Promise<void>;
    addEvent: (data: EventFormData) => Promise<CampusEvent>;
    updateEvent: (id: string, data: EventFormData) => void;
    deleteEvent: (id: string) => void;
}

const EventsContext = createContext<EventsContextValue | null>(null);

function toEvent(id: string, data: EventFormData): CampusEvent {
    return {
        _id: id,
        owner: "",
        title: data.title.trim(),
        category: data.category as Category,
        capacity: Number(data.capacity),
        date: inputDateToApiDate(data.date),
        time: data.time,
        location: data.location,
        description: data.description,
        image: data.image || "/afis.svg",
    };
}

export function EventsProvider({
    children
}: {
    children: ReactNode
}) {
    const [events, setEvents] = useState<CampusEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadEvents = useCallback(async (params?: EventFilters) => {
        setLoading(true);
        setError("");

        try {
            const data = await getEvents(params);
            setEvents(data);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadEvents();
    }, [loadEvents]);

    async function addEvent(data: EventFormData): Promise<CampusEvent> {
        const payload: EventPayload = {
            title: data.title.trim(),
            category: data.category as Category,
            capacity: Number(data.capacity),
            date: inputDateToApiDate(data.date),
            time: data.time,
            location: data.location.trim(),
            description: data.description.trim()
        };

        const createdEvent = await createEvent(payload);

        setEvents(current => [
            createdEvent,
            ...current
        ]);

        return createdEvent;
    }

    function updateEvent(id: string, data: EventFormData) {
        setEvents(current =>
            current.map(e =>
                e._id === id ? toEvent(id, data) : e
            )
        );
    }

    function deleteEvent(id: string) {
        setEvents(current =>
            current.filter(e => e._id !== id)
        );
    }

    return (
        <EventsContext.Provider
            value={{
                events,
                loading,
                error,
                loadEvents,
                addEvent,
                updateEvent,
                deleteEvent
            }}
        >
            {children}
        </EventsContext.Provider>
    );
}

export function useEvents() {
    const value = useContext(EventsContext);

    if (value === null) {
        throw new Error("EventsProvider bulunamadı!");
    }

    return value;
}