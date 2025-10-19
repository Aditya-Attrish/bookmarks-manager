import React, { useState } from 'react';
import { Card, Form, Button, Alert } from 'react-bootstrap';
import { Plus, Link45deg } from 'react-bootstrap-icons';
import { useBookmarks } from '../context/BookmarkContext';

function BookmarkForm() {
  const { addBookmark } = useBookmarks();
  const [formData, setFormData] = useState({
    title: '',
    url: '',
    description: '',
    category: '',
    tags: ''
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    // Validation
    if (!formData.title.trim()) {
      setError('Title is required');
      setIsSubmitting(false);
      return;
    }

    if (!formData.url.trim()) {
      setError('URL is required');
      setIsSubmitting(false);
      return;
    }

    // Validate URL format
    try {
      new URL(formData.url);
    } catch {
      setError('Please enter a valid URL');
      setIsSubmitting(false);
      return;
    }

    try {
      // Process tags
      const tags = formData.tags
        ? formData.tags.split(',').map(tag => tag.trim()).filter(Boolean)
        : [];

      // Add bookmark
      addBookmark({
        title: formData.title.trim(),
        url: formData.url.trim(),
        description: formData.description.trim(),
        category: formData.category.trim(),
        tags
      });

      // Reset form
      setFormData({
        title: '',
        url: '',
        description: '',
        category: '',
        tags: ''
      });

    } catch (err) {
      setError('Failed to add bookmark. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickAdd = () => {
    // Try to extract title from URL (simplified)
    if (formData.url && !formData.title) {
      try {
        const url = new URL(formData.url);
        const title = url.hostname.replace('www.', '');
        setFormData(prev => ({ ...prev, title }));
      } catch {
        // Ignore if URL is invalid
      }
    }
  };

  return (
    <Card className="mb-4">
      <Card.Header className="d-flex align-items-center">
        <Plus className="me-2" size={18} />
        <strong>Add New Bookmark</strong>
      </Card.Header>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          {error && <Alert variant="danger">{error}</Alert>}
          
          <Form.Group className="mb-3">
            <Form.Label>Title *</Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter bookmark title"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>URL *</Form.Label>
            <Form.Control
              type="url"
              name="url"
              value={formData.url}
              onChange={handleInputChange}
              onBlur={handleQuickAdd}
              placeholder="https://example.com"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter description (optional)"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Control
              type="text"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              placeholder="Enter category (optional)"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Tags</Form.Label>
            <Form.Control
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleInputChange}
              placeholder="Enter tags separated by commas (optional)"
            />
            <Form.Text className="text-muted">
              Separate multiple tags with commas
            </Form.Text>
          </Form.Group>

          <Button 
            type="submit" 
            variant="primary" 
            className="w-100"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Adding...
              </>
            ) : (
              <>
                <Link45deg className="me-2" size={16} />
                Add Bookmark
              </>
            )}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default BookmarkForm;
