<template>
  <div 
    class="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:hover:shadow-black/20"
  >
    <!-- Image Area -->
    <div class="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
      <img 
        :src="currentPhoto" 
        :alt="listing.title"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        @click="openDetails"
        @error="handleImgError"
      />
      
      <!-- Gradient Overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none"></div>

      <!-- Badges -->
      <div class="absolute left-3 top-3 flex flex-col gap-1.5">
        <span 
          v-if="listing.status === 'Rented'" 
          class="inline-flex items-center rounded-full bg-rose-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm"
        >
          Rented
        </span>
        <span 
          v-else-if="listing.status === 'Under Review'" 
          class="inline-flex items-center rounded-full bg-amber-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm"
        >
          Under Review
        </span>
        <span 
          v-if="listing.isNIDVerified" 
          class="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm"
          title="NID Verified Landlord"
        >
          <ShieldAlert class="h-3 w-3" />
          Verified
        </span>
      </div>

      <!-- Save Button (Heart Icon) -->
      <button 
        @click.stop="toggleSave"
        class="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm text-slate-700 shadow transition-all hover:bg-white hover:text-rose-500 active:scale-95 dark:bg-slate-900/80 dark:text-slate-350 dark:hover:bg-slate-900"
      >
        <Heart 
          class="h-4.5 w-4.5" 
          :class="{'fill-rose-500 text-rose-500': isSaved}"
        />
      </button>

      <!-- Carousel Dots (Visual Only) -->
      <div v-if="listing.photos.length > 1" class="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1 z-10">
        <span 
          v-for="(photo, i) in listing.photos" 
          :key="i"
          class="h-1.5 w-1.5 rounded-full transition-all"
          :class="i === activeIndex ? 'w-3.5 bg-white' : 'bg-white/50'"
          @mouseover="activeIndex = i"
        ></span>
      </div>
    </div>

    <!-- Details Info -->
    <div class="flex flex-grow flex-col p-4">
      
      <!-- Price & Type -->
      <div class="flex items-baseline justify-between">
        <span class="font-display text-lg font-extrabold text-slate-900 dark:text-white">
          ৳ {{ listing.price.toLocaleString() }}
          <span v-if="listing.type === 'rent'" class="text-xs font-normal text-slate-500 dark:text-slate-400">/month</span>
        </span>
        <span class="rounded-full bg-terracotta-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-terracotta-600 dark:bg-terracotta-950 dark:text-terracotta-400">
          For {{ listing.type }}
        </span>
      </div>

      <!-- Price Drop Indicator if price drop occurred -->
      <div v-if="listing.originalPrice && listing.price < listing.originalPrice" class="mt-1 flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
        <TrendingDown class="h-3 w-3" />
        <span>Reduced from ৳ {{ listing.originalPrice.toLocaleString() }}</span>
      </div>

      <!-- Title -->
      <h3 
        @click="openDetails"
        class="mt-2 text-sm font-bold text-slate-800 hover:text-terracotta-500 transition-colors cursor-pointer dark:text-slate-100 line-clamp-1"
      >
        {{ listing.title }}
      </h3>

      <!-- Location -->
      <div class="mt-1 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
        <MapPin class="h-3.5 w-3.5 text-slate-400" />
        <span class="truncate">{{ listing.area }}, {{ listing.district }}</span>
      </div>

      <!-- Divider -->
      <div class="my-3 border-t border-slate-100 dark:border-slate-800"></div>

      <!-- Specifications -->
      <div class="mt-auto flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
        <div class="flex items-center gap-1" title="Bedrooms">
          <Bed class="h-3.5 w-3.5 text-slate-400" />
          <span>{{ listing.bedrooms }} Bed</span>
        </div>
        <div class="flex items-center gap-1" title="Bathrooms">
          <Bath class="h-3.5 w-3.5 text-slate-400" />
          <span>{{ listing.bathrooms }} Bath</span>
        </div>
        <div class="flex items-center gap-1" title="Property Size">
          <Maximize2 class="h-3.5 w-3.5 text-slate-400" />
          <span>{{ listing.size }} sqft</span>
        </div>
      </div>
      
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Heart, MapPin, Bed, Bath, Maximize2, Sparkles, ShieldAlert, TrendingDown } from '@lucide/vue'
import { store, actions } from '../store/mockStore.js'

const props = defineProps({
  listing: {
    type: Object,
    required: true
  }
})

const activeIndex = ref(0)

const currentPhoto = computed(() => {
  return props.listing.photos[activeIndex.value] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'
})

const isSaved = computed(() => {
  return store.watchlist.includes(props.listing.id)
})

const toggleSave = () => {
  actions.toggleSaveListing(props.listing.id)
}

const openDetails = () => {
  actions.navigateTo('detail', props.listing.id)
}

const handleImgError = (event) => {
  const fallback = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'
  if (event.target.src !== fallback) {
    event.target.src = fallback
  }
}
</script>ipt>
