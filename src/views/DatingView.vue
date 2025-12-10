<template>
  <div class="p-5 flex justify-center min-h-screen items-center">
    <div
      v-for="(screen, index) in screens"
      :key="index"
      v-show="currentIndex === index"
      class="w-[360px] h-[640px] rounded-[20px] p-5 flex flex-col items-center"
      :class="screen.bgClass"
    >
      <img v-if="!screen.isLast" :src="screen.img" class="w-[240px] mt-5" />
      <h2
        v-if="!screen.isLast"
        class="mt-[30px] mb-[15px] bg-[#ff6a63] text-white px-[22px] py-[12px] rounded-lg text-[16px] tracking-[1px] uppercase"
      >
        {{ screen.title }}
      </h2>

      <p
        v-if="!screen.isLast"
        class="w-[90%] mt-2.5 text-[13px] text-left leading-[1.4] text-[#555]"
      >
        {{ screen.text }}
      </p>

      <div v-if="!screen.isLast" class="mt-auto flex justify-between w-full">
        <div
          class="bg-white text-[#555] px-4 py-2.5 rounded-md text-[12px] cursor-pointer"
          @click="skip"
        >
          SKIP
        </div>

        <div class="flex items-center gap-1.5">
          <div
            v-for="(dot, i) in screens.length - 1"
            :key="i"
            :class="['w-2 h-2 rounded-full', currentIndex === i ? 'bg-[#ff6a63]' : 'bg-[#ccc]']"
          ></div>
        </div>

        <div
          class="bg-[#ff6a63] text-white px-[22px] py-2.5 rounded-md text-[12px] cursor-pointer"
          @click="next"
        >
          NEXT
        </div>
      </div>

      <div v-if="screen.isLast" class="flex flex-col items-center text-white w-full">
        <div
          class="w-[120px] h-[120px] bg-[#dff3ff] rounded-[20px] flex items-center justify-center mt-5"
        >
          <img :src="screen.img" class="w-[80px] h-[80px] rounded-full object-cover" />
        </div>

        <div
          class="mt-4 text-[36px] font-extrabold tracking-[3px] text-center font-['Arial_Rounded_MT','Comic_Sans_MS',sans-serif]"
        >
          {{ screen.title }}
        </div>

        <div class="mt-[25px] flex w-full justify-between gap-[15px]">
          <div class="px-[42px] py-[10px] rounded-lg bg-white text-[#f8857f] font-bold cursor-pointer">
            LOGIN
          </div>
          <div class="px-[42px] py-[10px] rounded-lg bg-[#f8857f] text-white font-bold cursor-pointer">
            REGISTER
          </div>
        </div>

        <input
          v-model="form.username"
          class="w-full py-3 rounded-lg border-none mt-[15px] text-center text-black bg-white"
          placeholder="user name"
        />
        <span class="text-red-500 text-[12px]" v-if="errors.username">{{ errors.username }}</span>

        <input
          v-model="form.password"
          type="password"
          class="w-full py-3 rounded-lg border-none mt-[15px] text-center text-black bg-white"
          placeholder="password"
        />
        <span class="text-red-500 text-[12px]" v-if="errors.password">{{ errors.password }}</span>

        <input
          v-model="form.email"
          type="email"
          class="w-full py-3 rounded-lg border-none mt-[15px] text-center text-black bg-white"
          placeholder="email"
        />
        <span class="text-red-500 text-[12px]" v-if="errors.email">{{ errors.email }}</span>

        <div class="w-full text-right text-[12px] mt-1 cursor-pointer">
          FORGOT PASSWORD?
        </div>

        <div
          class="w-full py-3 rounded-lg bg-white text-[#ff6a63] font-bold text-center mt-5 cursor-pointer"
          @click="submitForm"
        >
          REGISTER
        </div>

        <div class="mt-2 text-[12px] text-center">
          ALREADY HAVE AN ACCOUNT?
          <span class="underline cursor-pointer">LOGIN</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

import img1 from '@/assets/img/img1.jpg'
import img2 from '@/assets/img/img2.jpg'
import img3 from '@/assets/img/img3.jpg'
import img4 from '@/assets/img/img4.jpg'

const currentIndex = ref(0)

const screens = [
  { img: img1, title: 'MEET NEW PEOPLE', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', isLast: false, bgClass: 'bg-white' },
  { img: img2, title: 'CHAT WITH EASE', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', isLast: false, bgClass: 'bg-white' },
  { img: img3, title: 'FIND YOUR MATCH', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', isLast: false, bgClass: 'bg-white' },
  { img: img4, title: 'FATED', text: '', isLast: true, bgClass: 'bg-[#ff6a63]' }
]

const next = () => { if (currentIndex.value < screens.length - 1) currentIndex.value++ }
const skip = () => { currentIndex.value = screens.length - 1 }

const form = reactive({ username: '', password: '', email: '' })
const errors = reactive({ username: '', password: '', email: '' })

const submitForm = () => {
  errors.username = ''
  errors.password = ''
  errors.email = ''

  let valid = true

  if (!form.username) { errors.username = 'Username is required'; valid = false }
  if (!form.password) { errors.password = 'Password is required'; valid = false }
  if (!form.email) { errors.email = 'Email is required'; valid = false }
  else if (!/^[\w.-]+@gmail\.com$/.test(form.email)) {
  errors.email = 'Email must be a valid @gmail.com address';
  valid = false;
}


  if (valid) {
    console.log('Form data:', { ...form })
    alert('Дані успішно надіслані! Перевір консоль.')
  }
}
</script>
