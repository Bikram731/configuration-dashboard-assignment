import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:8080/api/configurations',
  headers: { 'Content-Type': 'application/json' },
});

export const fetchConfiguration = async (id) => {
  try {
    const response = await apiClient.get(`/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to fetch configuration';
  }
};

export const updateRemark = async (id, remark) => {
  try {
    const response = await apiClient.put(`/${id}`, { remark });
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to update remark';
  }
};

export default apiClient;