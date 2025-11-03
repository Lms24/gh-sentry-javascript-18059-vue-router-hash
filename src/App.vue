<template>
  <div>
    <h1>Main Page</h1>
    <p>
      <router-link to="/users">Go to Users</router-link>
    </p>
    <p>
      <router-link to="/users/123">Go to User 123</router-link>
    </p>
    <button @click="throwError">Throw Test Error</button>
    <router-view></router-view>
  </div>
</template>

<script setup lang="ts">
const throwError = () => {
  throw new Error('Test error from main page');
};
</script>
