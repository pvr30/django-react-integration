import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getAuth = () => {
  return JSON.parse(localStorage.getItem("auth")) || {};
};

export const setAuth = (authData) => {
  localStorage.setItem("auth", JSON.stringify(authData));
};

export const clearAuth = () => {
  localStorage.removeItem("auth");
};

// request interceptor
api.interceptors.request.use(
  (config) => {
    const auth = getAuth();
    if (auth?.access) {
      config.headers.Authorization = `Bearer ${auth.access}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const auth = getAuth();
        if (!auth?.refresh) throw new Error("No refresh token");

        // Call refresh endpoint
        const res = await axios.post(
          `${import.meta.env.VITE_API_BASE_URL}/api/token/refresh/`,
          { refresh: auth.refresh },
          { headers: { "Content-Type": "application/json" } }
        );

        const newAccess = res.data.access;

        // Update localStorage
        setAuth({ ...auth, access: newAccess });

        // Update original request headers
        originalRequest.headers.Authorization = `Bearer ${newAccess}`;

        // Retry original request
        return api(originalRequest);
      } catch (err) {
        console.log("Refresh token expired or invalid", err);
        clearAuth();
        window.location.href = "/login"; // redirect to login
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);
export default api;
