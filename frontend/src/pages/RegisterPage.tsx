import axios from "axios";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { register } from "../api/auth-service";
import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";

interface RegisterErrors {
    name?: string;
    email?: string;
    password?: string;
    password2?: string;
}

export default function RegisterPage() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [password2, setPassword2] = useState("");
    const [errors, setErrors] = useState<RegisterErrors>({});
    const [serverError, setServerError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const found: RegisterErrors = {};

        if (name.trim().length < 3) {
            found.name = "Ad Soyad en az 3 karakter olmalı.";
        }

        if (!email.includes("@")) {
            found.email = "Geçerli bir e-posta girin.";
        }

        if (password.length < 6) {
            found.password = "Şifre en az 6 karakter olmalı.";
        }

        if (password2 !== password) {
            found.password2 = "Şifreler aynı değil.";
        }

        setErrors(found);

        if (Object.keys(found).length > 0) {
            return;
        }

        setServerError("");
        setIsSubmitting(true);

        try {
            await register({
                name: name.trim(),
                email: email.trim(),
                password
            });

            await login(email.trim(), password);
            navigate("/admin");
        } catch (error) {
            if (axios.isAxiosError(error) && error.response?.status === 409) {
                setServerError("Bu e-posta zaten kayıtlı.");
            } else {
                setServerError(getErrorMessage(error));
            }
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="auth-sayfa">
            <h2>Kayıt Ol</h2>

            {serverError && (
                <p className="hata-metni" role="alert">
                    {serverError}
                </p>
            )}

            <form onSubmit={handleSubmit} noValidate>
                <div className="form-grup">
                    <label htmlFor="name">Ad Soyad</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                            setServerError("");
                        }}
                        aria-invalid={errors.name ? true : undefined}
                    />
                    {errors.name && (
                        <span className="hata-metni">{errors.name}</span>
                    )}
                </div>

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

                <div className="form-grup">
                    <label htmlFor="password2">Şifre (tekrar)</label>
                    <input
                        type="password"
                        id="password2"
                        value={password2}
                        onChange={(e) => {
                            setPassword2(e.target.value);
                            setServerError("");
                        }}
                        aria-invalid={errors.password2 ? true : undefined}
                    />
                    {errors.password2 && (
                        <span className="hata-metni">{errors.password2}</span>
                    )}
                </div>

                <button
                    type="submit"
                    className="buton"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Kayıt yapılıyor..." : "Kayıt ol"}
                </button>
            </form>

            <div style={{ marginTop: "15px" }}>
                <Link to="/login">Zaten hesabın var mı? Giriş yap</Link>
            </div>
        </div>
    );
}
