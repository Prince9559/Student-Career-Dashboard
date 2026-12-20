
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar({activeSection,onSectionChange,isOpen,onClose}) 
{
    const { logout } = useAuth();
    const navigate = useNavigate();
    const menuItems = [
        { id: "dashboard", label: "Dashboard" },
        { id: "add-student", label: "Add Student" },
        { id: "all-students", label: "All Students" },
        { id: "class-xi", label: "Class XI" },
        { id: "class-xii", label: "Class XII" }
    ];

    const handleMenuClick = (section) => {
        onSectionChange(section);
        onClose();
    };

    const handleLogout = () => {
        logout();
        toast.success("Logged out successfully!");
        navigate("/login");
    };

    return (
        <>
            {isOpen && (
                <div className="sidebar-overlay" onClick={onClose}></div>
            )}

            <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>

                <div className="sidebar-header">
                    <h2>Student Portal</h2>
                </div>

                <div className="sidebar-menu">

                    <p className="sidebar-heading"> MAIN MENU</p>

                    {menuItems.map((item) => (
                        <button key={item.id} className={activeSection === item.id ? "sidebar-link active" : "sidebar-link" } onClick={() => handleMenuClick(item.id)}>
                            {item.label}
                        </button>
                    ))}

                </div>

                <div className="sidebar-footer">
                    <button className="sidebar-logout" onClick={handleLogout}> Logout </button>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
