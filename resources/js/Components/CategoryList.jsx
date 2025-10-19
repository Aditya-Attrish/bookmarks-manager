import { ThreeDotsVertical, Eye, Pencil, Trash, FolderX } from "react-bootstrap-icons";

const CategoriesList = ({ 
  categories, 
  onEdit, 
  onDelete, 
  onSelect 
}) => {
  if (categories.length === 0) {
    return (
      <div className="text-center py-5">
        <FolderX className="display-1 text-muted" />
        <h5 className="mt-3 text-muted">No categories yet</h5>
        <p className="text-muted">Create your first category to organize bookmarks</p>
      </div>
    );
  }

  return (
    <div className="row">
      {categories.map(category => (
        <div key={category.id} className="col-md-6 col-lg-4 mb-3">
          <div 
            className="card h-100 category-card"
            style={{ borderLeft: `4px solid ${category.color}` }}
          >
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start">
                <h6 className="card-title mb-1">{category.name}</h6>
                <div className="dropdown">
                  <button 
                    className="btn btn-sm btn-outline-secondary border-0"
                    type="button"
                    data-bs-toggle="dropdown"
                  >
                    <ThreeDotsVertical />
                  </button>
                  <ul className="dropdown-menu">
                    <li>
                      <button 
                        className="dropdown-item"
                        onClick={() => onSelect(category)}
                      >
                        <Eye className="me-2" />
                        View Bookmarks
                      </button>
                    </li>
                    <li>
                      <button 
                        className="dropdown-item"
                        onClick={() => onEdit(category)}
                      >
                        <Pencil className="me-2" />
                        Edit
                      </button>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button 
                        className="dropdown-item text-danger"
                        onClick={() => onDelete(category.id)}
                      >
                        <Trash className="me-2" />
                        Delete
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
              
              {category.description && (
                <p className="card-text small text-muted mt-2">
                  {category.description}
                </p>
              )}
              
              <div className="d-flex justify-content-between align-items-center mt-3">
                <small className="text-muted">
                  <i className="bi bi-bookmarks me-1"></i>
                  {category.bookmarks_count || 0} bookmarks
                </small>
                {category.is_public && (
                  <span className="badge bg-info">
                    <i className="bi bi-globe me-1"></i>
                    Public
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategoriesList;