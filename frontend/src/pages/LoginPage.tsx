import axios from "axios";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";

interface LoginErrors {
    email?: string;
    password?: string;
}

export default function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState<LoginErrors>({});
    const [serverError, setServerError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const found: LoginErrors = {};

        if (!email.includes("@")) {
            found.email = "Geçerli bir e-posta girin.";
        }

        if (password.length < 6) {
            found.password = "Şifre en az 6 karakter olmalı.";
        }

        setErrors(found);

        if (Object.keys(found).length > 0) {
            return;
        }

        setServerError("");
        setIsSubmitting(true);

        try {
            await login(email.trim(), password);
            navigate("/admin");
        } catch (error) {
            if (axios.isAxiosError(error) && error.response?.status === 401) {
                setServerError("E-posta ya da şifre hatalı.");
            } else {
                setServerError(getErrorMessage(error));
            }
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="auth-sayfa">
            <h2>Oturum Aç</h2>

            {serverError && (
                <p className="hata-metni" role="alert">
                    {serverError}
                </p>
            )}

            <form onSubmit={handleSubmit} noValidate>
                <div className="form-grup">
                    <label htmlFor="email">E-posta</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            setServerError("");
                        }}
                        aria-invalid={errors.email ? true : undefined}
                    />
                    {errors.email && (
                        <span className="hata-metni">{errors.email}</span>
                    )}
                </div>

                <div className="form-grup">
                    <label htmlFor="password">Şifre</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                            setServerError("");
                        }}
                        aria-invalid={errors.password ? true : undefined}
                    />
                    {errors.password && (
                        <span className="hata-metni">{errors.password}</span>
                    )}
                </div>

                <button
                    type="submit"
                    className="buton"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Giriş yapılıyor..." : "Giriş yap"}
                </button>
            </form>

            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "flex-start",
                    gap: "20px",
                    marginTop: "15px"
                }}
            >
                <Link to="/forgot-password">Şifremi unuttum</Link>
                <Link to="/register">Hesabın yok mu? Kayıt ol</Link>
            </div>
        </div>
    );
}