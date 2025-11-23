import { createApp, watch } from 'vue';
import { createPinia } from 'pinia';
import './style.css'
import App from './App.vue'
import router from './router/index.js'
import { useIdleLogout } from '@/composables/useIdelLogout';
import { useUserStore } from '@/stores/user';

const app = createApp(App);
const pinia = createPinia();
app.use(pinia);
app.use(router);

app.mount('#app');


const userStore = useUserStore();
watch(
    () => userStore.accessToken,
    (token) => {
        if (token) {
            useIdleLogout();
        }
    }
);
