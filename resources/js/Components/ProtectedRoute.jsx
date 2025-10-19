import { NavLink } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"

function ProtectedRoute( { children } ) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <NavLink to="/login">
        You need to login to access this page
      </NavLink>
    );
  }

  return (
    <>
      {children}
    </>
  )
}

export default ProtectedRoute