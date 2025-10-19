import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { Person } from 'react-bootstrap-icons'

function Header() {
    const { isAuthenticated, logout } = useAuth()
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
            <Link to="/" className="navbar-brand fw-bold">
                📚 BookmarkManager
            </Link>
            
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span className="navbar-toggler-icon"></span>
            </button>
            
            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav me-auto">
                    <li className="nav-item">
                        <NavLink className={({ isActive }) => `nav-link ${ isActive ? 'active' : ''} `} to="/">
                            Home
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className={({ isActive }) => `nav-link ${ isActive ? 'active' : ''} `} to='/bookmarks'>
                            My Bookmarks
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className={({ isActive }) => `nav-link ${ isActive ? 'active' : ''} `} to="/categories">
                            My Categories
                        </NavLink>
                    </li>
                </ul>
                
                { isAuthenticated ?
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                                <Person size={24} className="me-2"/>
                            </a>
                            <ul className="dropdown-menu dropdown-menu-end">
                                <li><hr className="dropdown-divider"/></li>
                                <li>
                                    <button className="dropdown-item text-danger"
                                    onClick={logout}>Logout</button>
                                </li>
                            </ul>
                        </li>
                    </ul>
                :
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <Link to="/login" className="nav-link">Login</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/register" className="nav-link">Register</Link>
                        </li>
                    </ul>
                }
            </div>
        </div>
    </nav>
  )
}

export default Header