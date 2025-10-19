import React from 'react'
import { useBookmarks } from '../../contexts/BookmarkContext'
import BookmarkCard from './BookmarkCard'

function BookmarkList() {
  const { bookmarks } = useBookmarks()

  return (
    <div className="row g-3">
      {bookmarks.map(bookmark => (
        <div className="col-12 col-md-6 col-lg-4" key={bookmark.id}>
          <BookmarkCard bookmark={bookmark} />
        </div>
      ))}
    </div>
  )
}

export default BookmarkList