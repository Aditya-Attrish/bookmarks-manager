import React from 'react'

function Footer() {
  const curr_date = new Date().getFullYear()
  return (
    <footer className="bg-dark text-white py-4 mt-5">
        <div className="container">
            <div className="row">
                <div className="col-md-6">
                    <h5>📚 BookmarkManager</h5>
                    <p className="mb-0">Organize and manage your bookmarks efficiently.</p>
                </div>
                <div className="col-md-6 text-md-end">
                    <p className="mb-0">&copy; {curr_date} BookmarkManager. Built with Laravel & Bootstrap.</p>
                </div>
            </div>
        </div>
    </footer>
  )
}

export default Footer