
import StudentCard from "./StudentCard";
import "./StudentList.css";

function StudentList({ students, onEdit, onDelete }) {

    return (
        <div className="student-list-container">

            <div className="student-list-header">
                <h2>Registered Students</h2>

                <span className="student-count">
                    Total Students: {students.length}
                </span>
            </div>

            {students.length === 0 ? (

                <div className="no-students">
                    <h3>No Students Found</h3>
                    <p>Register your first student to get started.</p>
                </div>

            ) : (

                <div className="student-grid">

                    {students.map((student) => (
                        <StudentCard key={student._id} student={student} onEdit={onEdit} onDelete={onDelete}/>
                    ))}

                </div>

            )}

        </div>
    );
}

export default StudentList;
