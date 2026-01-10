import { NavLink } from "react-router";
import { useAuth } from "../hooks/useAuth";

export function Header() {
  const { isLoggedIn, login, logout } = useAuth();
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
        <NavLink
          className={({ isActive }) => {
            return isActive ? "nav-link-active" : "";
          }}
          to="/profile"
        >
          Perfil
        </NavLink>
        {isLoggedIn ? (
          <button onClick={logout}>Cerrar sesión</button>
        ) : (
          <button onClick={login}>Iniciar sesión</button>
        )}
      </nav>
    </header>
  );
}
