import { useState, type ChangeEvent, type FormEvent } from "react";
import type { EventFormData } from "../../context/EventsContext";
import { validateEvent, type EventFormErrors } from "../../utils/validate-event";

interface EventFormProps {
    initialData: EventFormData;
    submitText: string;
    onSubmit: (data: EventFormData) => void | Promise<void>;
    isSubmitting?: boolean;
}

export default function EventForm({
    initialData,
    submitText,
    onSubmit,
    isSubmitting = false,
}: EventFormProps) {
    const [data, setData] = useState<EventFormData>(initialData);
    const [errors, setErrors] = useState<EventFormErrors>({});

    function handleChange(
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const found = validateEvent(data);
        setErrors(found);

        if (Object.keys(found).length === 0) {
            await onSubmit(data);
        }
    }

    return (
        <div className="form-icerik">
            <form onSubmit={handleSubmit} noValidate>
                <div className="form-grup">
                    <label htmlFor="title">Etkinlik Adı *</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        maxLength={80}
                        placeholder="Örn. Kariyer Günleri 2026"
                        value={data.title}
                        onChange={handleChange}
                        aria-invalid={errors.title ? true : undefined}
                    />
                    {errors.title && <span className="hata-metni">{errors.title}</span>}
                </div>

                <div className="form-grup">
                    <label htmlFor="category">Kategori *</label>
                    <select
                        id="category"
                        name="category"
                        value={data.category}
                        onChange={handleChange}
                        aria-invalid={errors.category ? true : undefined}
                    >
                        <option value="" disabled>
                            Seçiniz
                        </option>
                        <option value="Seminer">Seminer</option>
                        <option value="Atölye">Atölye</option>
                        <option value="Söyleşi">Söyleşi</option>
                        <option value="Yarışma">Yarışma</option>
                    </select>
                    {errors.category && <span className="hata-metni">{errors.category}</span>}
                </div>

                <div className="form-grup">
                    <label htmlFor="date">Tarih *</label>
                    <input
                        type="date"
                        id="date"
                        name="date"
                        value={data.date}
                        onChange={handleChange}
                        aria-invalid={errors.date ? true : undefined}
                    />
                    {errors.date && <span className="hata-metni">{errors.date}</span>}
                </div>

                <div className="form-grup">
                    <label htmlFor="time">Saat *</label>
                    <input
                        type="time"
                        id="time"
                        name="time"
                        value={data.time}
                        onChange={handleChange}
                        aria-invalid={errors.time ? true : undefined}
                    />
                    {errors.time && <span className="hata-metni">{errors.time}</span>}
                </div>

                <div className="form-grup">
                    <label htmlFor="location">Yer *</label>
                    <input
                        type="text"
                        id="location"
                        name="location"
                        placeholder="Örn. A Blok Konferans Salonu"
                        value={data.location}
                        onChange={handleChange}
                        aria-invalid={errors.location ? true : undefined}
                    />
                    {errors.location && <span className="hata-metni">{errors.location}</span>}
                </div>

                <div className="form-grup">
                    <label htmlFor="capacity">Kontenjan *</label>
                    <input
                        type="number"
                        id="capacity"
                        name="capacity"
                        min={1}
                        max={1000}
                        step={1}
                        placeholder="1 - 1000 arası"
                        value={data.capacity}
                        onChange={handleChange}
                        aria-invalid={errors.capacity ? true : undefined}
                    />
                    {errors.capacity && <span className="hata-metni">{errors.capacity}</span>}
                </div>

                <div className="form-grup">
                    <label htmlFor="description">Açıklama *</label>
                    <textarea
                        id="description"
                        name="description"
                        rows={5}
                        value={data.description}
                        onChange={handleChange}
                        aria-invalid={errors.description ? true : undefined}
                    ></textarea>
                    {errors.description && <span className="hata-metni">{errors.description}</span>}
                </div>

                <button
                    type="submit"
                    className="kaydet-btn"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Kaydediliyor..." : submitText}
                </button>
            </form>
        </div>
    );
}