import React, { useState } from 'react'
import { mockGifs, type Gif } from './mock-data/gifs.mock';
import { CustomHeader } from './shared/components/CustomHeader'
import { CustomSearch } from './shared/components/CustomSearch'
import { PreviousSearches } from './gifs/components/PreviousSearches';
import { GifList } from './gifs/components/GifList';
import { getGifsByQueryActions } from './gifs/actions/get-gifs-by-query-actions';

export const GifsApp = () => {
    const [previousSearches, setPreviousSearches] = useState<string[]>([]);
    const [gifs, setGifs] = useState<Gif[]>([]);

    const handleClick = (term:string) => {
        console.log(term);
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
        setGifs(newGifs)
    }   
  return (
    <>
        {/* Header */}
        <CustomHeader 
        title='Buscador de gifs' 
        description='Descubre y comparte el gif perfecto' />

        {/* Search */}
        <CustomSearch 
        placeHolder='Buscar gifs'
        handleSearch={handleSearch}
        />

        {/* Busquedas previas */}
        <PreviousSearches 
        title='Busquedas previas' 
        listGif={previousSearches} 
        onLabelClick={handleClick}
        />

        {/* Gifs */}
        <GifList gifs={gifs}/>
    </>
  )
}
