import api from "../Api/axiosConfig";


export const registerPatient = async (patientData) => {
  try {
    const response = await api.post('/docter/create_Patient', patientData);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Registration failed. Please try again.";
  }
};


export const loginPatient = async (credentials) => {
  try {
    const response = await api.post('/Patient/login', credentials);
    
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Login failed. Check your credentials.";
  }
};


export const logoutPatient = () => {
  localStorage.removeItem('token');
  window.location.href = '/login';
};
