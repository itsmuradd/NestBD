<template>
  <div class="min-h-[680px] flex bg-[#f4f6f9] text-[#212529] dark:bg-slate-950 dark:text-slate-100 rounded-3xl overflow-hidden border dark:border-slate-800">
    <!-- AdminLTE Left Sidebar -->
    <aside class="w-56 bg-[#343a40] text-slate-300 flex-shrink-0 hidden md:flex flex-col border-r dark:border-slate-800/80">
      <!-- Brand Header -->
      <div class="h-14 flex items-center gap-2 px-4 border-b border-slate-700 bg-slate-900/40">
        <div class="h-8 w-8 rounded bg-blue-500 text-white flex items-center justify-center font-display font-black text-sm">N</div>
        <span class="font-display font-black text-white text-xs tracking-tight">NestBD <span class="text-blue-400">LTE</span></span>
      </div>
      <!-- User Profile Header -->
      <div class="flex items-center gap-3 p-4 border-b border-slate-700">
        <img :src="store.currentUser.photo" class="h-9 w-9 rounded-full object-cover border border-slate-600" />
        <div class="min-w-0">
          <p class="text-xs font-bold text-white my-0 truncate leading-tight">{{ store.currentUser.name }}</p>
          <span class="inline-flex items-center text-[9px] text-blue-400 mt-1">
            <span class="h-1.5 w-1.5 rounded-full bg-blue-400 inline-block mr-1 animate-pulse"></span>
            Tenant Account
          </span>
        </div>
      </div>
      <!-- Sidebar Menu Navigation -->
      <nav class="flex-grow p-2 space-y-1 text-xs">
        <button @click="scrollToSection('tenant-workspace-title')" class="w-full flex items-center gap-3 px-3 py-2 rounded bg-blue-600 text-white font-bold shadow-sm text-left cursor-pointer">
          <LayoutDashboard class="h-4 w-4" />
          <span>Tenant Dashboard</span>
        </button>
        <button @click="actions.navigateTo('search')" class="w-full flex items-center gap-3 px-3 py-2 rounded hover:bg-slate-700 hover:text-white transition text-left cursor-pointer">
          <Search class="h-4 w-4 text-blue-400" />
          <span>Browse Properties</span>
        </button>
        <button @click="scrollToSection('watchlist-section')" class="w-full flex items-center gap-3 px-3 py-2 rounded hover:bg-slate-700 hover:text-white transition text-left cursor-pointer">
          <Heart class="h-4 w-4 text-rose-500" />
          <span>Saved Watchlist</span>
        </button>
      </nav>
      <!-- Sidebar Footer Info -->
      <div class="p-3 text-[9px] text-slate-500 border-t border-slate-700">
        NestBD LTE Tenant v3.2.0
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-grow flex flex-col min-w-0">
      <!-- Breadcrumb Header Navbar -->
      <header class="h-14 bg-white border-b flex items-center justify-between px-6 dark:bg-slate-900 dark:border-slate-800 shrink-0">
        <div class="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          <span>Home</span>
          <span>/</span>
          <span class="text-slate-700 dark:text-slate-300">Tenant Workspace</span>
        </div>
        <div class="text-[10px] bg-blue-100 dark:bg-blue-950/40 px-2.5 py-0.5 rounded text-blue-700 dark:text-blue-400 font-bold">Tenant Mode</div>
      </header>

      <!-- Main body layout -->
      <div class="flex-grow p-6 space-y-6 overflow-y-auto max-h-[620px]">
        <div id="tenant-workspace-title">
          <h2 class="text-xl font-display font-black text-slate-900 dark:text-white my-0 leading-tight">Tenant Workspace</h2>
          <p class="text-xs text-slate-505 mt-1">Track your saved properties, review history, alerts, and search logs in Bangladesh.</p>
        </div>

        <!-- Info Boxes Grid (Classic AdminLTE widgets) -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div v-for="stat in kpiStats" :key="stat.name" class="bg-white border rounded-xl shadow-sm flex overflow-hidden dark:bg-slate-900 dark:border-slate-800">
            <div class="p-3 flex flex-col justify-center min-w-0">
              <span class="text-[9px] font-bold uppercase tracking-wider text-slate-400 block truncate">{{ stat.name }}</span>
              <h4 class="font-mono font-black text-slate-800 dark:text-white text-base my-0.5 leading-none">{{ stat.value }}</h4>
              <span class="text-[9px] text-slate-400 block mt-1 truncate">{{ stat.desc }}</span>
            </div>
          </div>
        </div>

        <!-- Property Search & Watchlist Activity Chart (Blue theme) -->
        <div class="bg-white border rounded-xl p-5 shadow-sm dark:bg-slate-900 dark:border-slate-800 space-y-4 border-t-4 border-t-blue-500">
          <h3 class="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider my-0">Weekly Property Views & Watchlist Activity</h3>
          
          <div class="relative w-full h-44 bg-slate-50 dark:bg-slate-950/40 rounded-xl p-3 border dark:border-slate-800">
            <svg class="w-full h-full" viewBox="0 0 600 130">
              <g stroke="#e2e8f0" stroke-width="0.5" class="dark:stroke-slate-800">
                <line x1="0" y1="20" x2="600" y2="20" />
                <line x1="0" y1="60" x2="600" y2="60" />
                <line x1="0" y1="100" x2="600" y2="100" />
              </g>
              <!-- Property Views (Blue line) -->
              <path 
                d="M 50 100 Q 150 45 250 70 T 450 30 T 550 15" 
                fill="none" 
                stroke="#2563eb" 
                stroke-width="3.5" 
                stroke-linecap="round"
              />
              <!-- Watchlist Saves (Teal line) -->
              <path 
                d="M 50 115 Q 150 90 250 80 T 450 70 T 550 40" 
                fill="none" 
                stroke="#0d9488" 
                stroke-dasharray="3"
                stroke-width="1.5" 
                stroke-linecap="round"
              />
              <circle cx="550" cy="15" r="4" fill="#2563eb" />
              <circle cx="550" cy="40" r="3.5" fill="#0d9488" />
            </svg>
            <div class="absolute bottom-1 left-3 right-3 flex justify-between text-[8px] font-bold text-slate-400 uppercase tracking-widest">
              <span>Week 1</span>
              <span>Week 2</span>
              <span>Week 3</span>
              <span>Week 4</span>
              <span>Week 5</span>
              <span>Week 6 (Current)</span>
            </div>
          </div>
          <div class="flex justify-center gap-6 text-[10px] font-semibold text-slate-505">
            <span class="flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded bg-blue-600 inline-block"></span>Property View Counts</span>
            <span class="flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded bg-teal-500 inline-block"></span>Saved Watchlist Ratios</span>
          </div>
        </div>

        <!-- Saved Properties / Watchlist Grid (with Price Drop Alert Status) -->
        <div id="watchlist-section" class="bg-white border rounded-xl shadow-sm overflow-hidden dark:bg-slate-900 dark:border-slate-800 border-t-4 border-t-blue-500 p-4 space-y-4">
          <h3 class="text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider my-0">My Saved Properties Watchlist</h3>
          
          <div v-if="watchlistListings.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div 
              v-for="listing in watchlistListings" 
              :key="listing.id"
              class="relative flex flex-col border rounded-xl overflow-hidden bg-white shadow-sm hover:shadow dark:border-slate-800 dark:bg-slate-950"
            >
              <!-- Price drop warning ribbon -->
              <div 
                v-if="listing.originalPrice && listing.price < listing.originalPrice" 
                class="bg-emerald-500 text-white text-[9px] font-bold text-center py-1 flex items-center justify-center gap-1 uppercase"
              >
                <TrendingDown class="h-3 w-3 animate-bounce" />
                <span>Price Dropped! Original: ৳{{ listing.originalPrice.toLocaleString() }}</span>
              </div>

              <div class="relative aspect-video">
                <img :src="listing.photos[0]" class="h-full w-full object-cover cursor-pointer" @click="actions.navigateTo('detail', listing.id)" />
                <button 
                  @click="actions.toggleSaveListing(listing.id)"
                  class="absolute right-2.5 top-2.5 h-6.5 w-6.5 bg-white/95 rounded-full flex items-center justify-center text-slate-500 hover:text-rose-500 shadow active:scale-95 dark:bg-slate-900 cursor-pointer"
                >
                  <Trash2 class="h-3.5 w-3.5" />
                </button>
              </div>

              <div class="p-3.5 flex-grow flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between">
                    <span class="text-[9px] font-bold text-orange-500 uppercase">{{ listing.type }}</span>
                    <span class="text-slate-900 dark:text-white font-mono font-extrabold text-xs">৳ {{ listing.price.toLocaleString() }}</span>
                  </div>
                  <h4 
                    @click="actions.navigateTo('detail', listing.id)"
                    class="font-bold text-xs text-slate-800 dark:text-slate-100 truncate cursor-pointer hover:text-orange-500 mt-1 my-0"
                  >
                    {{ listing.title }}
                  </h4>
                  <p class="text-[9px] text-slate-400 mt-0.5 my-0">{{ listing.area }}, {{ listing.district }}</p>
                </div>
                
                <!-- Price alert switcher toggle -->
                <div class="mt-3 border-t pt-2 border-slate-100 dark:border-slate-800 flex items-center justify-between text-[9px]">
                  <span class="text-slate-500 font-semibold">Price Alerts</span>
                  <label class="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      v-model="store.priceDropAlerts[listing.id]"
                      class="sr-only peer"
                    />
                    <div class="w-7 h-4 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-350 after:border after:rounded-full after:h-3 after:w-3 after:transition-all dark:border-slate-650 peer-checked:bg-orange-500"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>
          <div v-else class="py-8 text-center text-slate-400 dark:text-slate-500">
            Your watchlist is empty. Explore and save listings using heart icons!
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Recently Viewed (Teal top border) -->
          <div class="bg-white border rounded-xl shadow-sm overflow-hidden dark:bg-slate-900 dark:border-slate-800 border-t-4 border-t-teal-500 p-4 space-y-4">
            <h3 class="text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider my-0">Recently Viewed Properties</h3>
            <div class="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              <div 
                v-for="listing in recentlyViewedListings" 
                :key="listing.id" 
                class="py-2.5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 px-2 rounded-lg transition dark:hover:bg-slate-950/20"
                @click="actions.navigateTo('detail', listing.id)"
              >
                <div class="flex items-center gap-3">
                  <img :src="listing.photos[0]" class="h-8 w-11 rounded object-cover bg-slate-100 dark:bg-slate-950" />
                  <div class="min-w-0">
                    <p class="font-bold text-slate-800 dark:text-slate-200 truncate max-w-[200px] my-0 leading-tight">{{ listing.title }}</p>
                    <p class="text-[10px] text-slate-400 my-0 mt-0.5">{{ listing.area }} • ৳ {{ listing.price.toLocaleString() }}</p>
                  </div>
                </div>
                <span class="text-[9px] text-slate-400 whitespace-nowrap">Viewed</span>
              </div>
              <div v-if="recentlyViewedListings.length === 0" class="py-6 text-center text-slate-400">
                No recently viewed items.
              </div>
            </div>
          </div>

          <!-- Search History Log (Teal top border) -->
          <div class="bg-white border rounded-xl shadow-sm overflow-hidden dark:bg-slate-900 dark:border-slate-800 border-t-4 border-t-teal-500 p-4 space-y-4">
            <h3 class="text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider my-0">Recent Search Queries</h3>
            <div class="space-y-2 text-xs">
              <div 
                v-for="(search, index) in store.searchHistory" 
                :key="index"
                @click="rerunSearch(search)"
                class="flex items-center justify-between p-2 rounded-lg border border-slate-100 hover:border-orange-200 hover:bg-slate-50 cursor-pointer transition dark:border-slate-800 dark:hover:bg-slate-950/30"
              >
                <div class="flex items-center gap-2 min-w-0">
                  <Search class="h-3.5 w-3.5 text-slate-400 shrink-0" />
                  <span class="font-semibold text-slate-700 dark:text-slate-300 truncate">{{ search }}</span>
                </div>
                <span class="text-[9px] font-bold text-orange-500 uppercase tracking-widest shrink-0 ml-2">Rerun</span>
              </div>
              <div v-if="store.searchHistory.length === 0" class="py-6 text-center text-slate-400">
                Search history is empty.
              </div>
            </div>
          </div>
        </div>

        <!-- Tenancy reviews list -->
        <div class="bg-white border rounded-xl p-4 shadow-sm dark:bg-slate-900 dark:border-slate-800 space-y-4 border-t-4 border-t-teal-500">
          <h3 class="text-xs font-bold text-slate-705 dark:text-slate-350 my-0 uppercase tracking-wider">My Tenancy Review History</h3>
          <div class="space-y-3 divide-y divide-slate-100 dark:divide-slate-800">
            <div 
              v-for="rev in myReviews" 
              :key="rev.id" 
              class="pt-3 first:pt-0 space-y-1 text-xs"
            >
              <div class="flex items-center justify-between">
                <h4 class="font-bold text-slate-800 dark:text-slate-200 my-0 leading-tight">Reviewed: {{ rev.propertyTitle }}</h4>
                <span class="text-slate-400 text-[10px]">{{ rev.date }}</span>
              </div>
              <div class="flex text-amber-400">
                <Star v-for="i in 5" :key="i" class="h-3.5 w-3.5 fill-current" :class="{'opacity-25': i > rev.rating}" />
              </div>
              <p class="text-slate-500 dark:text-slate-400 leading-normal my-0">{{ rev.comment }}</p>
            </div>
            <div v-if="myReviews.length === 0" class="py-4 text-center text-slate-400">
              No reviews submitted yet. Ratings trigger 30 days after verified move-ins.
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Trash2, Heart, Search, TrendingDown, Star, LayoutDashboard } from '@lucide/vue'
import { store, actions } from '../store/mockStore.js'

const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

const kpiStats = computed(() => {
  return [
    { name: 'Saved Watchlist', value: store.watchlist.length, desc: 'Bookmarked flats' },
    { name: 'Recent Searches', value: store.searchHistory.length, desc: 'NLP queries run' },
    { name: 'Recently Viewed', value: store.recentlyViewed.length, desc: 'Last items opened' },
    { name: 'My Reviews Log', value: myReviews.value.length, desc: 'Ratings submitted' }
  ]
})

const watchlistListings = computed(() => {
  return store.listings.filter(l => store.watchlist.includes(l.id))
})

const recentlyViewedListings = computed(() => {
  return store.listings.filter(l => store.recentlyViewed.includes(l.id))
})

const rerunSearch = (searchQuery) => {
  actions.runNLPSearch(searchQuery)
}

const myReviews = computed(() => {
  const list = []
  store.listings.forEach(listing => {
    listing.reviews.forEach(review => {
      if (review.user === store.currentUser.name) {
        list.push({
          id: review.id,
          propertyId: listing.id,
          propertyTitle: listing.title,
          rating: review.rating,
          comment: review.comment,
          date: review.date
        })
      }
    })
  })
  return list
})
</script>
