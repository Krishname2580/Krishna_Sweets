
import axios from 'axios';

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    timeout: 10000
});

export const IMAGE_BASE_URL =
    import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000';

export const getImageUrl = (image) => {
    if (!image) return '';

    if (image.startsWith('http')) {
        return image;
    }

    return `${IMAGE_BASE_URL}${image}`;
};


export default API;
