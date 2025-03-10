import axiosRoot from 'axios';

import { JWT_TOKEN_KEY } from '../contexts/Auth.context';
//later in .env doen ofzo
const baseUrl = 'http://localhost:9000/api';

export const axios = axiosRoot.create({
  baseURL: baseUrl,
});
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem(JWT_TOKEN_KEY);

  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }

  return config;
});

export async function getAll(url) {
  try {
    const { data } = await axios.get(`${baseUrl}/${url}`);
    return data;
  } catch (error) {
    console.error('Error fetching data from:', url, error);
    throw error;
  }
}
export const getById = async (url) => {
  const { data } = await axios.get(`${baseUrl}/${url}`);
  return data;
};

export const post = async (url, { arg }) => {
  try {
    const { data } = await axios.post(`${baseUrl}/${url}`, arg);
    console.log(data);
    return data;
  } catch (error) {
    console.error('Error posting data to:', url, error.response?.data || error.message);
    throw error;
  }
};
export const updateById = async (url, { arg: body }) => {
  const { id, ...values } = body;
  await axios.put(`${baseUrl}/${url}`, values);  
};

