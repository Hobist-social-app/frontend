<script setup lang="ts">
import {ref} from 'vue'
import axios from 'axios'
import { URL } from '@/api/config'
import type { PasswordRecoveryRequestDto } from '@/dto/authenticationDto/passwordRecoveryRequestDto'

const email = ref('')
const requestSent = ref(false)

const errorMessage = ref('')

async function handleSubmit(){
  errorMessage.value = ''
  try{
    const request: PasswordRecoveryRequestDto = { email: email.value }
    await axios.post<void>(`${URL}/password-reset/request`, request)
    requestSent.value = true
  }
  catch(error){
    if (!axios.isAxiosError(error)) throw error
    console.error('error occurred: ',error.message);
    if (error.response?.status === 404) {
      errorMessage.value = 'No account was found with that email address.'
    } else if(error.response?.status>= 500 && error.response?.status< 600)
      errorMessage.value="Server error: "+error.response.data+ " please try again latter."
  }
}

</script>

<template>
  <div id="outer-box">

    <div v-if="requestSent" role="status" class="text-center">
      <h2 class="heading">Check your email</h2>
      <p>Follow the link in your email to reset your password.</p>
    </div>
    <form v-else @submit.prevent="handleSubmit" autocomplete="off">
      <h2 class="heading">We will send recovery link to your mail</h2>

      <div v-if="errorMessage" class="error-message" role="alert">
        <span> {{errorMessage}}</span>
      </div>

      <label>Email</label>
      <input type="email" v-model="email" class="input-controll" placeholder="Your email address" required/>

      <input type="submit" class="button" value="SEND">

    </form>

  </div>
</template>
<style scoped>

</style>
