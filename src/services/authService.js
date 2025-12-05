// Real API service for authentication

const API_BASE_URL = 'https://perpetuable-yousef-unimprisonable.ngrok-free.dev/api';
const SALON_ID = '123e4567-e89b-12d3-a456-426614174000';

export const authService = {
    login: async (email, password) => {
        try {
            const response = await fetch(`${API_BASE_URL}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'salon-id': SALON_ID,
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Login failed');
            }

            return {
                success: true,
                user: data // Assuming the API returns user data directly or in a 'user' field
            };
        } catch (error) {
            console.error('Login API Error:', error);
            throw error;
        }
    },

    register: async (userData) => {
        try {
            const response = await fetch(`${API_BASE_URL}/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'salon-id': SALON_ID,
                },
                body: JSON.stringify({
                    name: userData.name,
                    kana_name: userData.kana_name,
                    email: userData.email,
                    password: userData.password
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed');
            }

            return {
                success: true,
                user: data
            };
        } catch (error) {
            console.error('Register API Error:', error);
            throw error;
        }
    }
};
