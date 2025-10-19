import React, { useState } from 'react';
import { Card, Button, Dropdown, Modal, Form, Alert } from 'react-bootstrap';
import { 
  Link45deg, 
  ThreeDotsVertical, 
  Pencil, 
  Trash, 
  Eye,
  Calendar,
  Tag
} from 'react-bootstrap-icons';
import { useBookmarks } from '../../context/BookmarkContext';

function BookmarkCard({ bookmark }) {
  const { updateBookmark, deleteBookmark } = useBookmarks();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editForm, setEditForm] = useState({
    title: bookmark.title,
    url: bookmark.url,
    description: bookmark.description || '',
    category: bookmark.category || '',
    tags: bookmark.tags ? bookmark.tags.join(', ') : ''
  });
  const [error, setError] = useState('');

  const handleEdit = () => {
    setShowEditModal(true);
    setEditForm({
      title: bookmark.title,
      url: bookmark.url,
      description: bookmark.description || '',
      category: bookmark.category || '',
      tags: bookmark.tags ? bookmark.tags.join(', ') : ''
    });
    setError('');
  };

  const handleSaveEdit = () => {
    if (!editForm.title.trim() || !editForm.url.trim()) {
      setError('Title and URL are required');
      return;
    }

    const tags = editForm.tags
      ? editForm.tags.split(',').map(tag => tag.trim()).filter(Boolean)
      : [];

    updateBookmark(bookmark.id, {
      title: editForm.title.trim(),
      url: editForm.url.trim(),
      description: editForm.description.trim(),
      category: editForm.category.trim(),
      tags
    });

    setShowEditModal(false);
    setError('');
  };

  const handleDelete = () => {
    deleteBookmark(bookmark.id);
    setShowDeleteModal(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getFaviconUrl = (url) => {
    try {
      const domain = new URL(url).hostname;
      return `https://www.google.com/s2/favicons?domain=${domain}&sz=16`;
    } catch {
      return null;
    }
  };

  return (
    <>
      <Card className="bookmark-card h-100">
        <Card.Body className="d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <div className="d-flex align-items-center flex-grow-1">
              <img
                src={getFaviconUrl(bookmark.url)}
                alt=""
                className="bookmark-favicon"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <Card.Title className="mb-0 h6 text-truncate" title={bookmark.title}>
                {bookmark.title}
              </Card.Title>
            </div>
            <Dropdown>
              <Dropdown.Toggle variant="link" className="text-muted p-0">
                <ThreeDotsVertical size={16} />
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item onClick={() => window.open(bookmark.url, '_blank')}>
                  <Eye className="me-2" size={14} />
                  Open
                </Dropdown.Item>
                <Dropdown.Item onClick={handleEdit}>
                  <Pencil className="me-2" size={14} />
                  Edit
                </Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item 
                  onClick={() => setShowDeleteModal(true)}
                  className="text-danger"
                >
                  <Trash className="me-2" size={14} />
                  Delete
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>

          <Card.Text className="text-muted small mb-2">
            <a 
              href={bookmark.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-decoration-none"
            >
              {bookmark.url}
            </a>
          </Card.Text>

          {bookmark.description && (
            <Card.Text className="small text-muted mb-2">
              {bookmark.description}
            </Card.Text>
          )}

          <div className="mt-auto">
            <div className="d-flex flex-wrap gap-1 mb-2">
              {bookmark.category && (
                <span className="badge bg-primary category-badge">
                  <Tag className="me-1" size={10} />
                  {bookmark.category}
                </span>
              )}
              {bookmark.tags?.map((tag, index) => (
                <span key={index} className="badge bg-secondary category-badge">
                  {tag}
                </span>
              ))}
            </div>
            <small className="text-muted d-flex align-items-center">
              <Calendar className="me-1" size={12} />
              Added {formatDate(bookmark.dateAdded)}
            </small>
          </div>
        </Card.Body>
      </Card>

      {/* Edit Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Bookmark</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Title *</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={editForm.title}
                onChange={handleInputChange}
                placeholder="Enter bookmark title"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>URL *</Form.Label>
              <Form.Control
                type="url"
                name="url"
                value={editForm.url}
                onChange={handleInputChange}
                placeholder="https://example.com"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={editForm.description}
                onChange={handleInputChange}
                placeholder="Enter description (optional)"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Control
                type="text"
                name="category"
                value={editForm.category}
                onChange={handleInputChange}
                placeholder="Enter category (optional)"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Tags</Form.Label>
              <Form.Control
                type="text"
                name="tags"
                value={editForm.tags}
                onChange={handleInputChange}
                placeholder="Enter tags separated by commas (optional)"
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSaveEdit}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Delete Bookmark</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete "{bookmark.title}"? This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default BookmarkCard;
