<template>
  <div class="relative w-full h-full min-h-[500px] bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 dark:bg-slate-950 flex flex-col">
    <!-- Map Canvas -->
    <div class="relative flex-grow bg-sky-50 dark:bg-slate-900 overflow-hidden pattern-bg">
      
      <!-- Fake Grid & Roads (Visual Map Art) -->
      <svg class="absolute inset-0 w-full h-full opacity-30 pointer-events-none stroke-slate-300 dark:stroke-slate-700" stroke-width="1.5">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        <!-- Mock lake/rivers -->
        <path d="M-100 100 Q 200 150 250 300 T 600 500" fill="none" class="stroke-sky-200 dark:stroke-slate-800" stroke-width="40" stroke-linecap="round" />
        <path d="M300-50 C 400 200 100 300 450 600" fill="none" class="stroke-sky-200 dark:stroke-slate-800" stroke-width="25" stroke-linecap="round" />
        
        <!-- Mock Highways -->
        <path d="M 50 0 L 50 1000 M 0 350 L 1000 350 M 0 100 Q 300 200 800 1000" fill="none" stroke="#fff" stroke-width="6" />
        <path d="M 50 0 L 50 1000 M 0 350 L 1000 350 M 0 100 Q 300 200 800 1000" fill="none" stroke="#f1f5f9" stroke-width="2" class="dark:stroke-slate-800" />
      </svg>

      <!-- Neighborhood Labels -->
      <div class="absolute left-1/4 top-1/3 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-600 pointer-events-none">DHAKA CENTRAL</div>
      <div class="absolute left-10 top-20 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-600 pointer-events-none">MIRPUR SECTOR</div>
      <div class="absolute right-1/4 top-1/4 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-600 pointer-events-none">GULSHAN LAKE DISTRICT</div>
      <div class="absolute right-10 bottom-20 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-600 pointer-events-none">PORT ZONE</div>

      <!-- Map Zoom & Actions Controls Overlay -->
      <div class="absolute top-4 right-4 flex flex-col gap-1.5 z-10">
        <button class="flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow hover:bg-slate-50 font-bold text-slate-700 dark:bg-slate-900 dark:text-slate-200 border dark:border-slate-800">+</button>
        <button class="flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow hover:bg-slate-50 font-bold text-slate-700 dark:bg-slate-900 dark:text-slate-200 border dark:border-slate-800">-</button>
      </div>

      <!-- Terracotta Property Pins -->
      <div 
        v-for="listing in listings" 
        :key="listing.id"
        class="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 transition-all duration-300"
        :style="{ left: listing.mapCoords.x + '%', top: listing.mapCoords.y + '%' }"
        @click="selectPin(listing)"
      >
        <div 
          class="relative flex items-center justify-center px-2.5 py-1 rounded-full text-[10px] font-extrabold text-white shadow-md border ring-2 transition-transform duration-200"
          :class="selectedListing?.id === listing.id
            ? 'bg-slate-900 border-white ring-terracotta-500 scale-110 z-20 dark:bg-white dark:text-slate-900 dark:ring-terracotta-500' 
            : 'bg-terracotta-500 border-terracotta-600 ring-white hover:scale-105 hover:bg-terracotta-600 dark:ring-slate-950'"
        >
          ৳ {{ formatPrice(listing.price) }}
          
          <!-- Pin tail -->
          <div 
            class="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45"
            :class="selectedListing?.id === listing.id ? 'bg-slate-900 dark:bg-white' : 'bg-terracotta-500'"
          ></div>
        </div>
      </div>

      <!-- Popup Detail Dialog -->
      <div 
        v-if="selectedListing"
        class="absolute bottom-4 left-4 right-4 sm:left-1/2 sm:right-auto sm:transform sm:-translate-x-1/2 w-auto sm:w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 flex gap-3 z-30 dark:bg-slate-900 dark:border-slate-800"
      >
        <img :src="selectedListing.photos[0]" class="h-16 w-20 rounded-lg object-cover bg-slate-100" />
        <div class="flex-grow min-w-0 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-bold uppercase tracking-wider text-terracotta-500">{{ selectedListing.type }}</span>
              <button @click="selectedListing = null" class="text-slate-400 hover:text-slate-600">
                <X class="h-3.5 w-3.5" />
              </button>
            </div>
            <h4 class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate mt-0.5">{{ selectedListing.title }}</h4>
            <p class="text-[10px] text-slate-450 truncate">{{ selectedListing.area }}, {{ selectedListing.district }}</p>
          </div>
          <div class="flex items-baseline justify-between mt-1">
            <span class="text-xs font-extrabold text-slate-900 dark:text-white">৳ {{ selectedListing.price.toLocaleString() }}</span>
            <button 
              @click="actions.navigateTo('detail', selectedListing.id)"
              class="text-[10px] font-bold text-terracotta-500 hover:underline flex items-center gap-0.5"
            >
              View details
              <ArrowRight class="h-2.5 w-2.5" />
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { X, ArrowRight } from '@lucide/vue'
import { actions } from '../store/mockStore.js'

defineProps({
  listings: {
    type: Array,
    required: true
  }
})

const selectedListing = ref(null)

const formatPrice = (val) => {
  if (val >= 1000000) return (val / 1000000).toFixed(1) + 'M'
  if (val >= 1000) return (val / 1000).toFixed(0) + 'k'
  return val.toString()
}

const selectPin = (listing) => {
  selectedListing.value = listing
}
</script>

<style scoped>
.pattern-bg {
  /* Simple dot grid fallback */
  background-size: 20px 20px;
}
</style>
