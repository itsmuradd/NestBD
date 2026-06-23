<template>
  <div class="mx-auto max-w-4xl px-4 py-12 space-y-12">
    <!-- Header Section -->
    <div class="text-center space-y-3">
      <h1 class="text-3xl font-display font-black tracking-tight text-slate-900 dark:text-white my-0">Contact Our Operations Team</h1>
      <p class="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">NestBD is backed by a dedicated team of operations and security experts. Get in touch with us directly.</p>
    </div>

    <!-- Admin Team Profiles Grid -->
    <div class="space-y-6">
      <h3 class="font-display font-extrabold text-slate-850 dark:text-slate-100 text-lg border-b pb-3 dark:border-slate-800">Meet Our Admin Team</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          v-for="member in team" 
          :key="member.name"
          class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm text-center space-y-3 dark:border-slate-800 dark:bg-slate-900"
        >
          <img :src="member.photo" class="h-20 w-20 rounded-full mx-auto object-cover border border-slate-100 dark:border-slate-800" :alt="member.name" />
          <div>
            <h4 class="font-bold text-sm text-slate-850 dark:text-white my-0">{{ member.name }}</h4>
            <span class="inline-block rounded bg-terracotta-50 px-2 py-0.5 text-[9px] font-bold text-terracotta-600 dark:bg-terracotta-950/40 dark:text-terracotta-400 mt-1 uppercase">{{ member.role }}</span>
          </div>
          <p class="text-[10px] text-slate-500 dark:text-slate-450 leading-relaxed">{{ member.bio }}</p>
        </div>
      </div>
    </div>

    <!-- Contact Info & Message Send Split -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
      <!-- Left side: Contact Info Details -->
      <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
        <h3 class="font-display font-extrabold text-slate-850 dark:text-slate-100 text-base my-0">Office & Support Info</h3>
        
        <div class="space-y-4 text-xs">
          <!-- Address -->
          <div class="flex gap-3">
            <div class="h-8 w-8 rounded-lg bg-terracotta-50 text-terracotta-600 flex items-center justify-center dark:bg-terracotta-950/40 dark:text-terracotta-400 shrink-0">
              <MapPin class="h-4.5 w-4.5" />
            </div>
            <div>
              <p class="font-bold text-slate-800 dark:text-slate-200">Headquarters</p>
              <p class="text-slate-500 dark:text-slate-400 mt-0.5">Level 12, Terracotta Tower, Gulshan-2, Dhaka, Bangladesh</p>
            </div>
          </div>

          <!-- Hotline -->
          <div class="flex gap-3">
            <div class="h-8 w-8 rounded-lg bg-terracotta-50 text-terracotta-600 flex items-center justify-center dark:bg-terracotta-950/40 dark:text-terracotta-400 shrink-0">
              <Phone class="h-4.5 w-4.5" />
            </div>
            <div>
              <p class="font-bold text-slate-800 dark:text-slate-200">Hotline Number</p>
              <p class="text-slate-500 dark:text-slate-400 mt-0.5">+880 9612-NESTBD (Open 9 AM - 6 PM)</p>
            </div>
          </div>

          <!-- Email -->
          <div class="flex gap-3">
            <div class="h-8 w-8 rounded-lg bg-terracotta-50 text-terracotta-600 flex items-center justify-center dark:bg-terracotta-950/40 dark:text-terracotta-400 shrink-0">
              <Mail class="h-4.5 w-4.5" />
            </div>
            <div>
              <p class="font-bold text-slate-800 dark:text-slate-200">Email Address</p>
              <p class="text-slate-500 dark:text-slate-400 mt-0.5">support@nestbd.com</p>
            </div>
          </div>
        </div>

        <div class="border-t pt-4 dark:border-slate-800 text-[10px] text-slate-400 leading-normal">
          For critical security concerns, fraud reports, or landlord NID verification issues, please email our moderation team directly with reference documents.
        </div>
      </div>

      <!-- Right side: Message Send form -->
      <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <h3 class="font-display font-extrabold text-slate-850 dark:text-slate-100 text-base my-0">Send Us a Message</h3>
        
        <form @submit.prevent="handleSubmit" class="space-y-3.5">
          <div class="grid grid-cols-2 gap-3">
            <div class="space-y-1">
              <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">First Name</label>
              <input 
                v-model="form.firstName"
                type="text" 
                required 
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none bg-slate-50 focus:bg-white focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
              />
            </div>
            <div class="space-y-1">
              <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Last Name</label>
              <input 
                v-model="form.lastName"
                type="text" 
                required 
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none bg-slate-50 focus:bg-white focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
              />
            </div>
          </div>

          <div class="space-y-1">
            <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
            <input 
              v-model="form.email"
              type="email" 
              required 
              class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none bg-slate-50 focus:bg-white focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            />
          </div>

          <div class="space-y-1">
            <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Message Description</label>
            <textarea 
              v-model="form.message"
              required 
              rows="4"
              class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none bg-slate-50 focus:bg-white focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
              placeholder="How can our operations team assist you?"
            ></textarea>
          </div>

          <button 
            type="submit"
            class="w-full rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white shadow-md hover:bg-slate-800 transition dark:bg-terracotta-500 dark:hover:bg-terracotta-600 active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Send class="h-4 w-4" />
            <span>Submit Message</span>
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { MapPin, Phone, Mail, Send } from '@lucide/vue'
import { actions } from '../store/mockStore.js'

const team = [
  {
    name: 'Murad Hossain',
    role: 'System Operations Lead',
    bio: 'Oversees NestBD network infrastructure, search algorithms, and map integrations.',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  {
    name: 'Anisur Rahman',
    role: 'Moderation & Safety Lead',
    bio: 'Responsible for property screening, NID card verifications, and landlord fraud audits.',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  },
  {
    name: 'Choudhury Akbar',
    role: 'Regional Operations Manager',
    bio: 'Coordinates division scoping, local partner relations, and landlord success programs.',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
  }
]

const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  message: ''
})

const handleSubmit = () => {
  alert(`Thank you, ${form.value.firstName}! Your inquiry has been submitted to the NestBD Operations desk. We will respond within 24 hours.`);
  form.value = {
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  }
  actions.navigateTo('home')
}
</script>
