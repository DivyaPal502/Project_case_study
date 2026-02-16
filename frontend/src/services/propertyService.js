import axios from 'axios';
import { CORE_API_URL } from './config';

export const PropertyService = {
    getAll: async (params) => {
        const response = await axios.get(`${CORE_API_URL}/properties`, { params });
        return response.data;
    },
    getById: async (id) => {
        const response = await axios.get(`${CORE_API_URL}/properties/${id}`);
        return response.data;
    }
};
