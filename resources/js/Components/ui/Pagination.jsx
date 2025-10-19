import { ChevronLeft, ChevronRight } from 'react-bootstrap-icons'
import { useBookmarks } from '../../contexts/BookmarkContext'

function Pagination() {
  const { currentPage, totalPages, setCurrentPage } = useBookmarks();

  const handlePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
    }
  };

  return (
    <nav className="mt-4">
      <ul className="pagination justify-content-center">
        <li className={`page-item border-0 ${currentPage === 1 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => handlePageChange(currentPage - 1)}>
                <ChevronLeft />
            </button>
        </li>
        <li className={`page-item border-0 ${currentPage === totalPages ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => handlePageChange(currentPage + 1)}>
                <ChevronRight />
            </button>
        </li>
      </ul>
    </nav>
  )
}

export default Pagination