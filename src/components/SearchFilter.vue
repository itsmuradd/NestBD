<template>
  <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
    <div class="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
      <h3 class="font-display font-bold text-slate-850 dark:text-slate-100 flex items-center gap-2">
        <SlidersHorizontal class="h-4 w-4 text-terracotta-500" />
        Search Filters
      </h3>
      <button 
        @click="resetFilters"
        class="text-xs font-semibold text-slate-500 hover:text-terracotta-500 transition dark:text-slate-400"
      >
        Reset All
      </button>
    </div>

    <div class="mt-4 space-y-5">
      <!-- Property Type Quick Switcher -->
      <div>
        <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">Deal Type</label>
        <div class="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-950">
          <button 
            @click="store.searchFilters.type = 'rent'"
            class="rounded-lg py-1.5 text-xs font-bold transition"
            :class="store.searchFilters.type === 'rent' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500'"
          >
            For Rent
          </button>
          <button 
            @click="store.searchFilters.type = 'sale'"
            class="rounded-lg py-1.5 text-xs font-bold transition"
            :class="store.searchFilters.type === 'sale' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500'"
          >
            For Sale
          </button>
        </div>
      </div>

      <!-- Category Filter -->
      <div>
        <label class="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Property Category</label>
        <select 
          v-model="store.searchFilters.category"
          class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-terracotta-500 dark:border-slate-855 dark:bg-slate-950 dark:text-slate-300"
        >
          <option value="All">All Categories</option>
          <option value="Flat">Flat</option>
          <option value="House">House</option>
          <option value="Single Room">Single Room</option>
          <option value="Office Space">Office Space</option>
        </select>
      </div>

      <!-- Division, District, Area Scoped to BD -->
      <div class="grid grid-cols-1 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Division</label>
          <select 
            v-model="store.searchFilters.division"
            @change="onDivisionChange"
            class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-terracotta-500 dark:border-slate-850 dark:bg-slate-950 dark:text-slate-300"
          >
            <option value="All">All Divisions</option>
            <option v-for="div in divisions" :key="div" :value="div">{{ div }}</option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">District</label>
          <select 
            v-model="store.searchFilters.district"
            @change="onDistrictChange"
            :disabled="store.searchFilters.division === 'All'"
            class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-terracotta-500 disabled:opacity-50 dark:border-slate-850 dark:bg-slate-950 dark:text-slate-300"
          >
            <option value="All">All Districts</option>
            <option v-for="dist in filteredDistricts" :key="dist" :value="dist">{{ dist }}</option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Area</label>
          <select 
            v-model="store.searchFilters.area"
            :disabled="store.searchFilters.district === 'All'"
            class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-terracotta-500 disabled:opacity-50 dark:border-slate-850 dark:bg-slate-950 dark:text-slate-300"
          >
            <option value="All">All Areas</option>
            <option v-for="area in filteredAreas" :key="area" :value="area">{{ area }}</option>
          </select>
        </div>
      </div>

      <!-- Price Range Slider -->
      <div>
        <div class="flex items-center justify-between mb-2">
          <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Max Budget (BDT)</label>
          <span class="text-xs font-bold text-terracotta-500">
            ৳ {{ store.searchFilters.priceMax.toLocaleString() }}
          </span>
        </div>
        <input 
          v-model.number="store.searchFilters.priceMax"
          type="range"
          :min="store.searchFilters.type === 'sale' ? 1000000 : 5000"
          :max="store.searchFilters.type === 'sale' ? 30000000 : 250000"
          :step="store.searchFilters.type === 'sale' ? 500000 : 5000"
          class="w-full accent-terracotta-500 cursor-pointer"
        />
        <div class="flex justify-between text-[10px] text-slate-400 mt-1">
          <span>৳ {{ store.searchFilters.type === 'sale' ? '10 Lakh' : '5k' }}</span>
          <span>৳ {{ store.searchFilters.type === 'sale' ? '3 Crore+' : '250k+' }}</span>
        </div>
      </div>

      <!-- Bedrooms pills -->
      <div>
        <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">Bedrooms</label>
        <div class="flex flex-wrap gap-1.5">
          <button 
            v-for="bedOpt in ['Any', 1, 2, 3, 4]" 
            :key="bedOpt"
            @click="store.searchFilters.bedrooms = bedOpt"
            class="rounded-lg px-3 py-1.5 text-xs font-semibold transition"
            :class="store.searchFilters.bedrooms === bedOpt 
              ? 'bg-terracotta-500 text-white shadow-sm' 
              : 'bg-slate-100 hover:bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-750'"
          >
            {{ bedOpt === 'Any' ? 'Any' : bedOpt + ' Bed' }}
          </button>
        </div>
      </div>

      <!-- Bathrooms selector -->
      <div>
        <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">Bathrooms</label>
        <select 
          v-model="store.searchFilters.bathrooms"
          class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-terracotta-500 dark:border-slate-850 dark:bg-slate-950 dark:text-slate-300"
        >
          <option value="Any">Any Bathrooms</option>
          <option value="1">1 Bath</option>
          <option value="2">2 Baths</option>
          <option value="3">3+ Baths</option>
        </select>
      </div>

      <!-- Furnish Toggle -->
      <div>
        <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">Furnish Status</label>
        <div class="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-0.5 dark:bg-slate-950">
          <button 
            v-for="furnOpt in ['Any', 'Furnished', 'Unfurnished']" 
            :key="furnOpt"
            @click="store.searchFilters.isFurnished = furnOpt"
            class="rounded-lg py-1 text-[10px] font-bold transition"
            :class="store.searchFilters.isFurnished === furnOpt ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500'"
          >
            {{ furnOpt }}
          </button>
        </div>
      </div>

      <!-- Tenant / Bachelor Toggle -->
      <div>
        <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">Allowed Tenant</label>
        <div class="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-0.5 dark:bg-slate-950">
          <button 
            v-for="audOpt in ['Any', 'Family', 'Bachelor']" 
            :key="audOpt"
            @click="store.searchFilters.targetAudience = audOpt"
            class="rounded-lg py-1 text-[10px] font-bold transition"
            :class="store.searchFilters.targetAudience === audOpt ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500'"
          >
            {{ audOpt }}
          </button>
        </div>
      </div>

      <!-- Available From date picker -->
      <div>
        <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">Available From</label>
        <input 
          v-model="store.searchFilters.availableFrom"
          type="date"
          class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-terracotta-500 dark:border-slate-850 dark:bg-slate-950 dark:text-slate-350"
        />
      </div>

      <!-- Sort Options -->
      <div>
        <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">Sort Results</label>
        <select 
          v-model="store.searchFilters.sort"
          class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-terracotta-500 dark:border-slate-850 dark:bg-slate-950 dark:text-slate-300"
        >
          <option value="newest">Newest Listed</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="most-saved">Most Saved (Popular)</option>
        </select>
      </div>

    </div>
  </div>
