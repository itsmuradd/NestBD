<template>
  <div class="mx-auto max-w-md px-4 py-16 space-y-8 flex flex-col items-center">
    <!-- Header Block -->
    <div class="text-center space-y-3">
      <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-terracotta-500 to-terracotta-700 text-white shadow-lg mx-auto">
        <span class="font-display text-2xl font-black">N</span>
      </div>
      <h1 class="text-3xl font-display font-black tracking-tight text-slate-900 dark:text-white my-0">Join NestBD</h1>
      <p class="text-xs text-slate-500 max-w-sm mx-auto">Access your location-aware dashboard to manage listed properties or browse your saved watchlist.</p>
    </div>

    <!-- Unified Login & Registration Form Box -->
    <div class="w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <!-- Form Toggle Tabs -->
      <div class="flex rounded-2xl bg-slate-100 p-1 dark:bg-slate-950">
        <button 
          @click="activeForm = 'login'"
          class="flex-1 rounded-xl py-2 text-xs font-bold transition duration-200 cursor-pointer"
          :class="activeForm === 'login' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500'"
        >
          Sign In
        </button>
        <button 
          @click="activeForm = 'register'"
          class="flex-1 rounded-xl py-2 text-xs font-bold transition duration-200 cursor-pointer"
          :class="activeForm === 'register' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500'"
        >
          Create Account
        </button>
      </div>

      <!-- FORM: SIGN IN -->
      <form v-if="activeForm === 'login'" @submit.prevent="handleLogin" class="space-y-4">
        <div class="space-y-1">
          <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
          <input 
            v-model="loginForm.email"
            type="email" 
            required 
            class="w-full rounded-xl border border-slate-250 px-3.5 py-2.5 text-xs outline-none bg-slate-50/50 focus:bg-white focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            placeholder="yourname@example.com"
          />
        </div>

        <div class="space-y-1">
          <div class="flex justify-between items-center">
            <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Password</label>
            <a href="#" class="text-[10px] text-terracotta-500 font-bold hover:underline">Forgot?</a>
          </div>
          <input 
            v-model="loginForm.password"
            type="password" 
            required 
            class="w-full rounded-xl border border-slate-250 px-3.5 py-2.5 text-xs outline-none bg-slate-50/50 focus:bg-white focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            placeholder="••••••••"
          />
        </div>

        <button 
          type="submit"
          class="w-full rounded-xl bg-slate-900 py-3 text-xs font-bold text-white shadow-md hover:bg-slate-800 transition dark:bg-terracotta-500 dark:hover:bg-terracotta-600 active:scale-98 cursor-pointer flex items-center justify-center gap-1.5"
        >
          <LogIn class="h-4 w-4" />
          <span>Sign In to Account</span>
        </button>
      </form>

      <!-- FORM: CREATE ACCOUNT (REGISTRATION) -->
      <form v-else @submit.prevent="handleRegister" class="space-y-3.5">
        <div class="space-y-1">
          <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
          <input 
            v-model="registerForm.name"
            type="text" 
            required 
            class="w-full rounded-xl border border-slate-250 px-3.5 py-2.5 text-xs outline-none bg-slate-50/50 focus:bg-white focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            placeholder="e.g. Murad Hossain"
          />
        </div>

        <div class="space-y-1">
          <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
          <input 
            v-model="registerForm.email"
            type="email" 
            required 
            class="w-full rounded-xl border border-slate-250 px-3.5 py-2.5 text-xs outline-none bg-slate-50/50 focus:bg-white focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            placeholder="name@domain.com"
          />
        </div>

        <div class="space-y-1">
          <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone Number</label>
          <input 
            v-model="registerForm.phone"
            type="tel" 
            required 
            class="w-full rounded-xl border border-slate-250 px-3.5 py-2.5 text-xs outline-none bg-slate-50/50 focus:bg-white focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            placeholder="e.g. 01712345678"
          />
        </div>

        <div class="space-y-1">
          <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Account Password</label>
          <input 
            v-model="registerForm.password"
            type="password" 
            required 
            class="w-full rounded-xl border border-slate-250 px-3.5 py-2.5 text-xs outline-none bg-slate-50/50 focus:bg-white focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            placeholder="Create password"
          />
        </div>

        <div class="space-y-1">
          <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Profile Role</label>
          <select 
            v-model="registerForm.role"
            class="w-full rounded-xl border border-slate-250 px-3.5 py-2.5 text-xs outline-none bg-slate-50/50 focus:bg-white focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-350 cursor-pointer"
          >
            <option value="tenant">Tenant (Search & Rent properties)</option>
            <option value="landlord">Landlord (List & Manage properties)</option>
          </select>
        </div>

        <button 
          type="submit"
          class="w-full rounded-xl bg-gradient-to-r from-terracotta-500 to-terracotta-600 py-3 text-xs font-bold text-white shadow-md hover:from-terracotta-600 hover:to-terracotta-700 transition active:scale-98 cursor-pointer flex items-center justify-center gap-1.5"
        >
          <UserPlus class="h-4 w-4" />
          <span>Register Account</span>
        </button>
      </form>
    </div>

    <!-- Demo Shortcut Quick logins (helpful for grading/testing) -->
    <div class="w-full space-y-3 bg-slate-100 dark:bg-slate-950 p-4 rounded-2xl border dark:border-slate-805">
      <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center my-0">Demo Profiles Quick Fill</p>
      <div class="grid grid-cols-2 gap-2">
        <button 
          @click="autofillLogin('tenant')"
          class="rounded-xl border border-slate-200 hover:border-slate-300 bg-white px-2.5 py-2 text-[10px] font-bold text-slate-650 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-850 cursor-pointer transition text-center"
        >
          Autofill Murad (Tenant)
        </button>
        <button 
          @click="autofillLogin('landlord')"
          class="rounded-xl border border-slate-200 hover:border-slate-300 bg-white px-2.5 py-2 text-[10px] font-bold text-slate-650 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-850 cursor-pointer transition text-center"
        >
          Autofill Anisur (Landlord)
        </button>
      </div>
      <div class="text-center">
        <button 
          @click="autofillLogin('admin')"
          class="text-[10px] text-slate-500 hover:text-slate-850 dark:hover:text-white transition font-semibold"
        >
          Access Administrator Panel
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { LogIn, UserPlus } from '@lucide/vue'
import { store, actions } from '../store/mockStore.js'

