import { defineStore } from 'pinia';
import { login, logout, getUser } from '@/api/auth';

export const useUserStore = defineStore('user', {
    state: () => ({
        user: null,
        accessToken: null, // JWT access token 存在記憶體
    }),
    actions: {
        setUser(userData) {
            this.user = userData;
        },
        setAccessToken(token) {
            this.accessToken = token;
        },
        clearAuth() {
            this.user = null;
            this.accessToken = null;
        },
    },
});