</template>

<script setup>
import { computed, watch } from 'vue'
import { SlidersHorizontal } from '@lucide/vue'
import { store } from '../store/mockStore.js'

// BD Geographic scoping
const divisions = ['Dhaka', 'Sylhet', 'Chittagong']

const districtsByDivision = {
  Dhaka: ['Dhaka'],
  Sylhet: ['Sylhet'],
  Chittagong: ['Chittagong']
}

const areasByDistrict = {
  Dhaka: ['Gulshan', 'Dhanmondi', 'Banani', 'Mirpur', 'Uttara'],
  Sylhet: ['Uposhahar', 'Zindabazar', 'Shibgonj'],
  Chittagong: ['Halishahar', 'Agrabad', 'Nasirabad']
}

const filteredDistricts = computed(() => {
  const div = store.searchFilters.division
  return div !== 'All' ? districtsByDivision[div] || [] : []
})

const filteredAreas = computed(() => {
  const dist = store.searchFilters.district
  return dist !== 'All' ? areasByDistrict[dist] || [] : []
})

const onDivisionChange = () => {
  store.searchFilters.district = 'All'
  store.searchFilters.area = 'All'
}

const onDistrictChange = () => {
  store.searchFilters.area = 'All'
}

const resetFilters = () => {
  store.searchFilters.query = ''
  store.searchFilters.division = 'All'
  store.searchFilters.district = 'All'
  store.searchFilters.area = 'All'
  store.searchFilters.category = 'All'
  store.searchFilters.priceMin = 0
  store.searchFilters.priceMax = store.searchFilters.type === 'sale' ? 30000000 : 200000
  store.searchFilters.bedrooms = 'Any'
  store.searchFilters.bathrooms = 'Any'
  store.searchFilters.isFurnished = 'Any'
  store.searchFilters.targetAudience = 'Any'
  store.searchFilters.availableFrom = ''
  store.searchFilters.type = 'rent'
  store.searchFilters.sort = 'newest'
}

// Persist filters in URL query parameters so searches can be shared
watch(() => store.searchFilters, (filters) => {
  const params = new URLSearchParams()
  Object.keys(filters).forEach(key => {
    if (filters[key] !== 'All' && filters[key] !== 'Any' && filters[key] !== '') {
      params.set(key, filters[key].toString())
    }
  })
  const newRelativePathQuery = window.location.pathname + '?' + params.toString()
  history.pushState(null, '', newRelativePathQuery)
}, { deep: true })

// Adjust price ranges when toggle deal type
watch(() => store.searchFilters.type, (newType) => {
  if (newType === 'sale') {
    if (store.searchFilters.priceMax < 1000000) {
      store.searchFilters.priceMax = 30000000
    }
  } else if (newType === 'rent') {
    if (store.searchFilters.priceMax > 250000) {
      store.searchFilters.priceMax = 200000
    }
  }
}, { immediate: true })
</script>
