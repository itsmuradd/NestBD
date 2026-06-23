<template>
  <nav class="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 items-center justify-between gap-4">
        
        <!-- Left: Brand Logo -->
        <div class="flex items-center gap-2 cursor-pointer" @click="actions.navigateTo('home')">
          <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-terracotta-500 to-terracotta-700 text-white shadow-md shadow-terracotta-500/20">
            <span class="font-display text-xl font-bold tracking-tight">N</span>
          </div>
          <div>
            <span class="font-display text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Nest<span class="text-terracotta-500">BD</span>
            </span>
            <span class="hidden sm:inline-block ml-1.5 rounded-md bg-terracotta-50 px-1.5 py-0.5 text-[10px] font-bold text-terracotta-600 dark:bg-terracotta-950 dark:text-terracotta-400">Beta</span>
          </div>
        </div>

        <!-- Center: Main Navigation Menu (Home, To Rent, For Sale, Properties, Pricing, Contact, Blog) -->
        <div class="hidden lg:flex items-center gap-1 xl:gap-2">
          <button 
            @click="actions.navigateTo('home')"
            class="px-3 py-2 rounded-lg text-xs font-bold transition duration-200"
            :class="store.currentPage === 'home' ? 'text-terracotta-500 bg-terracotta-50/50 dark:bg-terracotta-950/30' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-900'"
          >
            Home
          </button>
          
          <button 
            @click="handleNavType('rent')"
            class="px-3 py-2 rounded-lg text-xs font-bold transition duration-200"
            :class="store.currentPage === 'search' && store.searchFilters.type === 'rent' ? 'text-terracotta-500 bg-terracotta-50/50 dark:bg-terracotta-950/30' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-900'"
          >
            To Rent
          </button>
          
          <button 
            @click="handleNavType('sale')"
            class="px-3 py-2 rounded-lg text-xs font-bold transition duration-200"
            :class="store.currentPage === 'search' && store.searchFilters.type === 'sale' ? 'text-terracotta-500 bg-terracotta-50/50 dark:bg-terracotta-950/30' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-900'"
          >
            For Sale
          </button>

          <!-- Properties Dropdown -->
          <div class="relative group">
            <button 
              class="px-3 py-2 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-350 dark:hover:text-white dark:hover:bg-slate-900 transition duration-200 flex items-center gap-1 cursor-pointer"
            >
              <span>Properties</span>
              <ChevronDown class="h-3 w-3 text-slate-400 group-hover:rotate-185 transition-transform duration-200" />
            </button>
            <div class="absolute left-0 mt-1 w-44 rounded-xl border border-slate-100 bg-white p-1.5 shadow-xl dark:border-slate-800 dark:bg-slate-900 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <button @click="filterNavCategory('All')" class="w-full text-left px-3 py-2 text-[10px] font-bold rounded-lg text-slate-700 hover:bg-slate-50 dark:text-slate-350 dark:hover:bg-slate-800 transition cursor-pointer">All Categories</button>
              <button @click="filterNavCategory('Flat')" class="w-full text-left px-3 py-2 text-[10px] font-bold rounded-lg text-slate-700 hover:bg-slate-50 dark:text-slate-355 dark:hover:bg-slate-800 transition cursor-pointer">Flat / Apartments</button>
              <button @click="filterNavCategory('House')" class="w-full text-left px-3 py-2 text-[10px] font-bold rounded-lg text-slate-700 hover:bg-slate-50 dark:text-slate-355 dark:hover:bg-slate-800 transition cursor-pointer">House / Villas</button>
              <button @click="filterNavCategory('Single Room')" class="w-full text-left px-3 py-2 text-[10px] font-bold rounded-lg text-slate-700 hover:bg-slate-50 dark:text-slate-355 dark:hover:bg-slate-800 transition cursor-pointer">Single Rooms</button>
              <button @click="filterNavCategory('Office Space')" class="w-full text-left px-3 py-2 text-[10px] font-bold rounded-lg text-slate-700 hover:bg-slate-50 dark:text-slate-355 dark:hover:bg-slate-800 transition cursor-pointer">Office Spaces</button>
            </div>
          </div>



          <button 
            @click="actions.navigateTo('contact')"
            class="px-3 py-2 rounded-lg text-xs font-bold transition duration-200"
            :class="store.currentPage === 'contact' ? 'text-terracotta-500 bg-terracotta-50/50 dark:bg-terracotta-950/30' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-900'"
          >
            Contact
          </button>
        </div>

        <!-- Right: CTA Buttons (Login & List Your Property) -->
        <div class="hidden sm:flex items-center gap-3">
          <!-- Dark Mode Toggle Switch -->
          <button 
            @click="toggleDarkMode"
            class="flex h-8 w-8 items-center justify-center rounded-full hover:bg-slate-105 dark:hover:bg-slate-900 text-slate-500 dark:text-slate-400 transition cursor-pointer mr-1"
            title="Toggle Light/Dark Mode"
          >
            <Sun v-if="isDark" class="h-4.5 w-4.5 text-amber-500 animate-pulse" />
            <Moon v-else class="h-4.5 w-4.5 text-slate-500" />
          </button>

          <!-- Dynamic Profile Indicator or Login CTA -->
          <button 
            @click="isLoggedIn ? navigateToDashboard() : actions.navigateTo('login')"
            class="flex items-center gap-1.5 rounded-full border border-slate-205 px-4 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900 cursor-pointer"
          >
            <User v-if="isLoggedIn" class="h-4 w-4 text-terracotta-500" />
            <LogIn v-else class="h-4 w-4 text-slate-500" />
            <span>{{ isLoggedIn ? store.currentUser.name : 'Login' }}</span>
          </button>

          <!-- Log Out Button -->
          <button 
            v-if="isLoggedIn"
            @click="mockSignOut"
            class="flex h-8 w-8 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 text-rose-500 transition"
            title="Log Out"
          >
            <LogOut class="h-4 w-4" />
          </button>

          <!-- List Your Property CTA -->
          <button 
            @click="actions.navigateTo('post-property')"
            class="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-terracotta-500 to-terracotta-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-terracotta-500/10 hover:from-terracotta-600 hover:to-terracotta-700 transition"
          >
            <PlusCircle class="h-4 w-4" />
            <span>List Your Property</span>
          </button>
        </div>

        <!-- Hamburger Icon for Mobile -->
        <div class="flex items-center lg:hidden gap-2">
          <button 
            @click="toggleMobileMenu"
            class="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-350 dark:hover:bg-slate-900"
          >
            <Menu v-if="!showMobileMenu" class="h-5 w-5" />
            <X v-else class="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Drawer Menu -->
    <div 
      v-if="showMobileMenu" 
      class="lg:hidden fixed inset-x-0 top-16 bg-white border-b border-slate-200 shadow-xl dark:bg-slate-950 dark:border-slate-800 p-4 space-y-3 z-50 animate-fade-in"
    >
      <div class="grid grid-cols-2 gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
        <button 
          @click="actions.navigateTo('home'); toggleMobileMenu()" 
          class="py-2.5 px-4 text-left text-xs font-bold rounded-xl text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
        >
          Home
        </button>
        <button 
          @click="handleNavType('rent'); toggleMobileMenu()" 
          class="py-2.5 px-4 text-left text-xs font-bold rounded-xl text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
        >
          To Rent
        </button>
        <button 
          @click="handleNavType('sale'); toggleMobileMenu()" 
          class="py-2.5 px-4 text-left text-xs font-bold rounded-xl text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
        >
          For Sale
        </button>
        <button 
          @click="actions.navigateTo('search'); toggleMobileMenu()" 
          class="py-2.5 px-4 text-left text-xs font-bold rounded-xl text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
        >
          Properties
        </button>
      </div>

      <div class="flex flex-wrap gap-2 text-xs py-1">

        <button 
          @click="actions.navigateTo('contact'); toggleMobileMenu()"
          class="px-3 py-1.5 font-bold text-slate-500 dark:text-slate-400"
        >
          Contact
        </button>
      </div>

      <div class="flex flex-col gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
        <!-- Mobile Profile Button -->
        <button 
          @click="handleMobileProfileClick"
          class="w-full flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
        >
          <User v-if="isLoggedIn" class="h-4 w-4 text-terracotta-500" />
          <LogIn v-else class="h-4 w-4 text-slate-500" />
          <span>{{ isLoggedIn ? store.currentUser.name : 'Login' }}</span>
        </button>

        <!-- Mobile Log Out Button -->
        <button 
          v-if="isLoggedIn"
          @click="mockSignOut(); toggleMobileMenu()"
          class="w-full flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/50 py-2.5 text-xs font-bold text-rose-500 hover:bg-rose-50 dark:border-rose-950/30 dark:text-rose-400 dark:bg-rose-950/20"
        >
          <LogOut class="h-4 w-4" />
          <span>Log Out</span>
        </button>

        <!-- Mobile Post Property CTA -->
        <button 
          @click="actions.navigateTo('post-property'); toggleMobileMenu()"
          class="w-full flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-terracotta-500 to-terracotta-600 py-2.5 text-xs font-bold text-white shadow-md"
        >
          <PlusCircle class="h-4 w-4" />
          <span>List Your Property</span>
        </button>
      </div>
    </div>

    <!-- Info/Pricing/Contact Dialog Modal -->
    <div 
      v-if="activeInfoModal" 
      class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      @click.self="activeInfoModal = null"
    >
      <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-4">
        <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <h3 class="font-display font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles class="h-5 w-5 text-terracotta-500" />
            {{ activeInfoModal.title }}
          </h3>
          <button 
            @click="activeInfoModal = null" 
            class="rounded-full p-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
          >
            <X class="h-4 w-4" />
          </button>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-350 leading-relaxed whitespace-pre-line">
          {{ activeInfoModal.content }}
        </p>
        <div class="flex justify-end pt-2">
          <button 
            @click="activeInfoModal = null"
            class="rounded-xl bg-slate-900 text-white dark:bg-terracotta-500 px-5 py-2 text-xs font-bold hover:bg-slate-800 dark:hover:bg-terracotta-600 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>

    <!-- Login / Multi-Role Dashboard Widget Modal -->
    <div 
      v-if="showLoginModal" 
      class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      @click.self="showLoginModal = false"
    >
      <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[420px]">
        <!-- Brand / Feature Promo Side (Left side of modal) -->
        <div class="w-full md:w-5/12 bg-gradient-to-br from-terracotta-500 to-terracotta-800 p-6 text-white flex flex-col justify-between">
          <div class="space-y-1">
            <span class="font-display font-black text-lg tracking-tight">Nest<span class="opacity-75">BD</span></span>
            <p class="text-[10px] text-terracotta-100">Next-gen real estate ecosystem in Bangladesh.</p>
          </div>
          
          <div class="my-6 space-y-4">
            <div class="flex gap-2">
              <CheckCircle class="h-4 w-4 text-terracotta-300 shrink-0 mt-0.5" />
              <div class="text-[10px] leading-tight">
                <p class="font-bold text-terracotta-50">Verified Landlords</p>
                <p class="text-terracotta-200 mt-0.5">Admin-approved listings with strict NID checks.</p>
              </div>
            </div>
            <div class="flex gap-2">
              <CheckCircle class="h-4 w-4 text-terracotta-300 shrink-0 mt-0.5" />
              <div class="text-[10px] leading-tight">
                <p class="font-bold text-terracotta-50">AI Smart Discovery</p>
                <p class="text-terracotta-200 mt-0.5">NLP search maps parameters instantly.</p>
              </div>
            </div>
          </div>

          <p class="text-[9px] text-terracotta-200/80">© 2026 NestBD Group.</p>
        </div>

        <!-- Interactive Content Tab Side (Right side of modal) -->
        <div class="w-full md:w-7/12 p-6 flex flex-col justify-between">
          <!-- Header and Exit -->
          <div class="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
            <h4 class="font-display font-extrabold text-sm text-slate-800 dark:text-white">
              {{ isLoggedIn ? 'Manage Account' : 'Sign In' }}
            </h4>
            <button @click="showLoginModal = false" class="text-slate-400 hover:text-slate-600 dark:hover:text-white">
              <X class="h-4 w-4" />
            </button>
          </div>

          <!-- Tab Headers for Logged-In State -->
          <div v-if="isLoggedIn" class="flex border-b border-slate-100 dark:border-slate-800 mt-2 text-[10px] font-bold">
            <button 
              @click="activeTab = 'profile'" 
              class="flex-1 py-1.5 border-b-2 text-center" 
              :class="activeTab === 'profile' ? 'border-terracotta-500 text-terracotta-500' : 'border-transparent text-slate-500'"
            >
              Profile & Role
            </button>
            <button 
              @click="activeTab = 'watchlist'" 
              class="flex-1 py-1.5 border-b-2 text-center relative" 
              :class="activeTab === 'watchlist' ? 'border-terracotta-500 text-terracotta-500' : 'border-transparent text-slate-500'"
            >
              Watchlist ({{ store.watchlist.length }})
            </button>
            <button 
              @click="activeTab = 'notifications'" 
              class="flex-1 py-1.5 border-b-2 text-center relative" 
              :class="activeTab === 'notifications' ? 'border-terracotta-500 text-terracotta-500' : 'border-transparent text-slate-500'"
            >
              Alerts
              <span v-if="unreadCount > 0" class="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-rose-500"></span>
            </button>
          </div>

          <!-- TAB CONTENT: SIGN IN FORM (IF LOGGED OUT) -->
          <div v-if="!isLoggedIn" class="my-auto space-y-3.5 py-4">
            <div class="space-y-1">
              <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
              <input 
                type="email" 
                v-model="loginEmail"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
              />
            </div>
            <div class="space-y-1">
              <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Password</label>
              <input 
                type="password" 
                v-model="loginPassword"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
              />
            </div>
            <button 
              @click="mockSignIn"
              class="w-full rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white shadow hover:bg-slate-800 transition dark:bg-terracotta-500 dark:hover:bg-terracotta-600"
            >
              Continue to NestBD
            </button>
            <p class="text-[9px] text-center text-slate-400">Click to log in as default User <b>Murad Hossain</b>.</p>
          </div>

          <!-- TAB CONTENT: LOGGED IN STATES -->
          <div v-else class="flex-grow overflow-y-auto max-h-[220px] py-3 text-xs">
            
            <!-- SUBTAB: PROFILE & ROLE SWITCHING -->
            <div v-if="activeTab === 'profile'" class="space-y-3">
              <div class="flex items-center gap-3 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-2xl border border-slate-100 dark:border-slate-850">
                <img :src="store.currentUser.photo" class="h-10 w-10 rounded-full object-cover border" />
                <div>
                  <h5 class="font-bold text-slate-800 dark:text-white">{{ store.currentUser.name }}</h5>
                  <p class="text-[10px] text-slate-500">{{ store.currentUser.email }}</p>
                </div>
              </div>

              <div>
                <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Switch Active Role</label>
                <div class="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-0.5 dark:bg-slate-950">
                  <button 
                    v-for="roleOpt in ['tenant', 'landlord', 'admin']" 
                    :key="roleOpt"
                    @click="store.currentUser.role = roleOpt"
                    class="rounded-lg py-1 text-[10px] font-bold transition capitalize"
                    :class="store.currentUser.role === roleOpt ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500'"
                  >
                    {{ roleOpt }}
                  </button>
                </div>
                <p class="text-[9px] text-slate-400 mt-1">Changes the active dashboard options and posting capabilities.</p>
              </div>

              <!-- Quick link to dashboard based on role -->
              <button 
                @click="navigateToDashboard(); showLoginModal = false"
                class="w-full flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2 font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900 transition"
              >
                <LayoutDashboard class="h-3.5 w-3.5" />
                <span>Go to {{ store.currentUser.role.charAt(0).toUpperCase() + store.currentUser.role.slice(1) }} Dashboard</span>
              </button>
            </div>

            <!-- SUBTAB: SAVED PROPERTIES WATCHLIST -->
            <div v-else-if="activeTab === 'watchlist'" class="space-y-2">
              <div v-if="watchlistListings.length > 0" class="divide-y divide-slate-100 dark:divide-slate-800">
                <div 
                  v-for="list in watchlistListings" 
                  :key="list.id" 
                  class="py-2 flex items-center justify-between gap-2"
                >
                  <div class="flex items-center gap-2 cursor-pointer" @click="actions.navigateTo('detail', list.id); showLoginModal = false">
                    <img :src="list.photos[0]" class="h-8 w-12 rounded object-cover" />
                    <div>
                      <h6 class="font-bold text-[11px] text-slate-800 dark:text-slate-200 truncate max-w-[180px]">{{ list.title }}</h6>
                      <p class="text-[9px] text-slate-400">{{ list.area }}, ৳{{ list.price.toLocaleString() }}</p>
                    </div>
                  </div>
                  <button 
                    @click="actions.toggleSaveListing(list.id)" 
                    class="text-[9px] font-bold text-rose-500 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div v-else class="text-center text-slate-400 py-6 text-[11px]">
                Your watchlist is empty. Save listings by clicking the heart icons!
              </div>
            </div>

            <!-- SUBTAB: NOTIFICATIONS ALERTS -->
            <div v-else-if="activeTab === 'notifications'" class="space-y-2">
              <div class="flex justify-between items-center pb-1">
                <span class="text-[9px] text-slate-400 font-bold">Recent Alerts</span>
                <button @click="markAllAsRead" class="text-[9px] text-terracotta-500 font-bold hover:underline">Mark all read</button>
              </div>
              <div v-if="store.notifications.length > 0" class="divide-y divide-slate-100 dark:divide-slate-850 divide-dashed max-h-[170px] overflow-y-auto">
                <div 
                  v-for="item in store.notifications" 
                  :key="item.id" 
                  class="py-2"
                  :class="{'opacity-60': item.read}"
                >
                  <div class="flex items-start justify-between gap-1">
                    <p class="font-bold text-[11px] text-slate-800 dark:text-slate-200" :class="{'text-terracotta-600 dark:text-terracotta-400': !item.read}">
                      {{ item.title }}
                    </p>
                    <span class="text-[8px] text-slate-400">{{ item.time }}</span>
                  </div>
                  <p class="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{{ item.message }}</p>
                </div>
              </div>
              <div v-else class="text-center text-slate-400 py-6 text-[11px]">
                No recent notifications.
              </div>
            </div>

          </div>

          <!-- Bottom Panel / Sign Out -->
          <div v-if="isLoggedIn" class="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
            <span class="text-[10px] text-slate-400">Logged in as <b>{{ store.currentUser.role }}</b></span>
            <button 
              @click="mockSignOut"
              class="flex items-center gap-1 text-[10px] font-bold text-rose-500 hover:text-rose-600 transition"
            >
              <LogOut class="h-3.5 w-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Search, Bell, Heart, User, PlusCircle, LayoutDashboard, Sparkles, LogIn, LogOut, CheckCircle, Menu, X, Shield, Sun, Moon, ChevronDown } from '@lucide/vue'
