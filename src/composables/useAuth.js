import api from '@/api/axios';
import { useUserStore } from '@/stores/user';
import api from '@/api/axios';
import { login, logout, refreshToken, getUser } from '@/api/auth';
import router from '@/router';

export function useAuth() {
    const userStore = useUserStore();

    async function handleLogin(email, password) {
        try {
            const response = await login({ email, password });
            const { user, accessToken } = response.data;
            userStore.setUser(user);
            userStore.setAccessToken(accessToken);
            // 登入成功後導向首頁
            router.push('/');
        }
        catch (error) {
            console.error('Login failed:', error);
            throw error;
        }
    }

    async function handleLogout() {
        try {
            await logout() // 會清 server-side refresh token 並清 cookie
        } catch (error) {
            console.error('Logout request failed:', error);
        } finally {
            userStore.clearAuth();
            router.push({ name: 'Login' });
        }
    }
    return {
        handleLogin,
        handleLogout,
        user: userStore.user,
    };
}