import React, { useEffect, type KeyboardEvent } from 'react'

interface Props {
    placeHolder?: string;
    handleSearch: (term: string) => void;
}

export const CustomSearch = ({placeHolder = 'Buscar', handleSearch}: Props) => {
    const [ inputValue, setInputValue ] = React.useState('');
    useEffect(() => {
         const timeId = setTimeout(() => {
            handleSearch(inputValue);
        }, 700);

        return () => {
            clearTimeout(timeId);
        }

    }, [ inputValue, handleSearch ]);
    const handleKeyDown = (event:KeyboardEvent<HTMLInputElement>) =>{
        if(event.key === 'Enter'){
            handleSearch(inputValue);
        }
    }
  return (
        <div className="search-container">
            <input 
            type="text" 
            placeholder={placeHolder}
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            onKeyDown={handleKeyDown}/>
            <button onClick={() => handleSearch(inputValue)}>Buscar</button>
        </div>  )
}
