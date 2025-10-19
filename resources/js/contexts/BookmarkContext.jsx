import React, { createContext, useContext, useState, useEffect } from 'react';
// import { v4 as uuidv4 } from 'uuid';
import apiService from '../services/apiService';

const BookmarkContext = createContext();

export const BookmarkProvider = ({ children }) => {
    const [bookmarks, setBookmarks] = useState([]);
    const [searchTeam, setSearchTeam] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [sortBy, setSortBy] = useState('title');
    const [categories, setCategories] = useState([]);
    // pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    // Search, filter, and sort bookmarks
    // useEffect(() => {
    //     const filteredBookmarks = bookmarks.filter(
    //         (bookmark) =>
    //             bookmark.title.toLowerCase().includes(searchTeam.toLowerCase()) &&
    //             (selectedCategory === 'All' || bookmark.category === selectedCategory)
    //     );

    //     const sortedBookmarks = filteredBookmarks.sort((a, b) => {
    //         if (sortBy === 'title') {
    //             return a.title.localeCompare(b.title);
    //         } else if (sortBy === 'date') {
    //             return new Date(b.updated_at) - new Date(a.updated_at);
    //         } else if (sortBy === 'rating') {
    //             return b.rating - a.rating;
    //         }
    //     });

    //     setBookmarks(sortedBookmarks);
    // }, [searchTeam, selectedCategory, sortBy, bookmarks]);

    // delete bookmark
    const deleteBookmark = async (id) => {
        if (!window.confirm('Are you sure you want to delete this bookmark?')) {
            return;
        }
        try {
            const response = await apiService.delete(`/bookmarks/${id}`);
            console.log('Delete response status:', response);
            if (response.status === 204) {
                setBookmarks(bookmarks.filter((bookmark) => bookmark.id!== id));
            } else {
                console.error('Failed to delete bookmark, status:', response.status);
                alert('Failed to delete bookmark');
            }
        } catch (error) {
            console.error('Failed to delete bookmark', error);
        }
    };

    // update bookmark
    const updateBookmark = async (id, updatedData) => {
        try {
            const response = await apiService.put(`/bookmarks/${id}`, updatedData);
            if (response.status === 200) {
                setBookmarks(bookmarks.map((bookmark) => (bookmark.id === id ? response.data.data : bookmark)));
            } else {
                console.error('Failed to update bookmark, status:', response.status);
                alert('Failed to update bookmark');
            }
        } catch (error) {
            console.error('Failed to update bookmark', error);
        }
    };

    // create bookmark
    const createBookmark = async (newData) => {
        try {
            const response = await apiService.post('/bookmarks', newData);
            if (response.status === 200) {
                setBookmarks([response.data.data, ...bookmarks]);
            } else {
                console.error('Failed to create bookmark, status:', response.status);
                alert('Failed to create bookmark');
            }
        } catch (error) {
            console.error('Failed to create bookmark', error);
        }
    };

    const fetchBookmarks = async () => {
        // pagination
        const url = currentPage > 1 ? `/bookmarks?page=${currentPage}` : '/bookmarks';
        try {
            const response = await apiService.get(url);
            if (response.status === 200) {
                setBookmarks(response.data.data);
                setTotalPages(response.data.pagination.last_page);
            } else {
                console.error('Failed to fetch bookmarks, status:', response.status);
                alert('Failed to fetch bookmarks');
            }
        } catch (error) {
            console.error('Failed to fetch bookmarks', error);
        }
    };
    useEffect(() => {
        fetchBookmarks();
    }, [currentPage]);
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await apiService.get('/categories');
                if (response.status === 200) {
                    setCategories(response.data.data);
                } else {
                    console.error('Failed to fetch categories, status:', response.status);
                    alert('Failed to fetch categories');
                }
            } catch (error) {
                console.error('Failed to fetch categories', error);
            }
        };
        fetchBookmarks();
        fetchCategories();
    }, []);
    const value = {
        bookmarks,
        searchTeam,
        setSearchTeam,
        selectedCategory,
        setSelectedCategory,
        sortBy,
        setSortBy,
        categories,
        currentPage,
        setCurrentPage,
        totalPages,
        deleteBookmark,
        updateBookmark,
        createBookmark,
    }

    return (
        <BookmarkContext.Provider value={value}>
            {children}
        </BookmarkContext.Provider>
    )
}

export const useBookmarks = () => useContext(BookmarkContext)