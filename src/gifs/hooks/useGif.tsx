import { useRef, useState } from 'react'
import type { Gif } from '../interfaces/gif.interface';
import { getGifsByQueryActions } from '../actions/get-gifs-by-query-actions';

export const useGif = () => {
        const [previousSearches, setPreviousSearches] = useState<string[]>([]);
        const [gifs, setGifs] = useState<Gif[]>([]);
        const gifsCache = useRef<Record<string, Gif[]>>({});
        console.log(gifsCache);
        const handleClick = async (term:string) => {
            // Realizar la búsqueda de gifs utilizando el término proporcionado
            if(gifsCache.current[term]){
                setGifs(gifsCache.current[term]);
                return;
            }
            const newGifs = await getGifsByQueryActions(term);
            setGifs(newGifs);
        }   
    
        const handleSearch = async (term:string = '') => {
            // Convertir el query a minúsculas y eliminar espacios en blanco
            term = term.toLowerCase().trim();
            // Validar que el query no esté vacío
            if(term.length === 0) return;
            // Evitar búsquedas duplicadas verificando si el término 
            // ya existe en previousTerms ( si existe, no hacer nada )
            if(previousSearches.includes(term)) return;
            // Actualizar previousTerms agregando el nuevo término 
            // al inicio y limitando a 8 elementos máximo, es decir no puede 
            // ser un arreglo de más de 8.
            setPreviousSearches( [term,...previousSearches].splice(0,8));
            // Realizar la búsqueda de gifs utilizando el término proporcionado
            const newGifs = await getGifsByQueryActions(term);
            gifsCache.current[term] = newGifs;
            setGifs(newGifs);
        }   
  return ({
      // Property
      gifs,
      previousSearches,
      // Methods
      handleClick,
      handleSearch,

  }
)
}
