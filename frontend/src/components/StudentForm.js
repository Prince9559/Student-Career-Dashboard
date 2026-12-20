
import { useState, useEffect } from "react";
import "./StudentForm.css";

function StudentForm({ onSubmit, initialData, isEditing, onCancel, loading }) {

    const [formData, setFormData] = useState({
        studentName: "",
        class: "XI",
        stream: "Science PCM",
        interests: ""
    });

    useEffect(() => {

        if (initialData) {
            setFormData({
                studentName: initialData.studentName || "",
                class: initialData.class || "XI",
                stream: initialData.stream || "Science PCM",
                interests: Array.isArray(initialData.interests)
                    ? initialData.interests.join(", ")
                    : ""
            });

        } else {
            setFormData({
                studentName: "",
                class: "XI",
                stream: "Science PCM",
                interests: ""
            });
        }

    }, [initialData]);

    // Handle Input Changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Handle Form Submit
    const handleSubmit = (e) => {
        e.preventDefault();

        const interestsArray = formData.interests
            .split(",")
            .map((item) => item.trim())
            .filter((item) => item !== "");

        if (!formData.studentName.trim()) {
            return;
        }

        if (interestsArray.length === 0) {
            return;
        }

        onSubmit({
            studentName: formData.studentName.trim(),
            class: formData.class,
            stream: formData.stream,
            interests: interestsArray
        });
    };

    return (
        <div className="student-form-card">

            <h2>
                {isEditing ? "Edit Student" : "Register New Student"}
            </h2>

            <form onSubmit={handleSubmit}>

                <div className="student-form-group">
                    <label>Student Name</label>

                    <input
                        type="text"
                        name="studentName"
                        placeholder="Enter student name"
                        value={formData.studentName}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="student-form-group">
                    <label>Class</label>

                    <select
                        name="class"
                        value={formData.class}
                        onChange={handleChange}
                    >
                        <option value="XI">Class XI</option>
                        <option value="XII">Class XII</option>
                    </select>
                </div>

                <div className="student-form-group">
                    <label>Stream</label>

                    <select
                        name="stream"
                        value={formData.stream}
                        onChange={handleChange}
                    >
                        <option value="Science PCM">Science PCM</option>
                        <option value="Science PCB">Science PCB</option>
                        <option value="Commerce">Commerce</option>
                        <option value="Arts/Humanities">
                            Arts/Humanities
                        </option>
                    </select>
                </div>

                <div className="student-form-group">
                    <label>Areas of Interest</label>

                    <input
                        type="text"
                        name="interests"
                        placeholder="e.g. Coding, Sports, Design"
                        value={formData.interests}
                        onChange={handleChange}
                        required
                    />

                    <small>
                        Enter multiple interests separated by commas.
                    </small>
                </div>

                <div className="student-form-buttons">

                    <button type="submit" disabled={loading}>
                        {loading
                            ? "Please wait..."
                            : isEditing
                                ? "Update Student"
                                : "Register Student"}
                    </button>

                    {isEditing && (
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>
                    )}

                </div>

            </form>
        </div>
    );
}

export default StudentForm;
