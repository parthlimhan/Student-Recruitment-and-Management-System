import axios from "axios";

const API_URL = "http://localhost:8081/students";

// =========================================================
// STUDENT LOGIN
// =========================================================

export const loginStudent = async (loginData) => {
    const response = await axios.post(
        `${API_URL}/login`,
        loginData
    );

    return response.data;
};


// =========================================================
// STUDENT REGISTRATION
// =========================================================

export const registerStudent = async (studentData) => {
    const response = await axios.post(
        `${API_URL}/register`,
        studentData
    );

    return response.data;
};


// =========================================================
// GET STUDENT PROFILE
// =========================================================

export const getStudentById = async (studentId) => {
    const response = await axios.get(
        `${API_URL}/${studentId}`
    );

    return response.data;
};


// =========================================================
// UPDATE STUDENT PROFILE
// =========================================================

export const updateStudent = async (
    studentId,
    studentData
) => {
    const response = await axios.put(
        `${API_URL}/${studentId}`,
        studentData
    );

    return response.data;
};


// =========================================================
// EDUCATION
// =========================================================

export const addEducation = async (
    studentId,
    educationData
) => {
    const response = await axios.post(
        `${API_URL}/${studentId}/educations`,
        educationData
    );

    return response.data;
};


export const getEducation = async (studentId) => {
    const response = await axios.get(
        `${API_URL}/${studentId}/educations`
    );

    return response.data;
};


export const updateEducation = async (
    educationId,
    educationData
) => {
    const response = await axios.put(
        `http://localhost:8081/educations/${educationId}`,
        educationData
    );

    return response.data;
};


export const deleteEducation = async (educationId) => {
    const response = await axios.delete(
        `http://localhost:8081/educations/${educationId}`
    );

    return response.data;
};


// =========================================================
// PROJECT
// =========================================================

export const addProject = async (
    studentId,
    projectData
) => {
    const response = await axios.post(
        `${API_URL}/${studentId}/projects`,
        projectData
    );

    return response.data;
};


export const getProjects = async (studentId) => {
    const response = await axios.get(
        `${API_URL}/${studentId}/projects`
    );

    return response.data;
};


export const updateProject = async (
    projectId,
    projectData
) => {
    const response = await axios.put(
        `http://localhost:8081/projects/${projectId}`,
        projectData
    );

    return response.data;
};


export const deleteProject = async (projectId) => {
    const response = await axios.delete(
        `http://localhost:8081/projects/${projectId}`
    );

    return response.data;
};


// =========================================================
// CERTIFICATION
// =========================================================

export const addCertification = async (
    studentId,
    certificationData
) => {
    const response = await axios.post(
        `${API_URL}/${studentId}/certifications`,
        certificationData
    );

    return response.data;
};


export const getCertifications = async (studentId) => {
    const response = await axios.get(
        `${API_URL}/${studentId}/certifications`
    );

    return response.data;
};


export const updateCertification = async (
    certificationId,
    certificationData
) => {
    const response = await axios.put(
        `http://localhost:8081/certifications/${certificationId}`,
        certificationData
    );

    return response.data;
};


export const deleteCertification = async (
    certificationId
) => {
    const response = await axios.delete(
        `http://localhost:8081/certifications/${certificationId}`
    );

    return response.data;
};


// =========================================================
// EXPERIENCE
// =========================================================

export const addExperience = async (
    studentId,
    experienceData
) => {
    const response = await axios.post(
        `${API_URL}/${studentId}/experiences`,
        experienceData
    );

    return response.data;
};


export const getExperiences = async (studentId) => {
    const response = await axios.get(
        `${API_URL}/${studentId}/experiences`
    );

    return response.data;
};


export const updateExperience = async (
    experienceId,
    experienceData
) => {
    const response = await axios.put(
        `http://localhost:8081/experiences/${experienceId}`,
        experienceData
    );

    return response.data;
};


export const deleteExperience = async (
    experienceId
) => {
    const response = await axios.delete(
        `http://localhost:8081/experiences/${experienceId}`
    );

    return response.data;
};