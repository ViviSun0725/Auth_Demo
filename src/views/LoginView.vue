<script setup>
import { ref } from 'vue';
import { useAuth } from '@/composables/useAuth';

const { handleLogin } = useAuth();

const form = ref({
  email: '',
  password: ''
});

async function submit() {
  await handleLogin(form.value);
}
</script>

<template>
  <div>
    <h1>登入</h1>

    <input v-model="form.email" placeholder="Email">
    <input v-model="form.password" placeholder="Password" type="password">

    <button @click="submit">登入</button>
  </div>
</template>