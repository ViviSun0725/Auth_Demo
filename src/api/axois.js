import axios from "axios";
import { useUserStore } from "@/stores/user";
import router from "@/router";

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000",
    withCredentials: true, // 讓 cookie（refreshToken）能被傳送
});

// request: 加上 access token
apiClient.interceptors.request.use((config => {
    const userStore = useUserStore();
    const token = userStore.accessToken;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}));

// response: 若 access token 過期（401），自動嘗試 refresh
let isRefreshing = false;
let refreshQueue = []; [{ resolve: Function, reject: Function }]

function processQueue(error, token = null) {
    refreshQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });
    refreshQueue = [];
}

apiClient.interceptors.response.use((response => {
    return response;
}, async (error) => {
    const originalRequest = error.config;
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
        // 嘗試 use refresh endpoint
        if (isRefreshing) {
            // queue subsequent requests
            return new Promise((resolve, reject) => {
                refreshQueue.push({ resolve, reject });
            }).then(token => {
                originalRequest.headers.Authorization = `Bearer ${token}`;
                return apiClient(originalRequest);
            });
        }

        originalRequest._retry = true;
        isRefreshing = true;
        try {
            const res = await apiClient.post("/auth/refresh");  // cookie 含 refresh token
            const newAccessToken = res.data.accessToken;
            const userStore = useUserStore();
            userStore.setAccessToken(newAccessToken);

            processQueue(null, newAccessToken);
            isRefreshing = false;

            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            return apiClient(originalRequest);
        } catch (err) {
            processQueue(err, null);
            isRefreshing = false;
            // refresh 失敗 -> 導到登入
            const userStore = useUserStore();
            userStore.clearAuth();
            router.push({ name: "Login" });
            return Promise.reject(err);
        }
    }
    return Promise.reject(error);
}));

export default apiClient;