import axios from "axios";

export const giphyApi = axios.create({
    baseURL:'https://api.giphy.com/v1/gifs',
    params: {
        lenguaje: 'es',
        api_key: import.meta.env.VITE_GIF_KEY,
    }
});
