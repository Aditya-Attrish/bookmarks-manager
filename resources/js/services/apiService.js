import axios from "axios";

const base_url = 'http://127.0.0.1:8000/api';

class ApiService {
    async request(url, method = 'GET', data = {}) {
        const config = {
            url: `${base_url}${url}`,
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            data: data
        };
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
            config['credentials'] = 'include';
        }
        try {
            const response = await axios(config);
            return response
        } catch (error) {
            throw error;
        }
    }

    async post(url, data) {
        return await this.request(url, 'POST', data);
    }

    async get(url) {
        return await this.request(url);
    }

    async put(url, data) {
        return await this.request(url, 'PUT', data);
    }

    async delete(url) {
        return await this.request(url, 'DELETE');
    }
}


export default new ApiService();