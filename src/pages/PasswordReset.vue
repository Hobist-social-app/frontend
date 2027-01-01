<script setup lang="ts">
import {ref} from 'vue'
import axios from 'axios'
import { useRoute } from 'vue-router'
import { URL } from '@/api/config'
import type { PasswordResetConfirmationDto } from '@/dto/authenticationDto/passwordResetConfirmationDto'
import {router} from "@/router";

const route = useRoute()
const password = ref('')
const confirmPassword = ref('')
const errorMessage = ref('')

async function handleSubmit() {
  errorMessage.value = ''

  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Password and confirm password must match.'
    return
  }

  const token = route.query.token
  if (typeof token !== 'string' || !token.trim()) {
    errorMessage.value = 'Open the password reset link in your email.'
    return
  }

  const request: PasswordResetConfirmationDto = { token, newPassword: password.value }
  await axios.post<void>(`${URL}/password-reset/reset`, request)
  await router.push('/')
}
</script>

<template>
  <div id="outer-box">
    <form @submit.prevent="handleSubmit">
      <h2 class="heading">Reset your password</h2>

      <div v-if="errorMessage" class="error-message" role="alert">
        <span>{{ errorMessage }}</span>
      </div>

      <label for="new-password">New password</label>
      <input id="new-password" v-model="password" type="password"
             class="input-controll" placeholder="Your new password"
             autocomplete="new-password" minlength="8"
             pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}"
             title="Use at least 8 characters, including an uppercase letter, a lowercase letter, and a digit."
             required/>

      <label for="confirm-password">Confirm password</label>
      <input id="confirm-password" v-model="confirmPassword" type="password"
             class="input-controll" placeholder="Confirm your new password"
             autocomplete="new-password" required/>

      <input type="submit" class="button" value="RESET PASSWORD">
    </form>
  </div>
</template>

<style scoped>

</style>
