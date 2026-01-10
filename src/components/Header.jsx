import { NavLink } from "react-router";
import { useAuthStore } from "../store/authStore";
import { useFavoritesStore } from "../store/favoritesStore";

const HeaderUserButton = () => {
  const { isLoggedIn, login, logout } = useAuthStore();
  const { countFavorites, clearFavorites } = useFavoritesStore();
  const numberFavorites = countFavorites();

  const handleLogout = () => {
    logout();
    clearFavorites();
  };

  return (
    <>
      {isLoggedIn && (
        <NavLink
          className={({ isActive }) => {
            return isActive ? "nav-link-active" : "";
          }}
          to="/profile"
        >
          Perfil (❤️{numberFavorites})
        </NavLink>
      )}
      {isLoggedIn && <button onClick={handleLogout}>Cerrar sesión</button>}
      {!isLoggedIn && <button onClick={login}>Iniciar sesión</button>}
    </>
  );
};

export function Header() {
  return (
    <header>
      <NavLink to="/" style={{ textDecoration: "none" }}>
        <h1 style={{ color: "white" }}>
          <svg
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polyline points="16 18 22 12 16 6"></polyline>
            <polyline points="8 6 2 12 8 18"></polyline>
          </svg>
          DevJobs
        </h1>
      </NavLink>

      <nav>
        <NavLink
          className={({ isActive }) => {
            return isActive ? "nav-link-active" : "";
          }}
          to="/search"
        >
          Empleos
        </NavLink>
        <HeaderUserButton />
      </nav>
    </header>
  );
}
