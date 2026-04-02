const loadFavorites = () => {
  try {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveFavorites = (favorites) => {
  localStorage.setItem("favorites", JSON.stringify(favorites));
};

export const initialStore = () => {
  return {
    people: [],
    planets: [],
    vehicles: [],
    favorites: loadFavorites()
  };
};

export default function storeReducer(state, action) {
  switch (action.type) {
    case 'SET_PEOPLE':
      return { ...state, people: action.payload };
    case 'SET_PLANETS':
      return { ...state, planets: action.payload };
    case 'SET_VEHICLES':
      return { ...state, vehicles: action.payload };
    case 'ADD_FAVORITE': {
      if (state.favorites.find(fav => fav.uid === action.payload.uid)) return state;
      const newFavorites = [...state.favorites, action.payload];
      saveFavorites(newFavorites);
      return { ...state, favorites: newFavorites };
    }
    case 'REMOVE_FAVORITE': {
      const newFavorites = state.favorites.filter(fav => fav.uid !== action.payload);
      saveFavorites(newFavorites);
      return { ...state, favorites: newFavorites };
    }
    default:
      return state;
  }
}