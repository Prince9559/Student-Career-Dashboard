
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        toast.success("Logged out successfully!");
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <h2>Student Career Dashboard</h2>
            </div>

            <div className="navbar-right">
                <span className="navbar-user">
                    Welcome, {user?.name || "Student"}
                </span>

                <button className="logout-btn" onClick={handleLogout}>Logout</button>

            </div>

        </nav>
    );
}

export default Navbar;