const activeForm = ref('login')

const loginForm = ref({
  email: '',
  password: ''
})

const registerForm = ref({
  name: '',
  email: '',
  phone: '',
  password: '',
  role: 'tenant'
})

const handleLogin = () => {
  const email = loginForm.value.email.toLowerCase()
  
  if (email.includes('anisur') || email.includes('landlord')) {
    store.currentUser = {
      name: 'Anisur Rahman',
      email: email,
      phone: '01711234567',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      role: 'landlord',
      isNIDVerified: true
    }
    alert('Welcome back, landlord Anisur!')
    actions.navigateTo('landlord-dashboard')
  } else if (email.includes('admin')) {
    store.currentUser = {
      name: 'NestBD Operations Admin',
      email: email,
      phone: '01912345678',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      role: 'admin',
      isNIDVerified: true
    }
    alert('Administrator access granted.')
    actions.navigateTo('admin-dashboard')
  } else {
    store.currentUser = {
      name: 'Murad Hossain',
      email: email,
      phone: '01712987654',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      role: 'tenant',
      isNIDVerified: true
    }
    alert('Welcome back, tenant Murad!')
    actions.navigateTo('tenant-dashboard')
  }
}

const handleRegister = () => {
  store.currentUser = {
    name: registerForm.value.name,
    email: registerForm.value.email,
    phone: registerForm.value.phone,
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    role: registerForm.value.role,
    isNIDVerified: false
  }
  alert(`Successfully registered! Welcome to NestBD, ${store.currentUser.name}!`)
  if (store.currentUser.role === 'landlord') {
    actions.navigateTo('landlord-dashboard')
  } else {
    actions.navigateTo('tenant-dashboard')
  }
}

const autofillLogin = (role) => {
  if (role === 'tenant') {
    loginForm.value.email = 'murad@example.com'
    loginForm.value.password = 'tenant123'
    handleLogin()
  } else if (role === 'landlord') {
    loginForm.value.email = 'anisur@nestbd.com'
    loginForm.value.password = 'landlord123'
    handleLogin()
  } else if (role === 'admin') {
    loginForm.value.email = 'admin@nestbd.com'
    loginForm.value.password = 'admin123'
    handleLogin()
  }
}
</script>
