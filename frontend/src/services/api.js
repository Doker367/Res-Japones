import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const chatbotService = {
    sendMessage: async (message) => {
        try {
            const response = await axios.post(`${API_URL}/chatbot`, { message });
            return response.data;
        } catch (error) {
            console.error('Chatbot service error:', error);
            throw error;
        }
    }
};

export const contactService = {
    submitContact: async (formData) => {
        try {
            const response = await axios.post(`${API_URL}/contact`, formData);
            return response.data;
        } catch (error) {
            console.error('Contact service error:', error);
            throw error;
        }
    }
};

export const reviewsService = {
    getReviews: async () => {
        try {
            const response = await axios.get(`${API_URL}/reviews`);
            return response.data;
        } catch (error) {
            console.error('Reviews service error:', error);
            throw error;
        }
    }
};

export const menuService = {
    getMenu: async (params = {}) => {
        try {
            const response = await axios.get(`${API_URL}/menu`, { params });
            return response.data;
        } catch (error) {
            console.error('Menu service error:', error);
            throw error;
        }
    }
};
