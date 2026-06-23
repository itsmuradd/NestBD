<template>
  <div class="min-h-[680px] flex bg-[#f4f6f9] text-[#212529] dark:bg-slate-950 dark:text-slate-100 rounded-3xl overflow-hidden border dark:border-slate-800">
    <!-- AdminLTE Left Sidebar -->
    <aside class="w-56 bg-[#343a40] text-slate-300 flex-shrink-0 hidden md:flex flex-col border-r dark:border-slate-800/80">
      <!-- Brand Header -->
      <div class="h-14 flex items-center gap-2 px-4 border-b border-slate-700 bg-slate-900/40">
        <div class="h-8 w-8 rounded bg-orange-500 text-white flex items-center justify-center font-display font-black text-sm">N</div>
        <span class="font-display font-black text-white text-xs tracking-tight">NestBD <span class="text-orange-400">LTE</span></span>
      </div>
      <!-- User Profile Header -->
      <div class="flex items-center gap-3 p-4 border-b border-slate-700">
        <img :src="store.currentUser.photo" class="h-9 w-9 rounded-full object-cover border border-slate-600" />
        <div class="min-w-0">
          <p class="text-xs font-bold text-white my-0 truncate leading-tight">{{ store.currentUser.name }}</p>
          <span class="inline-flex items-center text-[9px] text-orange-400 mt-1">
            <span class="h-1.5 w-1.5 rounded-full bg-orange-400 inline-block mr-1 animate-pulse"></span>
            Host Landlord
          </span>
        </div>
      </div>
      <!-- Sidebar Menu Navigation -->
      <nav class="flex-grow p-2 space-y-1 text-xs">
        <button @click="scrollToSection('landlord-top')" class="w-full flex items-center gap-3 px-3 py-2 rounded bg-orange-600 text-white font-bold shadow-sm text-left cursor-pointer">
          <LayoutDashboard class="h-4 w-4" />
          <span>Dashboard Overview</span>
        </button>
        <button @click="actions.navigateTo('post-property')" class="w-full flex items-center gap-3 px-3 py-2 rounded hover:bg-slate-700 hover:text-white transition text-left cursor-pointer">
          <PlusCircle class="h-4 w-4 text-orange-400" />
          <span>Post Property</span>
        </button>
        <button @click="scrollToSection('invoices-section')" class="w-full flex items-center gap-3 px-3 py-2 rounded hover:bg-slate-700 hover:text-white transition text-left cursor-pointer">
          <Sparkles class="h-4 w-4 text-amber-400" />
          <span>Boost Packages</span>
        </button>
        <button @click="scrollToSection('nid-status-section')" class="w-full flex items-center gap-3 px-3 py-2 rounded hover:bg-slate-700 hover:text-white transition text-left cursor-pointer">
          <ShieldAlert class="h-4 w-4 text-emerald-400" />
          <span>NID Status</span>
        </button>
      </nav>
      <!-- Sidebar Footer Info -->
      <div class="p-3 text-[9px] text-slate-500 border-t border-slate-700">
        NestBD LTE Host v3.2.0
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-grow flex flex-col min-w-0">
      <!-- Breadcrumb Header Navbar -->
      <header class="h-14 bg-white border-b flex items-center justify-between px-6 dark:bg-slate-900 dark:border-slate-800 shrink-0">
        <div class="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          <span>Home</span>
          <span>/</span>
          <span class="text-slate-700 dark:text-slate-300">Landlord Control Center</span>
        </div>
        <div class="text-[10px] bg-orange-100 dark:bg-orange-950/40 px-2.5 py-0.5 rounded text-orange-700 dark:text-orange-400 font-bold">Host Mode</div>
      </header>

      <!-- Main body layout -->
      <div class="flex-grow p-6 space-y-6 overflow-y-auto max-h-[620px]">
        
        <!-- Top Title Bar -->
        <div id="landlord-top" class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 class="text-xl font-display font-black text-slate-900 dark:text-white my-0 leading-tight">Landlord Control Center</h2>
            <p class="text-xs text-slate-505 mt-1">Manage your properties, review inquiries, and boost listings for NestBD Bangladesh.</p>
          </div>
          <button 
            @click="actions.navigateTo('post-property')"
            class="flex items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-orange-600 transition cursor-pointer self-start"
          >
            <PlusCircle class="h-4.5 w-4.5" />
            <span>Post New Listing</span>
          </button>
        </div>

        <!-- NID Verification Alert / Badge Panel -->
        <div 
          id="nid-status-section"
          class="rounded-xl border p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t-4"
          :class="store.currentUser.isNIDVerified
            ? 'border-t-emerald-500 border-slate-200 bg-white dark:bg-slate-900 dark:border-slate-800'
            : 'border-t-amber-500 border-slate-200 bg-white dark:bg-slate-900 dark:border-slate-800'"
        >
          <div class="flex gap-3">
            <div class="p-2 rounded-xl flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-650" :class="store.currentUser.isNIDVerified ? 'text-emerald-555' : 'text-amber-555'">
              <ShieldAlert class="h-5 w-5" />
            </div>
            <div>
              <h3 class="text-xs font-bold text-slate-800 dark:text-slate-200 my-0 leading-tight">
                NID Verification Badge: 
                <span class="font-extrabold uppercase tracking-wider text-[10px] ml-1" :class="store.currentUser.isNIDVerified ? 'text-emerald-600' : 'text-amber-600'">
                  {{ store.currentUser.isNIDVerified ? 'Verified Active Landlord' : 'Verification Required' }}
                </span>
              </h3>
              <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1 mb-0">
                {{ store.currentUser.isNIDVerified 
                  ? 'A green shield badge is displayed next to all of your listings to indicate verified ownership, boosting tenant trust.' 
                  : 'Submit your National Identity Card number below to verify your account and skip verification queues.' }}
              </p>
            </div>
          </div>
          
          <!-- NID Submission Form (inline) -->
          <div v-if="!store.currentUser.isNIDVerified" class="w-full sm:w-auto shrink-0">
            <div class="flex gap-2">
              <input 
                v-model="nidInput"
                type="text" 
                placeholder="Enter NID..."
                class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs outline-none bg-white focus:border-orange-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-350"
              />
              <button 
                @click="submitNID"
                class="rounded-lg bg-slate-900 hover:bg-slate-800 px-3.5 py-1.5 text-xs font-bold text-white transition dark:bg-orange-500 dark:hover:bg-orange-600 cursor-pointer"
              >
                Verify
              </button>
            </div>
          </div>
        </div>

        <!-- Info Boxes Grid (Classic AdminLTE widgets) -->
        <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div v-for="stat in kpiStats" :key="stat.name" class="bg-white border rounded-xl shadow-sm flex overflow-hidden dark:bg-slate-900 dark:border-slate-800">
            <div class="p-3 flex flex-col justify-center min-w-0">
              <span class="text-[9px] font-bold uppercase tracking-wider text-slate-400 block truncate">{{ stat.name }}</span>
              <h4 class="font-mono font-black text-slate-800 dark:text-white text-base my-0.5 leading-none">{{ stat.value }}</h4>
              <span class="text-[9px] text-slate-400 block mt-1 truncate">{{ stat.desc }}</span>
            </div>
          </div>
        </div>

        <!-- My Listings Management Table (Orange top border) -->
        <div class="bg-white border rounded-xl shadow-sm overflow-hidden dark:bg-slate-900 dark:border-slate-800 border-t-4 border-t-orange-500">
          <div class="border-b px-4 py-3 dark:border-slate-800">
            <h3 class="text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider my-0">My Properties Portfolio</h3>
          </div>
          
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="bg-slate-50 text-[9px] font-bold uppercase tracking-wider text-slate-400 border-b dark:bg-slate-950 dark:border-slate-850">
                  <th class="px-4 py-2.5">Property</th>
                  <th class="px-4 py-2.5">Location</th>
                  <th class="px-4 py-2.5">Price</th>
                  <th class="px-4 py-2.5">Status</th>
                  <th class="px-4 py-2.5 text-center">Views</th>
                  <th class="px-4 py-2.5 text-center">Inquiries</th>
                  <th class="px-4 py-2.5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-xs dark:divide-slate-850">
                <tr v-for="listing in landlordListings" :key="listing.id" class="hover:bg-slate-50/50 dark:hover:bg-slate-950/20">
                  <td class="px-4 py-3 max-w-sm">
                    <div class="flex items-center gap-3">
                      <img :src="listing.photos[0]" class="h-8 w-11 rounded object-cover bg-slate-100 dark:bg-slate-950" />
                      <div class="min-w-0">
                        <span 
                          class="font-bold text-slate-800 dark:text-slate-150 hover:text-orange-500 cursor-pointer block truncate"
                          @click="actions.navigateTo('detail', listing.id)"
                        >
                          {{ listing.title }}
                        </span>
                        <span v-if="listing.isFeatured" class="inline-flex items-center gap-0.5 rounded bg-amber-50 px-1.5 py-0.2 text-[8px] font-bold text-amber-600 dark:bg-amber-950/60 dark:text-amber-400 uppercase mt-0.5">
                          <Sparkles class="h-2 w-2" /> Boosted
                        </span>
                      </div>
                    </div>
                  </td>
                  <td class="px-4 py-3 text-slate-500 dark:text-slate-400">{{ listing.area }}, {{ listing.district }}</td>
                  <td class="px-4 py-3 font-bold text-slate-800 dark:text-white font-mono">৳ {{ listing.price.toLocaleString() }}</td>
                  <td class="px-4 py-3">
                    <select 
                      v-model="listing.status"
                      @change="updateStatus(listing)"
                      class="rounded border border-slate-200 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-white focus:border-orange-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-350"
                      :class="statusClasses(listing.status)"
                    >
                      <option value="Available">Available</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Rented">Rented</option>
                    </select>
                  </td>
                  <td class="px-4 py-3 text-center font-bold text-slate-700 dark:text-slate-350 font-mono">{{ listing.views }}</td>
                  <td class="px-4 py-3 text-center font-bold text-slate-700 dark:text-slate-350 font-mono">{{ listing.inquiries }}</td>
                  <td class="px-4 py-3">
                    <div class="flex items-center justify-center gap-1.5">
                      <button 
                        @click="actions.navigateTo('detail', listing.id)" 
                        class="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                        title="View Property"
                      >
                        <Eye class="h-4 w-4" />
                      </button>
                      <button 
                        @click="openBoostModal(listing)" 
                        class="p-1 text-amber-500 hover:text-amber-600"
                        title="Boost Listing"
                      >
                        <Sparkles class="h-4 w-4" />
                      </button>
                      <button 
                        @click="deleteListing(listing.id)" 
                        class="p-1 text-slate-400 hover:text-rose-500"
                        title="Delete Listing"
                      >
                        <Trash2 class="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
                <tr v-if="landlordListings.length === 0">
                  <td colspan="7" class="px-4 py-8 text-center text-slate-400 dark:text-slate-500">
                    You have not posted any property listing yet.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Invoices Log Panel (Teal top border) -->
          <div id="invoices-section" class="bg-white border rounded-xl shadow-sm overflow-hidden dark:bg-slate-900 dark:border-slate-800 border-t-4 border-t-teal-500 p-4 space-y-4">
            <h3 class="text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider my-0">Earning & Boost Invoices</h3>
            <div class="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              <div v-for="pay in payments" :key="pay.id" class="py-2.5 flex items-center justify-between gap-4 first:pt-0 last:pb-0">
                <div>
                  <p class="font-bold text-slate-800 dark:text-slate-200 my-0">{{ pay.plan }}</p>
                  <p class="text-[10px] text-slate-400 mt-0.5 mb-0">{{ pay.date }} • Txn #{{ pay.txnId }}</p>
                </div>
                <div class="flex items-center gap-3">
                  <span class="font-mono font-bold text-slate-800 dark:text-white">৳ {{ pay.amount }}</span>
                  <button @click="downloadInvoice(pay)" class="text-[10px] font-bold text-orange-500 hover:underline">Invoice</button>
                </div>
              </div>
              <div v-if="payments.length === 0" class="py-6 text-center text-slate-400">
                No payments recorded yet.
              </div>
            </div>
          </div>

          <!-- Alert settings Panel (Teal top border) -->
          <div class="bg-white border rounded-xl shadow-sm overflow-hidden dark:bg-slate-900 dark:border-slate-800 border-t-4 border-t-teal-500 p-4 space-y-4">
            <h3 class="text-xs font-bold text-slate-700 dark:text-slate-355 uppercase tracking-wider my-0">Notification Alert Settings</h3>
            
            <div class="space-y-3 text-xs">
              <div class="flex items-center justify-between">
                <div>
                  <p class="font-bold text-slate-800 dark:text-slate-200 my-0 leading-tight">Email Inquiry Alerts</p>
                  <p class="text-[10px] text-slate-400 my-0.5">Get instant transactional emails when tenants contact you.</p>
                </div>
                <input type="checkbox" v-model="settings.emailAlerts" class="accent-orange-500" />
              </div>

              <div class="flex items-center justify-between">
                <div>
                  <p class="font-bold text-slate-800 dark:text-slate-200 my-0 leading-tight">WhatsApp Notification Integration</p>
                  <p class="text-[10px] text-slate-400 my-0.5">Send transaction messages and alerts to WhatsApp.</p>
                </div>
                <input type="checkbox" v-model="settings.whatsappAlerts" class="accent-orange-500" />
              </div>

              <div class="flex items-center justify-between">
                <div>
                  <p class="font-bold text-slate-800 dark:text-slate-200 my-0 leading-tight">Price Alert Broadcasts</p>
                  <p class="text-[10px] text-slate-400 my-0.5">Automatically notify tenants saved watchlists if you drop listing prices.</p>
                </div>
                <input type="checkbox" v-model="settings.priceBroadcast" class="accent-orange-500" />
              </div>
            </div>
          </div>
        </div>

        <!-- Property Analytics Visual Chart -->
        <div class="bg-white border rounded-xl p-5 shadow-sm dark:bg-slate-900 dark:border-slate-800 space-y-4 border-t-4 border-t-orange-500">
          <h3 class="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider my-0">Monthly Views & Direct Tenant Leads Analytics</h3>
          
          <div class="relative w-full h-44 bg-slate-50 dark:bg-slate-950/40 rounded-xl p-3 border dark:border-slate-800">
            <svg class="w-full h-full" viewBox="0 0 600 130">
              <g stroke="#e2e8f0" stroke-width="0.5" class="dark:stroke-slate-800">
                <line x1="0" y1="20" x2="600" y2="20" />
                <line x1="0" y1="60" x2="600" y2="60" />
                <line x1="0" y1="100" x2="600" y2="100" />
              </g>
              <path 
                d="M 50 110 Q 150 85 250 35 T 450 75 T 550 15" 
                fill="none" 
                stroke="#f97316" 
                stroke-width="3.5" 
                stroke-linecap="round"
              />
              <path 
                d="M 50 115 Q 150 100 250 90 T 450 95 T 550 50" 
                fill="none" 
                stroke="#94a3b8" 
                stroke-dasharray="3"
                stroke-width="1.5" 
                stroke-linecap="round"
              />
              <circle cx="550" cy="15" r="4" fill="#f97316" />
              <circle cx="550" cy="50" r="3.5" fill="#94a3b8" />
            </svg>
            <div class="absolute bottom-1 left-3 right-3 flex justify-between text-[8px] font-bold text-slate-400 uppercase tracking-widest">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun (Active)</span>
            </div>
          </div>
          <div class="flex justify-center gap-6 text-[10px] font-semibold text-slate-500">
            <span class="flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded bg-orange-500 inline-block"></span>Page Traffic Views</span>
            <span class="flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded bg-slate-400 inline-block"></span>Tenant Lead Submissions</span>
          </div>
        </div>

      </div>
    </div>

    <!-- Boost Listing Checkout Modal -->
    <div 
      v-if="boostModalOpen"
      class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      @click.self="boostModalOpen = false"
    >
      <div class="bg-white dark:bg-slate-900 border dark:border-slate-800 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl">
        <div class="flex items-center justify-between">
          <h3 class="font-display font-bold text-slate-800 dark:text-white text-base my-0">Boost Property Listing</h3>
          <button @click="boostModalOpen = false" class="text-slate-450 hover:text-slate-600 font-black">×</button>
        </div>
        <p class="text-xs text-slate-500 leading-normal">Apply BDT boost plans to push <span class="font-semibold text-slate-800 dark:text-white">"{{ selectedListingForBoost?.title }}"</span> to the top of search results with a Featured badge.</p>

        <div class="space-y-2.5">
          <div 
            v-for="plan in boostPlans" 
            :key="plan.id" 
            @click="selectedBoostPlan = plan"
            class="border rounded-xl p-3 flex justify-between items-center cursor-pointer transition"
            :class="selectedBoostPlan?.id === plan.id ? 'border-orange-500 bg-orange-50/10' : 'border-slate-200 dark:border-slate-800'"
          >
            <div class="min-w-0">
              <p class="text-xs font-bold text-slate-800 dark:text-slate-205 my-0 leading-snug">{{ plan.name }}</p>
              <p class="text-[10px] text-slate-400 my-0.5 truncate">{{ plan.desc }}</p>
            </div>
            <span class="font-mono font-bold text-orange-500 text-xs shrink-0 ml-2">৳ {{ plan.price }}</span>
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-4 border-t dark:border-slate-800">
          <button @click="boostModalOpen = false" class="px-4 py-2 rounded-xl border text-xs font-semibold hover:bg-slate-50 text-slate-500 dark:border-slate-800 dark:hover:bg-slate-850 cursor-pointer">Cancel</button>
          <button @click="applyBoostPayment" class="px-5 py-2 rounded-xl bg-orange-500 text-white text-xs font-bold shadow hover:bg-orange-600 cursor-pointer">Checkout (bKash/Nagad)</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { PlusCircle, Eye, Trash2, Sparkles, ShieldAlert, LayoutDashboard } from '@lucide/vue'
