import api from '@/api/axios';

export  function login(data) {
    return api.post('/auth/login', data);
}

export function logout() {
    return api.post('/auth/logout');
}

export function refreshToken() {
    return api.post('/auth/refresh');
}

export function getUser() {
    return api.get('/auth/me');
}