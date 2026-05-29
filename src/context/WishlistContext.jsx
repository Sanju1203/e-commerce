import { createContext, useContext, useReducer, useEffect } from 'react';

const WishlistContext = createContext();

function wishlistReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE': {
      const exists = state.items.find(i => i.id === action.product.id);
      if (exists) return { ...state, items: state.items.filter(i => i.id !== action.product.id) };
      return { ...state, items: [...state.items, action.product] };
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => i.id !== action.id) };
    default:
      return state;
  }
}

const saved = JSON.parse(localStorage.getItem('shopzen_wishlist') || '{"items":[]}');

export function WishlistProvider({ children }) {
  const [state, dispatch] = useReducer(wishlistReducer, saved);

  useEffect(() => {
    localStorage.setItem('shopzen_wishlist', JSON.stringify(state));
  }, [state]);

  const isWishlisted = (id) => state.items.some(i => i.id === id);

  return (
    <WishlistContext.Provider value={{ items: state.items, isWishlisted, dispatch }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
