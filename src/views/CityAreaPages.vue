<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
    
    <!-- Title & Division Selector -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b pb-6 border-slate-200 dark:border-slate-800 gap-4">
      <div>
        <h1 class="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white my-0">
          Explore Properties in {{ store.selectedArea }}
        </h1>
        <p class="text-sm text-slate-500 mt-1">SEO Landing Page • Division Analytics, Rent Averages, and AI Neighborhood Scores.</p>
      </div>

      <!-- Quick division selectors -->
      <div class="flex flex-wrap gap-2">
        <button 
          v-for="city in ['Dhaka', 'Sylhet', 'Chittagong']" 
          :key="city"
          @click="changeArea(city)"
          class="rounded-full px-4 py-1.5 text-xs font-bold border transition-all duration-200"
          :class="store.selectedArea === city 
            ? 'bg-terracotta-500 border-terracotta-500 text-white shadow-sm shadow-terracotta-500/10' 
            : 'border-slate-200 hover:bg-slate-50 text-slate-650 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800'"
        >
          {{ city }}
        </button>
      </div>
    </div>

    <!-- Area Rent Price Summary Benchmarks -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="md:col-span-1 bg-gradient-to-br from-terracotta-500 to-terracotta-600 rounded-2xl p-6 text-white flex flex-col justify-between shadow-lg shadow-terracotta-500/15">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-widest text-white/80">Market Benchmark</span>
          <h3 class="font-display font-bold text-lg mt-1">Average Rent Summary</h3>
          <p class="text-xs text-white/80 mt-1.5 leading-relaxed">Average rental rates calculated based on active platform data for common property sizes in {{ store.selectedArea }}.</p>
        </div>
        
        <div class="mt-6 space-y-3 text-xs">
          <div v-for="avg in currentCityStats.averages" :key="avg.type" class="flex justify-between border-b border-white/20 pb-1.5">
            <span>{{ avg.type }}</span>
            <span class="font-bold font-mono">৳ {{ avg.price.toLocaleString() }}/mo</span>
          </div>
        </div>
      </div>

      <!-- AI Neighborhood Quality Scores (Safety, Transport, Facilities) -->
      <div class="md:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <h3 class="font-display font-extrabold text-slate-850 dark:text-slate-100 text-sm flex items-center gap-1.5">
          <Sparkles class="h-4 w-4 text-terracotta-500" />
          AI-Generated Neighborhood Score Card
        </h3>
        
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div v-for="score in currentCityStats.scores" :key="score.name" class="p-3 border rounded-xl text-center space-y-1.5 dark:border-slate-850 dark:bg-slate-950/20">
            <span class="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">{{ score.name }}</span>
            <div class="text-xl font-extrabold text-terracotta-600">{{ score.value }} / 10</div>
            
            <!-- Small visual progress bar -->
            <div class="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden dark:bg-slate-800">
              <div class="h-full bg-terracotta-500" :style="{ width: (score.value * 10) + '%' }"></div>
            </div>
            <span class="text-[9px] text-slate-400 block">{{ score.grade }}</span>
          </div>
        </div>

        <p class="text-[11px] text-slate-450 mt-4 leading-relaxed">
          *Scores generated using local geographical data metrics, nearby utility density algorithms, crime registries, and public transport access networks in Bangladesh.
        </p>
      </div>
    </div>

    <!-- Active Listings in City Area -->
    <div class="space-y-6">
      <div class="flex items-baseline justify-between">
        <h3 class="font-display font-extrabold text-slate-900 dark:text-white text-xl">
          Active Listings in {{ store.selectedArea }} 
          <span class="text-xs font-normal text-slate-500 dark:text-slate-400 ml-1">({{ cityListings.length }} properties)</span>
        </h3>
        <button @click="viewAllInSearch" class="text-xs font-bold text-terracotta-500 hover:underline">Open Search Explorer</button>
      </div>

      <div v-if="cityListings.length > 0" class="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <PropertyCard 
          v-for="listing in cityListings" 
          :key="listing.id"
          :listing="listing"
        />
      </div>
      <div v-else class="rounded-2xl border-2 border-dashed border-slate-200 p-12 text-center text-slate-450 dark:border-slate-800">
        No active listings posted in {{ store.selectedArea }} division currently.
      </div>
    </div>

  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Sparkles } from '@lucide/vue'
import { store, actions } from '../store/mockStore.js'
import PropertyCard from '../components/PropertyCard.vue'

const cityListings = computed(() => {
  return store.listings.filter(l => l.division === store.selectedArea)
})

const changeArea = (city) => {
  actions.navigateTo('area-page', city)
}

const viewAllInSearch = () => {
  store.searchFilters.division = store.selectedArea
  actions.navigateTo('search')
}

// Custom data metrics per division/city for benchmarks and scores
const mockCityStats = {
  Dhaka: {
    averages: [
      { type: '1 BHK Studio Flat', price: 15000 },
      { type: '2 BHK Family Flat', price: 28000 },
      { type: '3 BHK Premium Flat', price: 55000 }
    ],
    scores: [
      { name: 'Safety & Security', value: 8.2, grade: 'High Security' },
      { name: 'Transport & Commute', value: 7.5, grade: 'Metro access' },
      { name: 'Utility Services', value: 8.8, grade: 'Gas & Power regular' },
      { name: 'Schools & Lifestyle', value: 9.2, grade: 'Excellent Zone' }
    ]
  },
  Sylhet: {
    averages: [
      { type: '1 BHK Studio Flat', price: 9500 },
      { type: '2 BHK Family Flat', price: 16000 },
      { type: '3 BHK Premium Flat', price: 32000 }
    ],
    scores: [
      { name: 'Safety & Security', value: 9.0, grade: 'Very Peaceful' },
      { name: 'Transport & Commute', value: 6.8, grade: 'Rickshaws/CNG' },
      { name: 'Utility Services', value: 7.2, grade: 'Water regular' },
      { name: 'Schools & Lifestyle', value: 8.0, grade: 'Cozy Environment' }
    ]
  },
  Chittagong: {
    averages: [
      { type: '1 BHK Studio Flat', price: 11000 },
      { type: '2 BHK Family Flat', price: 21000 },
      { type: '3 BHK Premium Flat', price: 42000 }
    ],
    scores: [
      { name: 'Safety & Security', value: 7.8, grade: 'Moderately Secured' },
      { name: 'Transport & Commute', value: 8.0, grade: 'Port Transit highway' },
      { name: 'Utility Services', value: 7.5, grade: 'Industrial backup' },
      { name: 'Schools & Lifestyle', value: 8.2, grade: 'Urban Lifestyle' }
    ]
  }
}

const currentCityStats = computed(() => {
  return mockCityStats[store.selectedArea] || mockCityStats.Dhaka
})
</script>
