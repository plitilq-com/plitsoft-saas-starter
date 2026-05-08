<script setup lang="ts">
const supabase = useSupabaseClient();
const email = ref("");
async function send() { await supabase.auth.signInWithOtp({ email: email.value }); }
</script>
<template>
  <form @submit.prevent="send" class="max-w-sm mx-auto p-8 space-y-3">
    <UInput v-model="email" type="email" required />
    <UButton type="submit" block>Sign in</UButton>
  </form>
</template>
