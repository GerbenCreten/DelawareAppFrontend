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
  const { data } = await axios.get(`${baseUrl}/${url}`); 

  return data.items;
}

export const post = async (url, { arg }) => {
    const { data } = await axios.post(`${baseUrl}/${url}`, arg);
    console.log(data);
    return data;
  };
  