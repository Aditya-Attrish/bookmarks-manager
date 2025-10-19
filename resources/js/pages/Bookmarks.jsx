import CustomModal from '../Components/ui/CustomModal'
import BookmarkList from '../Components/bookmarks/BookmarkList'
import BookmarkForm from '../Components/bookmarks/BookmarkForm'
import { BookmarkProvider } from '../contexts/BookmarkContext'
import { Plus } from 'react-bootstrap-icons'
import SearchBar from '../Components/ui/SearchBar'
import { useState } from'react'
import Pagination from '../Components/ui/Pagination'

function BookmarksContent() {
    const [show, setShow] = useState(false)
    const handleClose = () => setShow(false)
    const handleSave = () => {
        setShow(false)
        // Add your code here to save the bookmark to the database or local storage
    }

    return (
        <div className='container py-4'>
            {/* Page Header */}
            <div className="row mb-4">
                <div className="col-12">
                    <div className="d-flex justify-content-between align-items-center">
                        <div>
                            <h1 className="h3 mb-1">My Bookmarks 🔖</h1>
                            <p className="text-muted">Manage and organize your saved links</p>
                        </div>
                        <button className="btn btn-primary"
                        onClick={() => setShow(true)}>
                            <Plus className='me-2' size={25}/>Add Bookmark
                        </button>
                    </div>
                </div>
            </div>
            {/* Search Bar */}
            <div className="row mb-4" style={{ position: 'relative', zIndex: 10 }}>
                <div className="col-12">
                    <SearchBar />
                </div>
            </div>

            {/* Bookmark List */}
            <BookmarkList />

            {/* Pagination */}
            <Pagination />
            
            {/* Modal for adding bookmark */}
            {show && <CustomModal title={'Add bookmark'}
            show={show} 
            handleClose={handleClose}
            handleSave={handleSave}
            savebuttonText={'Create'}>
                {<BookmarkForm/>}
            </CustomModal>}
        </div>
    );
}

function Bookmarks() {
  return (
    <BookmarkProvider>
        <BookmarksContent />
    </BookmarkProvider>
  )
}

export default Bookmarks