<script setup lang="ts">
import { ref } from 'vue'
import axios, { isAxiosError } from 'axios'
import { useRoute } from 'vue-router'
import type { EmailVerificationRequestDto } from '@/dto/authenticationDto/emailVerificationRequestDto'
import {URL} from "@/api/config";

const verified = ref(false)
const route = useRoute()
const errorMessage = ref('')
const submitting = ref(false)


async function verifyEmail() {
  if (submitting.value) return
  const token = route.query.token
  if (typeof token !== 'string' || !token.trim()) {
    errorMessage.value = 'Open the verification link in your email.'
    return
  }
  errorMessage.value = ''
  submitting.value = true
  try {

    const request: EmailVerificationRequestDto = { token }
    await axios.post<void>(`${URL}/email-verification`, request)
    verified.value = true

  } catch (error) {
    errorMessage.value = isAxiosError(error) && error.response?.status === 500
      ? 'Server error'
      : 'Unable to verify your email. Please try again.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <main class="flex min-h-screen items-center justify-center px-4 py-12">
    <section class="w-full max-w-md px-8 py-10 text-center">
      <template v-if="verified">
        <div class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <svg class="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m5 12 4 4L19 6" />
          </svg>
        </div>
        <h1 class="text-2xl font-semibold tracking-tight text-white">Email verified</h1>
        <p class="mt-3 text-sm leading-6 text-slate-300">Your email address has been verified successfully. You can now sign in to your account.</p>
      </template>
      <template v-else>
        <h1 class="text-2xl font-semibold tracking-tight text-white">Verify your email</h1>
        <p class="mt-3 text-sm leading-6 text-slate-300">Press the button below to confirm your email address.</p>
        <p v-if="errorMessage" role="alert" class="mt-3 text-sm text-red-300">{{ errorMessage }}</p>
        <button type="button" :disabled="submitting" class="mt-8 w-full rounded-lg bg-emerald-700 px-5 py-3 text-sm font-medium text-white hover:bg-emerald-600" @click="verifyEmail">
          Verify email
        </button>
      </template>
    </section>
  </main>
</template>
