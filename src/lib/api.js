import useAuthStore from '@/store/authStore';

const API_BASE_URL = 'http://127.0.0.1:8000/api'; 

const api = async (url, options = {}) => {
  const { accessToken } = useAuthStore.getState();
  
  const requestUrl = `${API_BASE_URL}${url}`;

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  }

  const response = await fetch(requestUrl, {
    ...options,
    headers,
  });

  if (!response.ok) {
    try {
      const errorData = await response.json();
      throw new Error(errorData.detail || errorData.password || errorData.email || 'Что-то пошло не так');
    } catch (e) {
      throw new Error(`Ошибка сети: ${response.status} ${response.statusText}`);
    }
  }
  
  if (response.status === 204 || response.status === 205) {
      return null;
  }

  return response.json();
};

export default api;