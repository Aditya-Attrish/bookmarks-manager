import { useState} from 'react'
import Input from '../ui/Input'
import { useBookmarks } from '../../contexts/BookmarkContext';

function BookmarkForm({
    boomark = {}
}) {
    const { categories, updateBookmark, createBookmark } = useBookmarks();
    const [bookmark, setBookmark] = useState(boomark || {
         title: '',
        url: '',
        description: '',
        category_id: '',
        is_favorite: false
    })

    const handleSubmit = () => {
        // Add or update bookmark
        //...
        if (bookmark.id) {
            // update existing bookmark
            updateBookmark(bookmark.id, bookmark);
        } else {
            // add new bookmark
            createBookmark(bookmark);
        }
    }
  return (
    <div>
        <Input 
        type="url" 
        placeholder="Enter URL" 
        value={bookmark.url} 
        onChange={(e) => setBookmark({...bookmark, url: e.target.value})} />

        <Input 
        type="text" 
        placeholder="Enter Title" 
        value={bookmark.title} 
        onChange={(e) => setBookmark({...bookmark, title: e.target.value})} />

        <div className="mt-2">
       <textarea
           placeholder="Enter Description"
           className="w-100 p-2 border rounded mt-2"
           value={bookmark.description}
           onChange={(e) => setBookmark({...bookmark, description: e.target.value})}
       ></textarea>
       </div>


       <div className="mt-2 d-flex align-items-center justify-content-between">
        <select
           value={bookmark.category_id}
            className="w-full p-2 border rounded mt-2"
           onChange={(e) => setBookmark({...bookmark, category_id: e.target.value})}
       >
           <option value="">Select Category</option>
           {categories.map(category => (
               <option key={category.id} value={category.id}>
                   {category.name}
               </option>
           ))}
       </select>
        <label>
            <input
                type="checkbox"
                className="me-2"
                checked={bookmark.is_favorite}
                onChange={(e) => setBookmark({...bookmark, is_favorite: e.target.checked})}
            />
            Favorite
        </label>
       </div>
         <button
         className="btn btn-primary mt-2"
         onClick={handleSubmit}
         >{ bookmark.id ? 'Update' : 'Add'} Bookmark</button>
    </div>
  )
}

export default BookmarkForm