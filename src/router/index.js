
import { createRouter, createWebHistory } from 'vue-router';
import Login from '@/views/Login.vue';

export const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            name: 'Root',
            path: '/',
            redirect: { name: 'Login' },
        },
        {
            name: 'Login',
            path: '/login',
            component: Login,
        },
    ],
});
