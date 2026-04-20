import axios from "axios";

// this is the base url
const Api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

// this is the Request Interceptor
Api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

//this is the Response Interceptor (Great for handling global errors like 401)
Api.interceptors.response.use(
  (response) => response,
  (error) => {
   const status = error.response?.status;

    // 🔥 401 → not logged in
    if (status === 401 && window.location.pathname !== "/login") {
      window.location.href = "/login";
    }

    // 🔥 NEW: 403 → blocked user
    if (status === 403) {
      alert("Your account has been blocked by admin ❌");
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default Api;