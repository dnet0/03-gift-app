import React, { type FC } from 'react'

interface Props {
    title: string;
    listGif: string[];
    onLabelClick: (term: string) => void;
}

export const PreviousSearches: FC<Props> = ({title, listGif, onLabelClick}) => {
  return (
    <div className='previous-searches'>
        <h2>{title}</h2>
        <ul className='previous-searches-list'>
            {listGif.map(gif => (
                <li key={gif}
                onClick={() => onLabelClick(gif)}>{gif}</li>
            ))}
        </ul>
    </div>
  )
}
