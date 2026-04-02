import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Navbar = () => {
  const { store, dispatch } = useGlobalReducer();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const allItems = [
    ...store.people.map(p => ({ ...p, type: "people" })),
    ...store.planets.map(p => ({ ...p, type: "planets" })),
    ...store.vehicles.map(v => ({ ...v, type: "vehicles" })),
  ];

  const suggestions = query.length >= 2
    ? allItems.filter(item => item.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  const handleSelect = (item) => {
    navigate(`/${item.type}/${item.uid}`);
    setQuery("");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3 d-flex justify-content-between align-items-center">
      <Link to="/">
        <span className="navbar-brand mb-0 h1">⭐ Star Wars Blog</span>
      </Link>

      {/* Search Bar */}
      <div className="position-relative mx-3" style={{ flex: 1, maxWidth: "400px" }}>
        <input
          type="text"
          className="form-control bg-secondary text-white border-0"
          placeholder="Search characters, planets, vehicles..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {suggestions.length > 0 && (
          <ul
            className="position-absolute w-100 bg-dark border border-secondary rounded mt-1 p-0"
            style={{ zIndex: 1000, listStyle: "none", maxHeight: "250px", overflowY: "auto" }}
          >
            {suggestions.map((item) => (
              <li
                key={`${item.type}-${item.uid}`}
                className="px-3 py-2 text-white d-flex justify-content-between align-items-center"
                style={{ cursor: "pointer", borderBottom: "1px solid #444" }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = "#2a2a4a"}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
                onClick={() => handleSelect(item)}
              >
                <span>{item.name}</span>
                <span
                  className="badge ms-2"
                  style={{ backgroundColor: item.type === "people" ? "#e44d26" : item.type === "planets" ? "#1a73e8" : "#2e7d32" }}
                >
                  {item.type}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Favorites Dropdown */}
      <div className="position-relative">
        <button className="btn btn-warning" onClick={() => setOpen(!open)}>
          Favorites ({store.favorites.length})
        </button>
        {open && (
          <ul
            className="position-absolute end-0 mt-1 bg-dark border border-secondary rounded p-2"
            style={{ minWidth: "220px", zIndex: 1000 }}
          >
            {store.favorites.length === 0 ? (
              <li><span className="text-muted px-2">No favorites yet</span></li>
            ) : (
              store.favorites.map((fav) => (
                <li key={fav.uid} className="d-flex justify-content-between align-items-center text-white px-2 py-1">
                  <span>{fav.name}</span>
                  <button
                    className="btn btn-sm btn-danger ms-2"
                    onClick={() => dispatch({ type: "REMOVE_FAVORITE", payload: fav.uid })}
                  >
                    🗑
                  </button>
                </li>
              ))
            )}
          </ul>
        )}
      </div>
    </nav>
  );
};