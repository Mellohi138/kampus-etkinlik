import axios from "axios";

interface ApiErrorResponse {
    error?: {
        message?: string;
    };
}

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.set("Authorization", `Bearer ${token}`);
    }

    return config;
});

export function getErrorMessage(error: unknown): string {
    if (!axios.isAxiosError<ApiErrorResponse>(error)) {
        return "Beklenmeyen bir hata oluştu.";
    }

    if (!error.response) {
        return "Sunucuya ulaşılamadı.";
    }

    switch (error.response.status) {
        case 401:
            return "Giriş yapmalısınız.";

        case 403:
            return "Bu etkinlik size ait değil.";

        case 404:
            return "Kayıt bulunamadı.";

        default:
            return error.response.data?.error?.message
                ?? "Bir hata oluştu.";
    }
}