import { store, actions } from '../store/mockStore.js'

const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

const nidInput = ref('')
const boostModalOpen = ref(false)
const selectedListingForBoost = ref(null)
const selectedBoostPlan = ref(null)

const settings = ref({
  emailAlerts: true,
  whatsappAlerts: true,
  priceBroadcast: true
})

const boostPlans = [
  { id: 1, name: 'Standard Weekly Boost', price: 500, desc: 'Featured badge at top for 7 days.' },
  { id: 2, name: 'Super Monthly Boost', price: 1500, desc: 'Featured badge at top for 30 days.' },
  { id: 3, name: 'Ultimate Multi-Area Boost', price: 2500, desc: 'Rank top in multiple districts for 30 days.' }
]

const landlordListings = computed(() => {
  const allListings = [...store.listings, ...store.pendingListings]
  return allListings.filter(l => l.landlordName === store.currentUser.name)
})

const kpiStats = computed(() => {
  const activeCount = landlordListings.value.filter(l => l.status === 'Available').length
  const totalViews = landlordListings.value.reduce((acc, curr) => acc + curr.views, 0)
  const totalInq = landlordListings.value.reduce((acc, curr) => acc + curr.inquiries, 0)
  const revenueSpend = payments.value.reduce((acc, curr) => acc + curr.amount, 0)
  
  return [
    { name: 'Active Listings', value: activeCount, desc: 'Listed on website' },
    { name: 'Total Views', value: totalViews.toLocaleString(), desc: 'Views this month' },
    { name: 'Inquiries', value: totalInq, desc: 'Direct message logs' },
    { name: 'Pending', value: landlordListings.value.filter(l => l.status === 'Under Review').length, desc: 'Needs Admin verify' },
    { name: 'Boost Invested', value: `৳ ${revenueSpend.toLocaleString()}`, desc: 'Total marketing spent' }
  ]
})

