<script setup lang="ts">
import Navbar from '@/components/Navbar.vue'
import type { PostResponseDto } from '@/dto/postDto/postResponseDto'

defineProps<{ post?: PostResponseDto }>()
</script>

<template>
  <Navbar />
  <main class="home-content">
    <article v-if="post" id="outer-box" class="w-full">
      <RouterLink :to="`/post/${post.id}`">
        <time class="text-sm opacity-75">{{ new Date(post.createdAt).toLocaleDateString('hr-HR') }}</time>
        <img v-if="post.rawImage" :src="`/media/${post.userId}/${post.rawImage}`" alt="Post image" class="my-4 w-full rounded-lg">
        <p>{{ post.message }}</p>
        <span class="text-sm opacity-75">{{ post.likeNumber }} likes</span>
      </RouterLink>
    </article>
    <section v-else id="outer-box" class="w-full text-center">
      <h1 class="heading">That’s all, folks (for now)</h1>
      <p class="text-sm leading-relaxed text-[#a6b4ad]">
        Current features: sign up, log in, email verification, and password reset.
      </p>
    </section>
  </main>
</template>

<style scoped>
.home-content {
  display: grid;
  place-items: center;
  min-height: calc(100dvh - 80px);
  margin-left: 5rem;
}

@media (max-width: 640px) {
  .home-content {
    margin-left: 0;
    padding-bottom: 4.5rem;
  }
}

@media (max-width: 540px) {
  .home-content {
    min-height: calc(100dvh - 48px);
  }
}
</style>
