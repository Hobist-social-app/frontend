<script setup lang="ts">
import '@/design/style2.css'
import {useAuthStore} from "@/stores/auth";

const auth=useAuthStore()
</script>

<template>
  <nav id="navbar" aria-label="Main navigation">
    <ul class="navTable">
      <li><a href="/forYou">For you</a></li>
      <li><a href="/searchPage">Search</a></li>
      <li><a href="/chat/friendList">Chat</a></li>
      <li><a href="/notifications">Alerts</a></li>
      <li><RouterLink to="/">Home</RouterLink></li>
      <li><a href="/settings">Settings</a></li>
      <li><a href="/post/newPost">New post</a></li>
      <li><button type="button" @click="auth.logout()">Log out</button></li>
    </ul>
  </nav>
</template>
