import apiService  from './apiService';

export const bookmarkService = {
    getAll(filters = {}) {
        return apiService.get('/bookmarks');
    },

    get(id) {
        return apiService.get(`/bookmarks/${id}`);
    },

    create(bookmark) {
        return apiService.post('/bookmarks', bookmark);
    },

    update(id, bookmark) {
        return apiService.put(`/bookmarks/${id}`, bookmark);
    },

    delete(id) {
        return apiService.delete(`/bookmarks/${id}`);
    },

    toggleFavorite(id) {
        return apiService.patch(`/bookmarks/${id}/toggle-favorite`);
    },
};