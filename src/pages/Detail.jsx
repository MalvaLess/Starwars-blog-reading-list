import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

const resolveUrl = async (url) => {
  try {
    const res = await fetch(url);
    const data = await res.json();
    return data.result?.properties?.name || data.name || url;
  } catch {
    return url;
  }
};

const resolveField = async (value) => {
  if (Array.isArray(value)) {
    return Promise.all(value.map(resolveUrl));
  }
  if (typeof value === "string" && value.startsWith("https://")) {
    return [await resolveUrl(value)];
  }
  return null;
};

export const Detail = ({ type }) => {
  const { uid } = useParams();
  const navigate = useNavigate();
  const { store, dispatch } = useGlobalReducer();
  const [item, setItem] = useState(null);
  const [resolved, setResolved] = useState({});

  const SKIP_FIELDS = ["created", "edited", "url", "name"];
  const RESOLVE_FIELDS = ["homeworld", "films", "vehicles", "starships", "residents", "pilots", "characters", "species", "planets"];

  useEffect(() => {
    fetch(`https://www.swapi.tech/api/${type}/${uid}`)
      .then(res => res.json())
      .then(async (data) => {
        const props = data.result.properties;
        setItem(data.result);

        const resolvedEntries = await Promise.all(
          RESOLVE_FIELDS
            .filter(field => props[field])
            .map(async (field) => {
              const names = await resolveField(props[field]);
              return [field, names];
            })
        );
        setResolved(Object.fromEntries(resolvedEntries));
      });
  }, [uid, type]);

  const isFavorite = store.favorites.some(fav => fav.uid === uid);

  if (!item) return (
    <div className="text-white text-center mt-5" style={{ backgroundColor: "#0d0d1a", minHeight: "100vh" }}>
      <h3>Loading...</h3>
    </div>
  );

  const props = item.properties;
  const name = props.name;

  const renderValue = (key, value) => {
    if (resolved[key]) {
      return resolved[key].join(", ");
    }
    if (Array.isArray(value)) return value.join(", ");
    return value || "n/a";
  };

  return (
    <div style={{ backgroundColor: "#0d0d1a", minHeight: "100vh", color: "white" }}>
      <div className="container py-5">
        <button className="btn btn-outline-light mb-4" onClick={() => navigate(-1)}>← Back</button>
        <div className="row">
          <div className="col-md-5">
            <img
              src={`https://github.com/breatheco-de/swapi-images/blob/master/public/images/${type}/${uid}.jpg?raw=true`}
              className="img-fluid rounded"
              style={{ maxHeight: "450px", width: "100%", objectFit: "cover" }}
            />
          </div>
          <div className="col-md-7">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h1>{name}</h1>
              <button
                className={`btn ${isFavorite ? "btn-warning" : "btn-outline-warning"}`}
                onClick={() =>
                  dispatch({
                    type: isFavorite ? "REMOVE_FAVORITE" : "ADD_FAVORITE",
                    payload: isFavorite ? uid : { uid, name, type }
                  })
                }
              >
                ⭐ {isFavorite ? "Saved" : "Add to Favorites"}
              </button>
            </div>
            <hr style={{ borderColor: "#444" }} />
            <div className="row">
              {Object.entries(props)
                .filter(([key]) => !SKIP_FIELDS.includes(key))
                .map(([key, value]) => (
                  <div key={key} className="col-6 mb-3">
                    <p className="text-uppercase text-secondary mb-0" style={{ fontSize: "0.75rem" }}>{key.replace(/_/g, " ")}</p>
                    <p className="mb-0">{renderValue(key, value)}</p>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};