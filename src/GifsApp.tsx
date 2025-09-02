import { CustomHeader } from './shared/components/CustomHeader'
import { CustomSearch } from './shared/components/CustomSearch'
import { PreviousSearches } from './gifs/components/PreviousSearches';
import { GifList } from './gifs/components/GifList';
import { useGif } from './gifs/hooks/useGif';

export const GifsApp = () => {
    const {
        gifs,
        previousSearches,
        handleSearch,
        handleClick} = useGif();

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
