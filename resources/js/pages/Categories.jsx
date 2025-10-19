import { useCategories } from '../hooks/useCategories';
import CategoryModal from '../components/CategoryModal';
import CategoryList from '../components/CategoryList';
import { PlusLg, Folder2 } from 'react-bootstrap-icons'

const CategoriesPage = () => {
  const {
    categories,
    loading,
    modal,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSaveCategory,
    deleteCategory
  } = useCategories();

  const handleSelectCategory = (category) => {
    // Navigate to bookmarks in this category
    window.location.href = `/bookmarks?category=${category.id}`;
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">
            <Folder2 className="me-2"/>
            Categories
          </h1>
          <p className="text-muted mb-0">
            Organize your bookmarks into categories
          </p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={openCreateModal}
        >
          <PlusLg className="me-2"/>
          New Category
        </button>
      </div>

      {/* Categories List */}
      <CategoryList
        categories={categories}
        onEdit={openEditModal}
        onDelete={deleteCategory}
        onSelect={handleSelectCategory}
      />

      {/* Category Modal */}
      <CategoryModal
        show={modal.show}
        onHide={closeModal}
        onSave={handleSaveCategory}
        category={modal.category}
        mode={modal.mode}
      />
    </div>
  );
};

export default CategoriesPage;