
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";

import "./Login.css";

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [formData, setFormData] = useState({ email: "", password: ""});
    const [loading, setLoading] = useState(false);
    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) 
        {
            toast.error("Please fill all fields");
            return;
        }

        try {
            setLoading(true);
            const response = await loginUser(formData);
            login(response);
            toast.success("Login successful!");
            navigate("/dashboard");

        } catch (error) 
        {
            toast.error(error.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h1>Welcome Back!</h1>
                <p>Login to your Student Career Dashboard</p>
                <form onSubmit={handleSubmit}>

                    <div className="login-field">
                        <label>Email Address</label>
                        <input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} />
                    </div>

                    <div className="login-field">
                        <label>Password</label>
                        <input type="password" name="password" placeholder="Enter your password" value={formData.password}  onChange={handleChange}/>
                    </div>

                    <button type="submit" disabled={loading}> {loading ? "Logging in..." : "Login"}</button>

                </form>

                <div className="login-footer">Don't have an account? {" "}
                    <Link to="/signup">Sign Up</Link>
                </div>

            </div>

        </div>
    );
}

export default Login;
