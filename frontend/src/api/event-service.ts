import { api } from "./client";
import type { CampusEvent, Category } from "../types/campus-event";

export type EventPayload = Pick<
    CampusEvent,
    "title" | "category" | "capacity" | "date" |
    "time" | "location" | "description"
>;

export interface EventFilters {
    search?: string;
    category?: Category;
}

export async function getEvents(
    params?: EventFilters
): Promise<CampusEvent[]> {
    const response = await api.get<CampusEvent[]>("/events", { params });
    return response.data;
}

export async function getUpcomingEvents(): Promise<CampusEvent[]> {
    const response = await api.get<CampusEvent[]>("/events/upcoming");
    return response.data;
}

export async function getEventById(id: string): Promise<CampusEvent> {
    const response = await api.get<CampusEvent>(`/events/${id}`);
    return response.data;
}

export async function createEvent(
    data: EventPayload
): Promise<CampusEvent> {
    const response = await api.post<CampusEvent>("/events", data);
    return response.data;
}

export async function updateEvent(
    id: string,
    data: Partial<EventPayload>
): Promise<CampusEvent> {
    const response = await api.patch<CampusEvent>(
        `/events/${id}`,
        data
    );
    return response.data;
}

export async function deleteEvent(id: string): Promise<void> {
    await api.delete(`/events/${id}`);
}