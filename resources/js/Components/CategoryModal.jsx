import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import { Folder2Open, FolderPlus, CheckLg, Pencil } from 'react-bootstrap-icons';

const CategoryModal = ({ 
  show, 
  onHide, 
  onSave, 
  category = null,
  mode = 'create' // 'create' or 'edit'
}) => {
  const [formData, setFormData] = useState({
    name: '',
    color: '#6c757d', // Bootstrap secondary color
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Reset form when modal shows/hides or category changes
  useEffect(() => {
    if (show) {
      if (mode === 'edit' && category) {
        setFormData({
          name: category.name || '',
          color: category.color || '#6c757d',
        });
      } else {
        setFormData({
          name: '',
          color: '#6c757d',
        });
      }
      setErrors({});
    }
  }, [show, mode, category]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Category name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Category name must be at least 2 characters';
    } else if (formData.name.trim().length > 50) {
      newErrors.name = 'Category name cannot exceed 50 characters';
    }

    // if (formData.description.length > 255) {
    //   newErrors.description = 'Description cannot exceed 255 characters';
    // }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);

    try {
      let response;
      
      if (mode === 'create') {
        response = await apiService.post('/categories', formData);
      } else {
        response = await apiService.put(`/categories/${category.id}`, formData);
      }

      onSave(response.data.data);
      onHide(); // Close modal on success
      
    } catch (error) {
      if (error.response?.status === 422) {
        // Validation errors from server
        setErrors(error.response.data.errors || {});
      } else {
        // Generic error
        setErrors({ submit: 'Failed to save category. Please try again.' });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setErrors({});
    onHide();
  };

  if (!show) return null;

  return (
    <div 
      className="modal show d-block" 
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
      tabIndex="-1"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          {/* Modal Header */}
          <div className="modal-header">
            <h5 className="modal-title">
              <span className="me-2">{mode === 'create' ? <FolderPlus /> : <Folder2Open />}</span>
              {mode === 'create' ? 'Create New Category' : 'Edit Category'}
            </h5>
            <button 
              type="button" 
              className="btn-close" 
              onClick={handleClose}
              disabled={loading}
            ></button>
          </div>

          {/* Modal Body */}
          <div className="modal-body">
            <form onSubmit={handleSubmit} id="categoryForm">
              {/* Category Name */}
              <div className="mb-3">
                <label htmlFor="categoryName" className="form-label">
                  Category Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  id="categoryName"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter category name"
                  disabled={loading}
                />
                {errors.name && (
                  <div className="invalid-feedback">{errors.name}</div>
                )}
              </div>

              {/* Color Picker */}
              <div className="mb-3">
                <label htmlFor="categoryColor" className="form-label">
                  Color
                </label>
                <div className="input-group">
                  <input
                    type="color"
                    className="form-control form-control-color"
                    id="categoryColor"
                    name="color"
                    value={formData.color}
                    onChange={handleChange}
                    disabled={loading}
                    title="Choose category color"
                  />
                  <span 
                    className="input-group-text" 
                    style={{ 
                      backgroundColor: formData.color,
                      width: '40px'
                    }}
                  ></span>
                </div>
                <div className="form-text">
                  Choose a color to identify this category
                </div>
              </div>

              {/* Submit Error */}
              {errors.submit && (
                <div className="alert alert-danger" role="alert">
                  <i className="bi bi-exclamation-triangle me-2"></i>
                  {errors.submit}
                </div>
              )}
            </form>
          </div>

          {/* Modal Footer */}
          <div className="modal-footer">
            <button 
              type="button" 
              className="btn btn-outline-secondary" 
              onClick={handleClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              form="categoryForm"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  {mode === 'create' ? 'Creating...' : 'Updating...'}
                </>
              ) : (
                <>
                  <span className="me-2">{mode === 'create' ? <CheckLg /> : <Pencil />}</span>
                  {mode === 'create' ? 'Create Category' : 'Update Category'}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryModal;