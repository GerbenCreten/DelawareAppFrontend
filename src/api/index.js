// src/api/index.js
export const post = async (url, { arg }) => {
    const { data } = await axios.post(`${baseUrl}/${url}`, arg);
  
    return data;
  };
  