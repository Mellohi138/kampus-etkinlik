export function apiDateToInputDate(date: string): string {
    const [day, month, year] = date.split("-");
    return `${year}-${month}-${day}`;
}

export function inputDateToApiDate(date: string): string {
    const [year, month, day] = date.split("-");
    return `${day}-${month}-${year}`;
}

export function formatDate(dateStr: string): string {
    const [day, month, year] = dateStr.split("-");

    const months = [
        "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
        "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
    ];

    return `${Number(day)} ${months[Number(month) - 1]} ${year}`;
}