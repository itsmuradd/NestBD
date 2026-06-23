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
          <span class="inline-flex items-center text-[9px] text-emerald-400 mt-1">
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-400 inline-block mr-1 animate-pulse"></span>
            Super Admin
          </span>
        </div>
      </div>
      <!-- Sidebar Menu Navigation -->
      <nav class="flex-grow p-2 space-y-1 text-xs">
        <button @click="scrollToSection('dashboard-top')" class="w-full flex items-center gap-3 px-3 py-2 rounded bg-blue-650 text-white font-bold shadow-sm text-left cursor-pointer">
          <LayoutDashboard class="h-4 w-4" />
          <span>Dashboard</span>
        </button>
        <button @click="scrollToSection('approval-queue-section')" class="w-full flex items-center gap-3 px-3 py-2 rounded hover:bg-slate-700 hover:text-white transition text-left cursor-pointer">
          <Building class="h-4 w-4 text-blue-400" />
          <span>Approval Queue</span>
        </button>
        <button @click="scrollToSection('nid-verifications-section')" class="w-full flex items-center gap-3 px-3 py-2 rounded hover:bg-slate-700 hover:text-white transition text-left cursor-pointer">
          <ShieldCheck class="h-4 w-4 text-emerald-400" />
          <span>Landlord NIDs</span>
        </button>
        <button @click="scrollToSection('moderator-log-section')" class="w-full flex items-center gap-3 px-3 py-2 rounded hover:bg-slate-700 hover:text-white transition text-left cursor-pointer">
          <AlertTriangle class="h-4 w-4 text-rose-400" />
          <span>Platform Flags</span>
        </button>
      </nav>
      <!-- Sidebar Footer Info -->
      <div class="p-3 text-[9px] text-slate-500 border-t border-slate-700">
        NestBD LTE Admin v3.2.0
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-grow flex flex-col min-w-0">
      <!-- Breadcrumb Header Navbar -->
      <header class="h-14 bg-white border-b flex items-center justify-between px-6 dark:bg-slate-900 dark:border-slate-800 shrink-0">
        <div class="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          <span>Home</span>
          <span>/</span>
          <span class="text-slate-700 dark:text-slate-300">Admin Dashboard</span>
        </div>
        <div class="text-[10px] bg-slate-100 dark:bg-slate-850 px-2 py-0.5 rounded text-slate-500">Ops Mode</div>
      </header>

      <!-- Main body layout -->
      <div class="flex-grow p-6 space-y-6 overflow-y-auto max-h-[620px]">
        <div id="dashboard-top">
          <h2 class="text-xl font-display font-black text-slate-900 dark:text-white my-0 leading-tight">System Operations Desk</h2>
          <p class="text-xs text-slate-500 mt-1">Platform-wide content moderation, NID approvals, and platform metrics.</p>
        </div>

        <!-- Info Boxes Grid (Classic AdminLTE widgets) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <!-- Info Box 1 -->
          <div class="bg-white border rounded-xl shadow-sm flex overflow-hidden dark:bg-slate-900 dark:border-slate-800">
            <span class="w-14 bg-blue-500 flex items-center justify-center text-white shrink-0">
              <Building class="h-5 w-5" />
            </span>
            <div class="p-3 flex flex-col justify-center min-w-0">
              <span class="text-[9px] font-bold uppercase tracking-wider text-slate-400 block truncate">Active Listings</span>
              <h4 class="font-mono font-black text-slate-800 dark:text-white text-base my-0.5 leading-none">{{ store.listings.length }}</h4>
            </div>
          </div>
          <!-- Info Box 2 -->
          <div class="bg-white border rounded-xl shadow-sm flex overflow-hidden dark:bg-slate-900 dark:border-slate-800">
            <span class="w-14 bg-teal-500 flex items-center justify-center text-white shrink-0">
              <Users class="h-5 w-5" />
            </span>
            <div class="p-3 flex flex-col justify-center min-w-0">
              <span class="text-[9px] font-bold uppercase tracking-wider text-slate-400 block truncate">Registered Users</span>
              <h4 class="font-mono font-black text-slate-800 dark:text-white text-base my-0.5 leading-none">485</h4>
            </div>
          </div>
          <!-- Info Box 3 -->
          <div class="bg-white border rounded-xl shadow-sm flex overflow-hidden dark:bg-slate-900 dark:border-slate-800">
            <span class="w-14 bg-amber-500 flex items-center justify-center text-white shrink-0">
              <MessageSquare class="h-5 w-5" />
            </span>
            <div class="p-3 flex flex-col justify-center min-w-0">
              <span class="text-[9px] font-bold uppercase tracking-wider text-slate-400 block truncate">Database Inquiries</span>
              <h4 class="font-mono font-black text-slate-800 dark:text-white text-base my-0.5 leading-none">{{ activeInquiries }}</h4>
            </div>
          </div>
          <!-- Info Box 4 -->
          <div class="bg-white border rounded-xl shadow-sm flex overflow-hidden dark:bg-slate-900 dark:border-slate-800">
            <span class="w-14 bg-red-500 flex items-center justify-center text-white shrink-0">
              <Sparkles class="h-5 w-5" />
            </span>
            <div class="p-3 flex flex-col justify-center min-w-0">
              <span class="text-[9px] font-bold uppercase tracking-wider text-slate-400 block truncate">Premium Boosts</span>
              <h4 class="font-mono font-black text-slate-800 dark:text-white text-base my-0.5 leading-none">{{ activeBoostsCount }}</h4>
            </div>
          </div>
        </div>

        <!-- Listing Approval Table Card with Blue top border -->
        <div id="approval-queue-section" class="bg-white border rounded-xl shadow-sm overflow-hidden dark:bg-slate-900 dark:border-slate-800 border-t-4 border-t-blue-500">
          <div class="border-b px-4 py-3 flex items-center justify-between dark:border-slate-800">
            <h3 class="text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider my-0">Property Listing Approval Queue</h3>
            <span class="rounded bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400">{{ store.pendingListings.length }} Pending</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="bg-slate-50 text-[9px] font-bold uppercase tracking-wider text-slate-400 border-b dark:bg-slate-950 dark:border-slate-850">
                  <th class="px-4 py-2.5">Property Name</th>
                  <th class="px-4 py-2.5">Landlord</th>
                  <th class="px-4 py-2.5">Details</th>
                  <th class="px-4 py-2.5">Price</th>
                  <th class="px-4 py-2.5 text-center">Featured Boost</th>
                  <th class="px-4 py-2.5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-xs dark:divide-slate-850">
                <tr v-for="listing in store.pendingListings" :key="listing.id" class="hover:bg-slate-50/50 dark:hover:bg-slate-950/20">
                  <td class="px-4 py-3 max-w-xs">
                    <div class="flex items-center gap-3">
                      <img :src="listing.photos[0]" class="h-8 w-11 rounded object-cover" />
                      <span class="font-bold text-slate-800 dark:text-slate-200 block truncate">{{ listing.title }}</span>
                    </div>
                  </td>
                  <td class="px-4 py-3">
                    <p class="font-semibold text-slate-700 dark:text-slate-300 my-0 leading-tight">{{ listing.landlordName }}</p>
                    <p class="text-[10px] text-slate-400 font-mono my-0">{{ listing.landlordPhone }}</p>
                  </td>
                  <td class="px-4 py-3 text-slate-500 dark:text-slate-400">
                    {{ listing.bedrooms }} Bed • {{ listing.size }} sqft • {{ listing.area }}
                  </td>
                  <td class="px-4 py-3 font-bold font-mono text-slate-800 dark:text-white">
                    ৳ {{ listing.price.toLocaleString() }}
                  </td>
                  <td class="px-4 py-3 text-center">
                    <span 
                      v-if="listing.isFeatured" 
                      class="rounded bg-gradient-to-r from-amber-500 to-orange-500 px-2 py-0.5 text-[9px] font-bold text-white uppercase"
                    >
                      Boosted
                    </span>
                    <span v-else class="text-slate-400">-</span>
                  </td>
                  <td class="px-4 py-3">
                    <div class="flex items-center justify-center gap-1.5">
                      <button 
                        @click="actions.approveListing(listing.id)"
                        class="rounded bg-emerald-500 hover:bg-emerald-600 px-2.5 py-1 text-[10px] font-bold text-white transition cursor-pointer"
                      >
                        Approve
                      </button>
                      <button 
                        @click="actions.rejectListing(listing.id)"
                        class="rounded bg-rose-500 hover:bg-rose-600 px-2.5 py-1 text-[10px] font-bold text-white transition cursor-pointer"
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
                <tr v-if="store.pendingListings.length === 0">
                  <td colspan="6" class="px-4 py-8 text-center text-slate-400 dark:text-slate-500">
                    All property listing queues are clear!
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Landlord NID Approvals Panel (Teal top border) -->
          <div id="nid-verifications-section" class="bg-white border rounded-xl shadow-sm overflow-hidden dark:bg-slate-900 dark:border-slate-800 border-t-4 border-t-teal-500">
            <div class="border-b px-4 py-3 flex items-center justify-between dark:border-slate-800">
              <h3 class="text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider my-0">NID Landlord Verifications</h3>
              <span class="text-[10px] font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded dark:bg-teal-950/40 dark:text-teal-400">Green Badge Queue</span>
            </div>

            <div class="divide-y divide-slate-100 dark:divide-slate-800 text-xs p-4 space-y-4">
              <div 
                v-for="req in pendingNIDRequests" 
                :key="req.id" 
                class="flex items-start justify-between gap-4 pt-3 first:pt-0"
              >
                <div>
                  <p class="font-bold text-slate-800 dark:text-slate-200 my-0 leading-tight">{{ req.landlordName }}</p>
                  <p class="text-[10px] text-slate-400 mt-1 mb-0">NID Number: <span class="font-mono font-bold">{{ req.nidNumber }}</span></p>
                  <button @click="previewDoc(req)" class="text-[10px] text-blue-500 hover:underline font-bold mt-1 inline-block">Preview doc upload</button>
                </div>
                
                <div class="flex gap-1">
                  <button 
                    @click="actions.approveNID(req.id)"
                    class="rounded bg-emerald-500 hover:bg-emerald-600 px-2 py-1 text-[10px] font-bold text-white transition cursor-pointer"
                  >
                    Approve
                  </button>
                  <button 
                    @click="actions.rejectNID(req.id)"
                    class="rounded bg-rose-500 hover:bg-rose-600 px-2 py-1 text-[10px] font-bold text-white transition cursor-pointer"
                  >
                    Deny
                  </button>
                </div>
              </div>
              <div v-if="pendingNIDRequests.length === 0" class="py-6 text-center text-slate-400 dark:text-slate-500">
                No pending NID requests.
              </div>
            </div>
          </div>

          <!-- Moderation Flag Log Panel (Red top border) -->
          <div id="moderator-log-section" class="bg-white border rounded-xl shadow-sm overflow-hidden dark:bg-slate-900 dark:border-slate-800 border-t-4 border-t-red-500">
            <div class="border-b px-4 py-3 dark:border-slate-800">
              <h3 class="text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider my-0">Reports & Flags Moderator Log</h3>
            </div>

            <div class="divide-y divide-slate-100 dark:divide-slate-800 text-xs p-4 space-y-4">
              <div 
                v-for="rep in store.reports" 
                :key="rep.id" 
                class="flex items-start justify-between gap-4 pt-3 first:pt-0"
              >
                <div>
                  <p class="font-bold text-slate-850 dark:text-slate-200 my-0 leading-tight">Listing Flagged: ID #{{ rep.listingId }}</p>
                  <p class="text-[10px] text-slate-450 mt-1 mb-0">Reason: <span class="font-semibold text-rose-500">"{{ rep.reason }}"</span></p>
                  <p class="text-[9px] text-slate-400 mt-1">Reported by: {{ rep.reportedBy }}</p>
                </div>
                
                <div class="flex gap-1 shrink-0">
                  <button 
                    @click="moderateReport(rep.id, 'remove')"
                    class="rounded bg-rose-550 hover:bg-rose-600 px-2.5 py-1 text-[10px] font-bold text-white transition cursor-pointer"
                  >
                    Delete Flat
                  </button>
                  <button 
                    @click="moderateReport(rep.id, 'dismiss')"
                    class="rounded bg-slate-105 hover:bg-slate-200 px-2.5 py-1 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300 transition cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
              <div v-if="store.reports.length === 0" class="py-6 text-center text-slate-400 dark:text-slate-500">
                No active flags or moderation logs.
              </div>
            </div>
          </div>
        </div>

        <!-- platform visual analytics mockup -->
        <div class="bg-white border rounded-xl p-4 shadow-sm dark:bg-slate-900 dark:border-slate-800 space-y-3">
          <h3 class="text-xs font-bold text-slate-750 dark:text-slate-200 my-0 uppercase tracking-wide">Monthly Platform Traffic Analysis</h3>
          <div class="relative w-full h-40 bg-slate-50 dark:bg-slate-950/45 rounded-lg p-3 border dark:border-slate-800">
            <svg class="w-full h-full" viewBox="0 0 600 120">
              <g stroke="#e2e8f0" stroke-width="0.5" class="dark:stroke-slate-800">
                <line x1="0" y1="20" x2="600" y2="20" />
                <line x1="0" y1="60" x2="600" y2="60" />
                <line x1="0" y1="100" x2="600" y2="100" />
              </g>
              <path 
                d="M 50 100 Q 150 70 250 40 T 450 90 T 550 20" 
                fill="none" 
                stroke="#3b82f6" 
                stroke-width="3" 
                stroke-linecap="round"
              />
              <path 
                d="M 50 110 Q 150 95 250 80 T 450 100 T 550 70" 
                fill="none" 
                stroke="#94a3b8" 
                stroke-dasharray="3"
                stroke-width="1.5" 
                stroke-linecap="round"
              />
              <circle cx="550" cy="20" r="3.5" fill="#3b82f6" />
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
          <div class="flex justify-center gap-4 text-[10px] font-semibold text-slate-500">
            <span class="flex items-center gap-1"><span class="h-2 w-2 rounded bg-blue-500 inline-block"></span>Page Traffic</span>
            <span class="flex items-center gap-1"><span class="h-2 w-2 rounded bg-slate-405 inline-block"></span>Tenant Leads</span>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { LayoutDashboard, Building, ShieldCheck, AlertTriangle, Users, MessageSquare, Sparkles } from '@lucide/vue'
import { store, actions } from '../store/mockStore.js'

const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

const activeInquiries = computed(() => {
  return store.listings.reduce((acc, curr) => acc + curr.inquiries, 0)
})

const activeBoostsCount = computed(() => {
  return store.listings.filter(l => l.isFeatured).length
})

const pendingNIDRequests = computed(() => {
  return store.nidVerificationRequests.filter(r => r.status === 'Pending')
})

const previewDoc = (req) => {
  alert(`Previewing NID Document for Landlord: "${req.landlordName}". Document File: ${req.fileUrl}. NID Number: ${req.nidNumber}.`);
}

const moderateReport = (reportId, action) => {
  const rep = store.reports.find(r => r.id === reportId)
  if (rep) {
    if (action === 'remove') {
      actions.deleteListing(rep.listingId)
      alert(`Property flat listing ID #${rep.listingId} removed due to moderation report.`);
    } else {
      alert(`Moderation report ID #${reportId} dismissed.`);
    }
    store.reports = store.reports.filter(r => r.id !== reportId)
  }
}
</script>