import { store, actions } from '../store/mockStore.js'

const showMobileMenu = ref(false)
const showLoginModal = ref(false)
const activeTab = ref('profile')

const loginEmail = ref('murad@example.com')
const loginPassword = ref('password123')
const activeInfoModal = ref(null)

const isLoggedIn = computed(() => {
  return store.currentUser && store.currentUser.name
})

const unreadCount = computed(() => {
  if (!store.notifications) return 0
  return store.notifications.filter(n => !n.read).length
})

const watchlistListings = computed(() => {
  if (!store.listings || !store.watchlist) return []
  return store.listings.filter(listing => store.watchlist.includes(listing.id))
})

const handleNavType = (dealType) => {
  store.searchFilters.type = dealType
  if (dealType === 'sale') {
    store.searchFilters.priceMax = 30000000
  } else {
    store.searchFilters.priceMax = 200000
  }
  actions.navigateTo('search')
}

const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value
}

const toggleLoginModal = () => {
  showLoginModal.value = !showLoginModal.value
}

const openInfoModal = (title, content) => {
  activeInfoModal.value = { title, content }
}

const markAllAsRead = () => {
  if (store.notifications) {
    store.notifications.forEach(n => n.read = true)
  }
}

const mockSignIn = () => {
  store.currentUser = {
    name: 'Murad Hossain',
    email: loginEmail.value,
    phone: '01712987654',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    role: 'tenant',
    isNIDVerified: true
  }
  showLoginModal.value = false
}

