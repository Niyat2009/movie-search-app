import  { useState } from 'react'
// import  { json } from 'stream/consumers';
import type { Movie } from '../Type';

function useFavorites()  {
    const[favourites,setFavourites] = useState<Movie[]>(() => {
        try {
           const saved = localStorage.getItem("favourites") || "[]";
           return JSON.parse(saved) as Movie[];
        } catch {
            return [];
        }
    });

    function addFavourite(movie:Movie) {
        const updated = [...favourites,movie];
        setFavourites(updated);
        localStorage.setItem("favourites",JSON.stringify(updated));
    }

    function removeFavourite(id:string) {
      const updated = favourites.filter((m) => m.imdbID !== id);
      setFavourites(updated);
      localStorage.setItem("favourites",JSON.stringify(updated));
    }

    function isFavourite(id:string) {
        return favourites.some((m) => m.imdbID === id);
    }
  return {
    favourites,addFavourite,removeFavourite,isFavourite
  };
}

export default useFavorites
