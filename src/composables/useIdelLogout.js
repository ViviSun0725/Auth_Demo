import { onMounted, onBeforeUnmount } from "vue";
import { useAuth } from "@/composables/useAuth";

const DEFAULT_TIMEOUT = 15 * 60 * 1000; // 15 minutes in ms

export function useIdleLogout(timeout = DEFAULT_TIMEOUT) {
    const { logout } = useAuth();
    let timer = null;

    const events = ["mousemove", "mousedown", "keydown", "click", "scroll", "touchstart"];

    async function resetTimer() {
        if (timer) {
            clearTimeout(timer);
        }
        timer = setTimeout( async () => {
            await logout();
        }, timeout);
    }

    function setup() {
        events.forEach(event => {
            window.addEventListener(event, resetTimer);
        });
        resetTimer();
    }

    function teardown() {
        if (timer) {
            clearTimeout(timer);
        }
        events.forEach(event => {
            window.removeEventListener(event, resetTimer);
        });
    }

    onMounted(() => {
        setup();
    });

    onBeforeUnmount(() => {
        teardown();
    });
}