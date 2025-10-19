import { useState } from 'react'
import { HouseDoor, Trash, PencilSquare,  Star, StarFill, ThreeDotsVertical, BoxArrowUpRight, Link45deg } from'react-bootstrap-icons'
import CustomModal from '../ui/CustomModal';
import BookmarkForm from './BookmarkForm';
import { useBookmarks } from '../../contexts/BookmarkContext';

function BookmarkCard({ bookmark  })  {
    const [showModal, setShowModal] = useState(false);
    const { deleteBookmark, updateBookmark } = useBookmarks();
    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text)
       .then(() => alert('URL copied to clipboard!'))
       .catch(err => alert('Failed to copy URL. Please try again.'));
    }
    
    return (
        <>
        <div className="card bookmark-card h-100 border-0 shadow-sm">
            <div className="card-body">
                {/* Bookmark Header */}
                <div className="d-flex justify-content-between align-items-start mb-3">
                    <div className="d-flex align-items-center">
                        { bookmark.favicon ?
                            <img src={bookmark.favicon} alt="Favicon" className="rounded me-2" width="20" height="20"/>
                        :
                            <div className="bg-secondary rounded me-2 d-flex align-items-center justify-content-center"
                                style={{width: '20px', height: '20px'}}>
                                <Link45deg color="white" size={12}/>
                            </div>
                        }
                            <div>
                                <h6 className="card-title mb-0 fw-bold">{ bookmark.title }</h6>
                                <small className="text-muted">{ bookmark.url }</small>
                            </div>
                    </div>
                    <div className="dropdown">
                        <button className="btn btn-sm btn-outline-secondary border-0"
                            type="button" data-bs-toggle="dropdown">
                            <ThreeDotsVertical/>
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end">
                            <li>
                                <a className="dropdown-item" href={bookmark.url} target="_blank">
                                    <BoxArrowUpRight/>Visit
                                </a>
                            </li>
                            <li>
                                <a className="dropdown-item" href="#"
                                    onClick={() => copyToClipboard(bookmark.url)}>
                                    <HouseDoor/>Copy URL
                                </a>
                            </li>
                            <li><hr className="dropdown-divider"/></li>
                            <li>
                                <a className="dropdown-item" href="#"
                                onClick={() => setShowModal(true)}>
                                    <PencilSquare/>Edit
                                </a>
                            </li>
                            <li>
                                <button className="dropdown-item text-danger"
                                onClick={() => deleteBookmark(bookmark.id)}>
                                    <Trash/>Delete
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Description */}
                { bookmark.description &&
                    <p className="card-text text-muted small mb-3">
                        { bookmark.description }
                    </p>
                }

                {/* Categories and Tags */}
                <div className="mb-3">
                    { bookmark.category &&
                        <span className="badge me-2"
                        style={{ backgroundColor: bookmark.category.color }}>{ bookmark.category.name }</span>
                    }
                </div>

                {/* Actions */}
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        
                        <button className={`btn btn-sm ${ bookmark.is_favorite ? 'btn-warning' : 'btn-outline-warning' }`}
                        onClick={() => toggleFavorite(bookmark.is_favorite)}>
                                { bookmark.is_favorite ? <StarFill/> : <Star/> }
                        </button>
                        <small className="text-muted ms-2">
                        </small>
                    </div>
                    <a href="#"
                        className="btn btn-sm btn-outline-primary">
                        Details
                    </a>
                </div>
            </div>
        </div>
        <CustomModal title={'Update bookmark'}
        show={showModal} 
        handleClose={() => setShowModal(false)}
        handleSave={() => updateBookmark(bookmark.id)}
        savebuttonText={'Update'}>
            {<BookmarkForm boomark={bookmark}/>}
        </CustomModal>
        </>
    )
}

export default BookmarkCard