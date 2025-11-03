<template>
  <div>
    <h1>Users</h1>
    <p>This is the users page</p>
    <button @click="throwError">Throw Test Error</button>
  </div>
</template>

<script setup lang="ts">
const throwError = () => {
  throw new Error('Test error from users page');
};
</script>

