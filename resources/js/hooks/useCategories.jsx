import { useState, useEffect } from 'react';
import apiService from '../services/apiService';

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({
    show: false,
    mode: 'create', // 'create' | 'edit'
    category: null
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await apiService.get('/categories');
      setCategories(response.data.data);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const openCreateModal = () => {
    setModal({
      show: true,
      mode: 'create',
      category: null
    });
  };

  const openEditModal = (category) => {
    setModal({
      show: true,
      mode: 'edit',
      category
    });
  };

  const closeModal = () => {
    setModal(prev => ({ ...prev, show: false }));
  };

  const handleSaveCategory = (savedCategory) => {
    if (modal.mode === 'create') {
      setCategories(prev => [savedCategory, ...prev]);
    } else {
      setCategories(prev => 
        prev.map(cat => 
          cat.id === savedCategory.id ? savedCategory : cat
        )
      );
    }
  };

  const deleteCategory = async (categoryId) => {
    if (!window.confirm('Are you sure you want to delete this category?')) {
      return;
    }

    try {
      await apiService.delete(`/categories/${categoryId}`);
      setCategories(prev => prev.filter(cat => cat.id !== categoryId));
    } catch (error) {
      alert('Failed to delete category');
    }
  };

  return {
    categories,
    loading,
    modal,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSaveCategory,
    deleteCategory,
    refetchCategories: fetchCategories
  };
};