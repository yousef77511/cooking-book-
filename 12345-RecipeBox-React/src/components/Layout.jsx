import { NavLink, Outlet } from "react-router-dom";
import "./Layout.css";

function Layout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <NavLink to="/" className="logo">
            🍳 Recipe Box
          </NavLink>
          <nav className="main-nav">
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              My Recipes
            </NavLink>
            <NavLink
              to="/recipe/new"
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              Add Recipe
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <p>Recipe Box — React Edition · Data stored locally on your device</p>
      </footer>
    </div>
  );
}

export default Layout;