const mockSignOut = () => {
  store.currentUser = {}
  showLoginModal.value = false
}

const navigateToDashboard = () => {
  if (!store.currentUser.role) return
  
  if (store.currentUser.role === 'admin') {
    actions.navigateTo('admin-dashboard')
  } else if (store.currentUser.role === 'landlord') {
    actions.navigateTo('landlord-dashboard')
  } else {
    actions.navigateTo('tenant-dashboard')
  }
}

const handleMobileProfileClick = () => {
  if (isLoggedIn.value) {
    navigateToDashboard()
  } else {
    actions.navigateTo('login')
  }
  toggleMobileMenu()
}

const filterNavCategory = (catName) => {
  store.searchFilters.category = catName
  actions.navigateTo('search')
}

const isDark = ref(false)

const toggleDarkMode = () => {
  const html = document.documentElement
  if (html.classList.contains('dark')) {
    html.classList.remove('dark')
    isDark.value = false
    localStorage.setItem('theme', 'light')
  } else {
    html.classList.add('dark')
    isDark.value = true
    localStorage.setItem('theme', 'dark')
  }
}

onMounted(() => {
  const theme = localStorage.getItem('theme')
  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark')
    isDark.value = true
  } else {
    document.documentElement.classList.remove('dark')
    isDark.value = false
  }
})
</script>

<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: scale(0.98);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
.animate-fade-in {
  animation: fade-in 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
</style>

