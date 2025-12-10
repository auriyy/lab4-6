<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <div class="max-w-4xl mx-auto">
      <nav class="p-4 rounded-b-lg shadow-md flex justify-center space-x-8">
        <RouterLink to="/" class="text-gray-800 hover:text-gray-600 font-medium">Home</RouterLink>
        <RouterLink to="/about" class="text-gray-800 hover:text-gray-600 font-medium">About</RouterLink>
        <RouterLink to="/contact" class="text-gray-800 hover:text-gray-600 font-medium">Contact</RouterLink>
        <RouterLink to="/dating" class="text-gray-800 hover:text-gray-600 font-medium">Dating</RouterLink>
      </nav>
    </div>
  </header>

  <main class="max-w-4xl mx-auto mt-5">
    <RouterView />
  </main>
</template>
