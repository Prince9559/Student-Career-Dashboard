
import { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";

import Sidebar from "../components/Sidebar";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";

import {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent
} from "../services/studentService";

import { useAuth } from "../context/AuthContext";

import "./Dashboard.css";

function Dashboard() {

    const { token, user } = useAuth();

    const [students, setStudents] = useState([]);
    const [editingStudent, setEditingStudent] = useState(null);

    const [activeSection, setActiveSection] = useState("dashboard");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const [search, setSearch] = useState("");
    const [classFilter, setClassFilter] = useState("");
    const [streamFilter, setStreamFilter] = useState("");

    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);

    // Fetch Students
    const fetchStudents = useCallback(async () => {

        try {
            setPageLoading(true);

            const response = await getStudents(token);

            const studentData =
                response.data || response.students || [];

            setStudents(
                Array.isArray(studentData) ? studentData : []
            );

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to fetch students"
            );
        } finally {
            setPageLoading(false);
        }

    }, [token]);

    // Load Students
    useEffect(() => {

        if (token) {
            fetchStudents();
        }

    }, [token, fetchStudents]);

    // Add or Update Student
    const handleStudentSubmit = async (studentData) => {

        try {
            setLoading(true);

            if (editingStudent) {

                await updateStudent(
                    editingStudent._id,
                    studentData,
                    token
                );

                toast.success("Student updated successfully!");

                setEditingStudent(null);

            } else {

                await addStudent(studentData, token);

                toast.success("Student registered successfully!");
            }

            await fetchStudents();

            setActiveSection("all-students");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Something went wrong"
            );

        } finally {
            setLoading(false);
        }
    };

    // Edit Student
    const handleEdit = (student) => {

        setEditingStudent(student);
        setActiveSection("add-student");

    };

    // Delete Student
    const handleDelete = async (id) => {

        try {

            await deleteStudent(id, token);

            setStudents((previousStudents) =>
                previousStudents.filter(
                    (student) => student._id !== id
                )
            );

            if (editingStudent?._id === id) {
                setEditingStudent(null);
            }

            toast.success("Student deleted successfully!");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Unable to delete student"
            );

        }
    };

    // Search and Filter
    const filteredStudents = students.filter((student) => {

        const matchesSearch = student.studentName
            ?.toLowerCase()
            .includes(search.toLowerCase());

        const matchesClass = classFilter
            ? student.class === classFilter
            : true;

        const matchesStream = streamFilter
            ? student.stream === streamFilter
            : true;

        const matchesSection =
            activeSection === "class-xi"
                ? student.class === "XI"
                : activeSection === "class-xii"
                    ? student.class === "XII"
                    : true;

        return (
            matchesSearch &&
            matchesClass &&
            matchesStream &&
            matchesSection
        );

    });

    // Section Heading
    const getHeading = () => {

        switch (activeSection) {

            case "add-student":
                return "Add Student";

            case "all-students":
                return "All Students";

            case "class-xi":
                return "Class XI Students";

            case "class-xii":
                return "Class XII Students";

            default:
                return "Dashboard";
        }
    };

    // Change Section
    const handleSectionChange = (section) => {

        setActiveSection(section);
        setEditingStudent(null);
        setSearch("");
        setClassFilter("");
        setStreamFilter("");

    };

    return (

        <div className="dashboard-layout">

            <Sidebar
                activeSection={activeSection}
                onSectionChange={handleSectionChange}
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="dashboard-main">

                {/* Top Header */}
                <header className="dashboard-topbar">

                    <button
                        className="menu-toggle"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        ☰
                    </button>

                    <h2>{getHeading()}</h2>

                    <div className="dashboard-user">
                        Welcome, {user?.name || "Student"}
                    </div>

                </header>

                {/* Main Content */}
                <main className="dashboard-page-content">

                    {/* Dashboard Overview */}
                    {activeSection === "dashboard" && (

                        <div className="dashboard-overview">

                            <h1>
                                Welcome to Student Career Dashboard
                            </h1>

                            <p>
                                Manage student registrations and explore
                                their career interests.
                            </p>

                            {pageLoading ? (

                                <div className="dashboard-loading">
                                    Loading...
                                </div>

                            ) : (

                                <div className="dashboard-stats">

                                    <div className="stat-card">
                                        <h3>Total Students</h3>
                                        <h1>{students.length}</h1>
                                    </div>

                                    <div className="stat-card">
                                        <h3>Class XI</h3>
                                        <h1>
                                            {students.filter(
                                                (s) => s.class === "XI"
                                            ).length}
                                        </h1>
                                    </div>

                                    <div className="stat-card">
                                        <h3>Class XII</h3>
                                        <h1>
                                            {students.filter(
                                                (s) => s.class === "XII"
                                            ).length}
                                        </h1>
                                    </div>

                                </div>

                            )}

                            {/* Quick Actions */}
                            <div className="dashboard-quick-action">

                                <h2>Quick Actions</h2>

                                <button
                                    onClick={() =>
                                        handleSectionChange("add-student")
                                    }
                                >
                                    + Register New Student
                                </button>

                                <button
                                    onClick={() =>
                                        handleSectionChange("all-students")
                                    }
                                >
                                    View All Students
                                </button>

                            </div>

                        </div>

                    )}

                    {/* Add Student Form */}
                    {activeSection === "add-student" && (

                        <StudentForm
                            key={editingStudent?._id || "new-student"}
                            onSubmit={handleStudentSubmit}
                            initialData={editingStudent}
                            isEditing={!!editingStudent}
                            onCancel={() => {
                                setEditingStudent(null);
                                setActiveSection("all-students");
                            }}
                            loading={loading}
                        />

                    )}

                    {/* Students List */}
                    {[
                        "all-students",
                        "class-xi",
                        "class-xii"
                    ].includes(activeSection) && (

                        <>

                            {/* Search and Filters */}
                            <div className="student-filters">

                                <input
                                    type="text"
                                    placeholder="Search student by name..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                />

                                <select
                                    value={classFilter}
                                    onChange={(e) =>
                                        setClassFilter(e.target.value)
                                    }
                                >

                                    <option value="">All Classes</option>
                                    <option value="XI">Class XI</option>
                                    <option value="XII">Class XII</option>

                                </select>

                                <select
                                    value={streamFilter}
                                    onChange={(e) =>
                                        setStreamFilter(e.target.value)
                                    }
                                >

                                    <option value="">All Streams</option>
                                    <option value="Science PCM">Science PCM</option>
                                    <option value="Science PCB">Science PCB</option>
                                    <option value="Commerce">Commerce</option>
                                    <option value="Arts/Humanities">
                                        Arts/Humanities
                                    </option>

                                </select>

                            </div>

                            {pageLoading ? (

                                <div className="dashboard-loading">
                                    Loading students...
                                </div>

                            ) : (

                                <StudentList
                                    students={filteredStudents}
                                    onEdit={handleEdit}
                                    onDelete={handleDelete}
                                />

                            )}

                        </>

                    )}

                </main>

            </div>

        </div>

    );
}

export default Dashboard;
