import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navigation() {
    const { user, loading, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/", { replace: true });
    }

    return (
        <nav>
            <ul>
                <li>
                    <NavLink to="/" end>
                        Ana Sayfa
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/events">
                        Etkinlikler
                    </NavLink>
                </li>

                {!loading && (
                    user ? (
                        <>
                            <li>
                                <span>{user.name}</span>
                            </li>

                            <li>
                                <NavLink to="/admin">
                                    Yönetim
                                </NavLink>
                            </li>

                            <li>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                >
                                    Çıkış Yap
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li>
                                <NavLink to="/login">
                                    Giriş
                                </NavLink>
                            </li>

                            <li>
                                <NavLink to="/register">
                                    Kayıt Ol
                                </NavLink>
                            </li>
                        </>
                    )
                )}
            </ul>
        </nav>
    );
}
