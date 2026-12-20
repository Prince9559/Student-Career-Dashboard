
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { signupUser } from "../services/authService";
import "./Signup.css";

function Signup() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({name: "", email: "", password: ""});

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.password) 
        {
            toast.error("Please fill all fields");
            return;
        }

        if (formData.password.length < 6) 
        {
            toast.error("Password must be at least 6 characters");
            return;
        }

        try {
            setLoading(true);
            await signupUser(formData);
            toast.success("Account created successfully! Please login.");
            navigate("/login");

        } catch (error) 
        {
            toast.error(error.response?.data?.message || "Signup failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="signup-container">

            <div className="signup-card">
                <h1>Create Account</h1>
                <p>Join Student Career Dashboard</p>
                <form onSubmit={handleSubmit}>
                    <div className="signup-field">
                        <label>Full Name</label>

                        <input type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange}/>
                    </div>

                    <div className="signup-field">
                        <label>Email Address</label>
                        <input type="email" name="email" placeholder="Enter your email" value={formData.email}onChange={handleChange}/>
                    </div>

                    <div className="signup-field">
                        <label>Password</label>
                        <input type="password" name="password" placeholder="Create a password" value={formData.password} onChange={handleChange}/>
                    </div>

                    <button type="submit" disabled={loading}>
                        {loading ? "Creating Account..." : "Sign Up"}
                    </button>

                </form>

                <div className="signup-footer">
                    Already have an account?
                    {" "}
                    <Link to="/login">Login</Link>
                </div>

            </div>

        </div>
    );
}

export default Signup;
