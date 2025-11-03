<template>
  <div>
    <h1>User Detail</h1>
    <p>User ID: {{ $route.params.id }}</p>
    <button @click="throwError">Throw Test Error</button>
  </div>
</template>

<script setup lang="ts">
const throwError = () => {
  throw new Error('Test error from user detail page');
};
</script>

