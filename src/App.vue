<script setup>
import { useUserStore } from '@/stores/user';
import { useIdleLogout } from '@/composables/useIdleLogout';
const userStore = useUserStore();

// 只有當 userLogin 時才啟用 idle logout
if (userStore.accessToken) {
  useIdleLogout(); // 預設 15 分鐘
}
</script>

<template>
  <router-view />
</template>
