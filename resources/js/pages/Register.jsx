import Input from "../Components/ui/Input"
import { useState } from "react"
import { Link } from "react-router-dom"
import apiService from "../services/apiService"
import { useNavigate } from "react-router-dom"

function Register() {
    const navigate = useNavigate()
    const [user, setUser] = useState({
        username: '',
        email: '',
        password: '',
        password_confirmation: ''
    })

    const onSubmit = async () => {
        try {
            const response = await apiService.post('/users/register', user)
            if (response.status === 201) {
                alert('Registration successful. You can now log in.')
                navigate('/login')
            } else {
                window.alert('Registration failed. Please try again.')
            }
        } catch (error) {
            console.error(error)
        }
    }
    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-sm">
                        <div className="card-header text-center bg-primary text-white">
                            <h3 className="mb-0">Create Your Account</h3>
                        </div>
                        <div className="card-body">
                            <form>
                                <Input
                                    type="text"
                                    label="username"
                                    labelText="Username"
                                    value={user.username}
                                    onChange={(e) => setUser({ ...user, username: e.target.value })}
                                />

                                <Input
                                    type="email"
                                    label="email"
                                    labelText="Email"
                                    value={user.email}
                                    onChange={(e) => setUser({ ...user, email: e.target.value })}
                                />

                                <div className="mt-3">
                                    <label for="password" class="form-label">Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        id="password"
                                        value={user.password}
                                        onChange={(e) => setUser({ ...user, password: e.target.value })}
                                        required />
                                </div>

                                <div class="mb-3">
                                    <label for="password_confirmation" class="form-label">Confirm Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        id="password_confirmation"
                                        value={user.password_confirmation}
                                        onChange={(e) => setUser({ ...user, password_confirmation: e.target.value })}
                                        required />
                                </div>

                                <button 
                                type="button" 
                                onClick={onSubmit}
                                className="btn btn-primary w-100">Register</button>
                            </form>
                        </div>
                        <div className="card-footer text-center">
                            Already have an account? <Link to="/login">Login here</Link>.
                        </div>
                    </div>
                </div>
            </div>
        </div>
            )
}

export default Register