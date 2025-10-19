import { useState, useEffect } from 'react'
import axios from 'axios'

function useBookmarks() {
    const [bookmarks, setBookmarks] = useState([])
    const addBookmark = (title, url) => {
        setBookmarks(prevBookmarks => [...prevBookmarks, { title, url }])
    }

    useEffect(() => {
        fetchBookmarks()
    }) // Empty dependency array to trigger effect only once when component mounts)

    const fetchBookmarks = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/bookmarks')
            setBookmarks(response.data)
        } catch (error) {
            console.error(error)
        }
    }
  return bookmarks
}

export default useBookmarks