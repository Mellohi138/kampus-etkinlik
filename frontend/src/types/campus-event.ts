export type Category = "Seminer" | "Atölye" | "Söyleşi" | "Yarışma";

export interface CampusEvent {
    _id: string;
    owner: string;
    title: string;
    category: Category;
    capacity: number;
    date: string;
    time: string;
    location: string;
    description: string;
    image?: string;
}

export interface User {
    _id: string;
    name: string;
    email: string;
}