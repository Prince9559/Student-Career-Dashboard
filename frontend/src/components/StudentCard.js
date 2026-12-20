
import "./StudentCard.css";

function StudentCard({ student, onEdit, onDelete }) {

    return (
        <div className="student-card">
            <div className="student-card-header">
                <h3>{student.studentName}</h3>
                <span className="student-class">
                    Class {student.class}
                </span>

            </div>

            <div className="student-card-body">

                <p>
                    <strong>Stream:</strong> {student.stream}
                </p>

                <div className="student-interests">
                    <strong>Areas of Interest:</strong>

                    <div className="interest-tags">
                        {student.interests?.map((interest, index) => (
                            <span key={index} className="interest-tag">
                                {interest}
                            </span>
                        ))}
                    </div>

                </div>

            </div>

            <div className="student-card-actions">

                <button className="edit-btn" onClick={() => onEdit(student)}>Edit</button>
                <button className="delete-btn" onClick={() => onDelete(student._id)}>Delete</button>

            </div>

        </div>
    );
}

export default StudentCard;
