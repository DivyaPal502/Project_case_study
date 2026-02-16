import axios from 'axios';
import { ML_API_URL } from './config';

export const PredictionService = {
    predict: async (address) => {
        const response = await axios.post(`${ML_API_URL}/predict`, { address });
        return response.data;
    },
    compare: async (address1, address2) => {
        const response = await axios.post(`${ML_API_URL}/compare`, {
            address_1: address1,
            address_2: address2
        });
        return response.data;
    }
};
