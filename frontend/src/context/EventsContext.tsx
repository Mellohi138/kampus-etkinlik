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
    updateEvent as updateEventRequest,
    deleteEvent as deleteEventRequest,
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
    updateEvent: (id: string, data: EventFormData) => Promise<CampusEvent>;
    deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

function toEventPayload(data: EventFormData): EventPayload {
    return {
        title: data.title.trim(),
        category: data.category as Category,
        capacity: Number(data.capacity),
        date: inputDateToApiDate(data.date),
        time: data.time,
        location: data.location.trim(),
        description: data.description.trim()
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

    async function updateEvent(
        id: string,
        data: EventFormData
    ): Promise<CampusEvent> {
        const updatedEvent = await updateEventRequest(
            id,
            toEventPayload(data)
        );

        setEvents(current =>
            current.map(event =>
                event._id === id ? updatedEvent : event
            )
        );

        return updatedEvent;
    }

    async function deleteEvent(id: string): Promise<void> {
        await deleteEventRequest(id);

        setEvents(current =>
            current.filter(event => event._id !== id)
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