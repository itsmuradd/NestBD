<template>
  <div class="mx-auto max-w-3xl px-4 py-16 space-y-10 flex flex-col items-center">
    <!-- Header Area -->
    <div class="text-center space-y-3">
      <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-650 text-white shadow-lg mx-auto">
        <Sparkles class="h-6 w-6" />
      </div>
      <h1 class="text-3xl font-display font-black tracking-tight text-slate-900 dark:text-white my-0">AI Property Search</h1>
      <p class="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">Describe what you're looking for in plain English or Bangla. Our AI will find the best matches.</p>
    </div>

    <!-- AI Search Input Box -->
    <div class="w-full bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
      <textarea 
        v-model="aiQuery"
        rows="3"
        class="w-full rounded-2xl border border-slate-100 bg-slate-50/50 p-4 text-xs sm:text-sm outline-none focus:border-violet-500 focus:bg-white dark:border-slate-850 dark:bg-slate-950 dark:text-slate-200"
        placeholder="e.g. 2 bedroom flat in Sylhet under ৳15,000 per month, near a school, furnished preferred"
      ></textarea>
      
      <div class="flex justify-end">
        <button 
          @click="runAISearch"
          class="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-2.5 text-xs font-bold text-white shadow hover:from-violet-700 hover:to-indigo-755 transition active:scale-95 cursor-pointer flex items-center gap-1.5"
        >
          <Sparkles class="h-4 w-4" />
          <span>Search with AI</span>
        </button>
      </div>
    </div>

    <!-- Try these examples chips -->
    <div class="w-full space-y-3">
      <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider my-0">Try these examples</h4>
      <div class="flex flex-wrap gap-2.5">
        <button 
          v-for="chip in examples" 
          :key="chip"
          @click="runChipSearch(chip)"
          class="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-850 dark:bg-slate-900 dark:text-slate-350 dark:hover:bg-slate-850 cursor-pointer text-left active:scale-95 transition flex items-center gap-1.5"
        >
          <Sparkles class="h-3.5 w-3.5 text-violet-500" />
          <span>{{ chip }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Sparkles } from '@lucide/vue'
import { actions } from '../store/mockStore.js'

const aiQuery = ref('')

const examples = [
  'Bachelor flat in Mirpur under ৳8,000 taka',
  'Family flat in Sylhet 3 bed near school',
  'Girls hostel in Dhanmondi under ৳6,000 taka'
]

const runAISearch = () => {
  if (aiQuery.value.trim()) {
    actions.runNLPSearch(aiQuery.value)
  } else {
    alert('Please describe what you are looking for first.')
  }
}

const runChipSearch = (query) => {
  aiQuery.value = query
  actions.runNLPSearch(query)
}
</script>
