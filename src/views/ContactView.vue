<script setup lang="ts">
import UserCard from '@/components/UserCard.vue';
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center p-5">
    <h1 class="text-2xl font-bold mb-4 text-center">Сторінка контактів</h1>
    <p class="mb-6 text-center">Це наша нова сторінка контактів!</p>

    <div class="flex flex-col lg:flex-row items-center justify-center gap-6">
      <UserCard username="Student_1" :isActive="true" />
      <UserCard username="Student_2" :isActive="false" />
    </div>
  </div>
</template>