const payments = ref([
  { id: 1, plan: 'Standard Weekly Boost - Lake View Gulshan Flat', amount: 500, date: '2026-06-10', txnId: 'BKASH_A920F92', status: 'Completed' },
  { id: 2, plan: 'Super Monthly Boost - Premium Office Banani', amount: 1500, date: '2026-05-20', txnId: 'NAGAD_B8194FA', status: 'Completed' }
])

const submitNID = () => {
  if (!nidInput.value.trim()) {
    alert('Please enter a valid NID number.')
    return
  }
  actions.applyNID(nidInput.value)
  nidInput.value = ''
  alert('NID submitted successfully. Verification is pending admin approval.')
}

const updateStatus = (listing) => {
  actions.updateListingStatus(listing.id, listing.status)
}

const deleteListing = (id) => {
  if (confirm('Are you sure you want to remove this property listing? This action is permanent.')) {
    actions.deleteListing(id)
  }
}

const openBoostModal = (listing) => {
  selectedListingForBoost.value = listing
  selectedBoostPlan.value = boostPlans[0]
  boostModalOpen.value = true
}

const applyBoostPayment = () => {
  if (selectedListingForBoost.value && selectedBoostPlan.value) {
    const amount = selectedBoostPlan.value.price
    const newPay = {
      id: payments.value.length + 1,
      plan: `${selectedBoostPlan.value.name} - ${selectedListingForBoost.value.title}`,
      amount: amount,
      date: new Date().toISOString().split('T')[0],
      txnId: 'BKASH_MOCK' + Math.floor(Math.random() * 900000 + 100000),
      status: 'Completed'
    }
    payments.value.unshift(newPay)
    
    selectedListingForBoost.value.isFeatured = true
    
    boostModalOpen.value = false
    alert(`Boost plan "${selectedBoostPlan.value.name}" successfully activated via bKash gateway. BDT ${amount} paid.`);
  }
}

const downloadInvoice = (pay) => {
  alert(`Downloading Invoice PDF for transaction ${pay.txnId}. Plan: ${pay.plan}. Amount: BDT ${pay.amount}.`);
}

const statusClasses = (status) => {
  if (status === 'Available') return 'border-emerald-200 text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 dark:border-emerald-900'
  if (status === 'Under Review') return 'border-amber-200 text-amber-700 bg-amber-50 dark:bg-amber-950/40 dark:border-amber-900'
  return 'border-rose-200 text-rose-700 bg-rose-50 dark:bg-rose-950/40 dark:border-rose-900'
}
</script>
