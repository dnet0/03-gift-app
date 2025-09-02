import axios from "axios"
import type { GiphyGif, GiphyResponse } from "../interfaces/giphy.response";
import type { Gif,  } from "../interfaces/gif.interface";
import { giphyApi } from "../api/giphy.api";

export const getGifsByQueryActions = async (query: string):Promise<Gif[]> => {
    const response = await giphyApi<GiphyResponse>('/search',{
        params: {
            q:query,
            limit:10,
        },});

    return response.data.data.map(newGifs => gifResponseToGiphyGif(newGifs));
}

const gifResponseToGiphyGif = (gifResponse:GiphyGif):Gif => {
    return {
        id: gifResponse.id,
        title: gifResponse.title,
        url: gifResponse.images.original.url,
        width: Number(gifResponse.images.original.width),
        height: Number(gifResponse.images.original.height)
    }
}