import Input from "../Components/ui/Input"
import { useState } from "react"
import { Link } from "react-router-dom"
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from "react-router-dom"
import apiService from "../services/apiService"

function Login() {
    const [user, setUser] = useState({
        email: '',
        password: ''
    })

    const { login } = useAuth()
    const navigate = useNavigate()
    const handleSubmit = async () => {
        // Logic to send the user data to the server for authentication
        try {
            const response = await apiService.post('/users/login', user)
            if (response.data.success) {
                // Handle successful login
                login(response.data.data.access_token) // Store the access token in the local storage
                navigate('/bookmarks') // Redbirect to dashboard
            } else {
                // Handle error response
                alert('Failed to login')
            }
        } catch (error) {
            console.error(error)
        }
        // You can redirect the user to the dashboard after successful login
        // or display a success message
    }


    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-sm">
                        <div className="card-header text-center bg-primary text-white">
                            <h3 className="mb-0">Welcome to Login page</h3>
                        </div>
                        <div className="card-body">
                            <form>
                                <Input
                                    type="email"
                                    label="email"
                                    labelText="Email"
                                    value={user.email}
                                    onChange={(e) => setUser({ ...user, email: e.target.value })}
                                />

                                <div className="mt-3">
                                    <label htmlFor="password" class="form-label">Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        id="password"
                                        value={user.password}
                                        onChange={(e) => setUser({ ...user, password: e.target.value })}
                                        required />
                                </div>

                                <button 
                                type="button" 
                                onClick={handleSubmit}
                                className="btn btn-primary w-100">Log in</button>
                            </form>
                        </div>
                        <div className="card-footer text-center">
                            Don't have an account? <Link to="/register">Register here</Link>.
                        </div>
                    </div>
                </div>
            </div>
        </div>
            )
}

export default Login