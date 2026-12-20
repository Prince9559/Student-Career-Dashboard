
import API from "./api";

export const getStudents = async (token) => {
    const response = await API.get("/api/students", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};

export const addStudent = async (studentData, token) => {
    const response = await API.post("/api/students", studentData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};

export const updateStudent = async (id, studentData, token) => {
    const response = await API.put(`/api/students/${id}`, studentData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};

export const deleteStudent = async (id, token) => {
    const response = await API.delete(`/api/students/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};
