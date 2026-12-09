import { useState } from "react";
import { useEvents } from "../context/EventsContext";
import EventList from "../components/events/EventList";
import EventFilter from "../components/events/EventFilter";

import type { Category } from "../types/campus-event";
import type { EventFilters } from "../api/event-service";

const categories: Category[] = [
    "Seminer",
    "Atölye",
    "Söyleşi",
    "Yarışma"
];

export default function EventsPage() {
    const {
        events,
        loading,
        error,
        loadEvents
    } = useEvents();

    const [searchText, setSearchText] = useState("");
    const [category, setCategory] = useState<Category | "">("");

    function requestEvents(
        search: string,
        selectedCategory: Category | ""
    ) {
        const params: EventFilters = {};

        if (search.trim()) {
            params.search = search.trim();
        }

        if (selectedCategory) {
            params.category = selectedCategory;
        }

        void loadEvents(params);
    }

    function handleSearchChange(value: string) {
        setSearchText(value);
        requestEvents(value, category);
    }

    function handleCategoryChange(value: Category | "") {
        setCategory(value);
        requestEvents(searchText, value);
    }

    return (
        <>
            <h2>Etkinlikler</h2>

            <EventFilter
                searchText={searchText}
                onSearchChange={handleSearchChange}
                category={category}
                onCategoryChange={handleCategoryChange}
                categories={categories}
            />

            {loading ? (
                <p>Yükleniyor...</p>
            ) : error ? (
                <p role="alert">{error}</p>
            ) : (
                <EventList
                    events={events}
                    emptyText="Henüz etkinlik yok."
                />
            )}
        </>
    );
}