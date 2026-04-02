import { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Home = () => {
  const { store, dispatch } = useGlobalReducer();

  useEffect(() => {
    fetch("https://www.swapi.tech/api/people?page=1&limit=10")
      .then(res => res.json())
      .then(data => dispatch({ type: "SET_PEOPLE", payload: data.results }));

    fetch("https://www.swapi.tech/api/planets?page=1&limit=10")
      .then(res => res.json())
      .then(data => dispatch({ type: "SET_PLANETS", payload: data.results }));

    fetch("https://www.swapi.tech/api/vehicles?page=1&limit=10")
      .then(res => res.json())
      .then(data => dispatch({ type: "SET_VEHICLES", payload: data.results }));
  }, []);

  const isFavorite = (uid) => store.favorites.some(fav => fav.uid === uid);

  const renderCards = (items, type) =>
    items.map((item) => (
      <div key={item.uid} className="card m-2" style={{ width: "16rem", backgroundColor: "#1a1a2e" }}>
        <img
          src={`https://github.com/breatheco-de/swapi-images/blob/master/public/images/${type}/${item.uid}.jpg?raw=true`}
          className="card-img-top"
          style={{ height: "200px", objectFit: "cover" }}
        />
        <div className="card-body text-white">
          <h5 className="card-title">{item.name}</h5>
          <div className="d-flex justify-content-between mt-3">
            <a href={`/${type}/${item.uid}`} className="btn btn-outline-light btn-sm">Learn more!</a>
            <button
              className={`btn btn-sm ${isFavorite(item.uid) ? "btn-warning" : "btn-outline-warning"}`}
              onClick={() =>
                dispatch({
                  type: isFavorite(item.uid) ? "REMOVE_FAVORITE" : "ADD_FAVORITE",
                  payload: isFavorite(item.uid) ? item.uid : { uid: item.uid, name: item.name, type }
                })
              }
            >
              ⭐
            </button>
          </div>
        </div>
      </div>
    ));

  return (
    <div className="container-fluid px-4 py-5" style={{ backgroundColor: "#0d0d1a", minHeight: "100vh", color: "white" }}>
      <h2 className="mb-3">People</h2>
      <div className="d-flex flex-wrap mb-5">{renderCards(store.people, "people")}</div>

      <h2 className="mb-3">Planets</h2>
      <div className="d-flex flex-wrap mb-5">{renderCards(store.planets, "planets")}</div>

      <h2 className="mb-3">Vehicles</h2>
      <div className="d-flex flex-wrap mb-5">{renderCards(store.vehicles, "vehicles")}</div>
    </div>
  );
};