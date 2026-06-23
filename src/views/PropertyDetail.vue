<template>
  <div v-if="listing" class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    
    <!-- Breadcrumbs -->
    <nav class="mb-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
      <span class="hover:text-terracotta-500 cursor-pointer" @click="actions.navigateTo('home')">Home</span>
      <span class="mx-2">/</span>
      <span class="hover:text-terracotta-500 cursor-pointer" @click="actions.navigateTo('search')">Search</span>
      <span class="mx-2">/</span>
      <span class="text-slate-800 dark:text-slate-200 truncate max-w-[200px] inline-block align-bottom">{{ listing.title }}</span>
    </nav>

    <!-- Top Gallery Section (up to 10 images) -->
    <div class="relative rounded-2xl overflow-hidden bg-slate-900 border dark:border-slate-800 mb-6">
      <div class="grid grid-cols-1 md:grid-cols-4 h-[350px] md:h-[450px] gap-2">
        <!-- Main Large Photo -->
        <div class="md:col-span-2 h-full overflow-hidden relative cursor-pointer" @click="openLightbox(0)">
          <img :src="listing.photos[0]" class="h-full w-full object-cover hover:scale-102 transition duration-500" @error="handleImgError" />
        </div>
        
        <!-- Small Grid Photos -->
        <div class="hidden md:grid md:col-span-2 grid-cols-2 gap-2 h-full">
          <div 
            v-for="(photo, index) in listing.photos.slice(1, 5)" 
            :key="index"
            class="h-full overflow-hidden relative cursor-pointer"
            @click="openLightbox(index + 1)"
          >
            <img :src="photo" class="h-full w-full object-cover hover:scale-102 transition duration-500" @error="handleImgError" />
            
            <!-- More photos overlay -->
            <div 
              v-if="index === 3 && listing.photos.length > 5" 
              class="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-lg font-extrabold"
            >
              +{{ listing.photos.length - 5 }} More
            </div>
          </div>
        </div>
      </div>

      <!-- Navigation Chips Below Images -->
      <div class="absolute bottom-4 left-4 flex flex-wrap gap-2 z-10">
        <button @click="activeChip = 'photos'; openLightbox(0)" class="rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-bold text-slate-800 shadow hover:bg-white flex items-center gap-1.5">
          <Image class="h-3.5 w-3.5 text-terracotta-500" /> Photos
        </button>
        <button 
          v-if="listing.videoUrl" 
          @click="activeChip = 'video'; mediaTab = 'video'; scrollToSection('media-section')" 
          class="rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-bold text-slate-800 shadow hover:bg-white flex items-center gap-1.5"
        >
          <Play class="h-3.5 w-3.5 text-terracotta-500" /> Video Tour
        </button>
        <button @click="activeChip = 'map'; mediaTab = 'map'; scrollToSection('media-section')" class="rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-bold text-slate-800 shadow hover:bg-white flex items-center gap-1.5">
          <Map class="h-3.5 w-3.5 text-terracotta-500" /> Map Option
        </button>
        <button 
          v-if="listing.tour3dUrl" 
          @click="activeChip = '3d'; mediaTab = '3d'; scrollToSection('media-section')" 
          class="rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-bold text-slate-800 shadow hover:bg-white flex items-center gap-1.5"
        >
          <RotateCcw class="h-3.5 w-3.5 text-terracotta-500" /> 3D View
        </button>
      </div>
    </div>

    <!-- Main Content Layout Split -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <!-- Left Column: Details, Tabs, Nearby -->
      <div class="lg:col-span-2 space-y-6">
        
        <!-- Header title, location, badges -->
        <div>
          <div class="flex flex-wrap items-center gap-2 mb-2">
            <span v-if="listing.isFeatured" class="rounded bg-gradient-to-r from-amber-500 to-orange-500 px-2 py-0.5 text-[10px] font-bold text-white uppercase">Featured</span>
            <span v-if="listing.isNIDVerified" class="rounded bg-emerald-500 px-2 py-0.5 text-[10px] font-bold text-white uppercase">NID Verified</span>
            <span class="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-350 uppercase">For {{ listing.type }}</span>
          </div>
          <h1 class="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white my-0 leading-tight">
            {{ listing.title }}
          </h1>
          <p class="mt-2 text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <MapPin class="h-4 w-4 text-slate-450" />
            <span>{{ listing.area }}, {{ listing.district }}, {{ listing.division }} Division, Bangladesh</span>
          </p>
        </div>

        <!-- Metric specs board -->
        <div class="grid grid-cols-3 gap-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/20">
          <div class="text-center border-r border-slate-200 dark:border-slate-800">
            <p class="text-xs text-slate-450 uppercase font-bold">Bedrooms</p>
            <p class="text-lg font-extrabold text-slate-800 dark:text-white mt-1 flex items-center justify-center gap-1.5">
              <Bed class="h-4 w-4 text-terracotta-500" />
              {{ listing.bedrooms }}
            </p>
          </div>
          <div class="text-center border-r border-slate-200 dark:border-slate-800">
            <p class="text-xs text-slate-450 uppercase font-bold">Bathrooms</p>
            <p class="text-lg font-extrabold text-slate-800 dark:text-white mt-1 flex items-center justify-center gap-1.5">
              <Bath class="h-4 w-4 text-terracotta-500" />
              {{ listing.bathrooms }}
            </p>
          </div>
          <div class="text-center">
            <p class="text-xs text-slate-450 uppercase font-bold">Total Area</p>
            <p class="text-lg font-extrabold text-slate-800 dark:text-white mt-1 flex items-center justify-center gap-1.5">
              <Maximize2 class="h-4 w-4 text-terracotta-500" />
              {{ listing.size }} sqft
            </p>
          </div>
        </div>

        <!-- Detail Tabs (Overview / Amenities / Location / Reviews) -->
        <div class="border-b border-slate-200 dark:border-slate-800">
          <nav class="-mb-px flex gap-6">
            <button 
              v-for="tab in ['overview', 'amenities', 'location', 'reviews']" 
              :key="tab"
              @click="activeTab = tab"
              class="border-b-2 py-4 text-sm font-bold capitalize transition"
              :class="activeTab === tab ? 'border-terracotta-500 text-terracotta-500' : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'"
            >
              {{ tab }}
            </button>
          </nav>
        </div>

        <!-- Tab Content: Overview -->
        <div v-if="activeTab === 'overview'" class="space-y-4 text-slate-650 dark:text-slate-350 text-sm leading-relaxed">
          <p>{{ listing.description }}</p>
          
          <div class="border-t pt-4 border-slate-100 dark:border-slate-800">
            <h4 class="font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-1">
              <Calendar class="h-4 w-4 text-terracotta-500" />
              Availability Calendar
            </h4>
            <p class="text-xs text-slate-500">
              Landlord available-from date: <span class="font-bold text-slate-800 dark:text-white">{{ formatDate(listing.availableFrom) }}</span>.
            </p>
            
            <!-- Simple Mock Calendar -->
            <div class="mt-3 grid grid-cols-7 gap-1 max-w-xs text-center border p-2 rounded-xl bg-white dark:bg-slate-900 dark:border-slate-800 text-[10px]">
              <span v-for="day in ['S', 'M', 'T', 'W', 'T', 'F', 'S']" :key="day" class="font-bold text-slate-400">{{ day }}</span>
              <span v-for="n in 5" :key="'blank'+n" class="opacity-0">1</span>
              <span 
                v-for="n in 30" 
                :key="n"
                class="py-1 rounded cursor-pointer"
                :class="n >= 15 ? 'bg-emerald-50 text-emerald-700 font-bold dark:bg-emerald-950/30' : 'bg-slate-100 text-slate-400 line-through dark:bg-slate-800'"
              >
                {{ n }}
              </span>
            </div>
            <p class="text-[10px] text-slate-400 mt-2">Green dates indicate listed property availability.</p>
          </div>
        </div>

        <!-- Tab Content: Amenities -->
        <div v-if="activeTab === 'amenities'" class="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div 
            v-for="amenity in ['24/7 Security watch', 'Electricity generator backup', 'Elevator Lift access', 'Constant Gas supply', 'South-facing Balcony', 'Dedicated Parking Space']" 
            :key="amenity"
            class="flex items-center gap-2 p-2.5 rounded-xl border border-slate-100 bg-slate-50/20 dark:border-slate-800 dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-300"
          >
            <Check class="h-4 w-4 text-emerald-500" />
            <span>{{ amenity }}</span>
          </div>
        </div>

        <!-- Tab Content: Location & Nearby Places (Google Places API mock) -->
        <div v-if="activeTab === 'location'" class="space-y-4">
          <div id="location-section" class="h-60 rounded-xl overflow-hidden border">
            <!-- Reuse our mock map viewer concept with just 1 pin centered -->
            <div class="relative w-full h-full bg-sky-50 dark:bg-slate-900 pattern-bg flex items-center justify-center">
              <svg class="absolute inset-0 w-full h-full opacity-35 stroke-slate-200 dark:stroke-slate-800" stroke-width="1"><rect width="100%" height="100%" fill="url(#grid)" /></svg>
              <div class="flex flex-col items-center cursor-pointer">
                <div class="bg-terracotta-500 text-white font-extrabold text-[10px] px-3 py-1 rounded-full shadow-lg border border-terracotta-600 animate-bounce">
                  ৳ {{ listing.price.toLocaleString() }}
                </div>
                <div class="w-2.5 h-2.5 bg-terracotta-500 rotate-45 -mt-1.5"></div>
              </div>
            </div>
          </div>

          <div>
            <h4 class="font-bold text-slate-800 dark:text-white text-sm mb-3 flex items-center gap-1.5">
              <Compass class="h-4 w-4 text-terracotta-500" />
              Places Nearby (Google Places Mock)
            </h4>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div v-for="place in nearby" :key="place.name" class="p-2.5 rounded-xl border bg-slate-50/30 dark:bg-slate-950/10 flex flex-col justify-between">
                <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{{ place.type }}</span>
                <span class="font-bold text-slate-800 dark:text-slate-200 mt-1 truncate">{{ place.name }}</span>
                <span class="text-[10px] text-terracotta-500 font-semibold mt-0.5">{{ place.distance }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Tab Content: Reviews -->
        <div v-if="activeTab === 'reviews'" class="space-y-4">
          <div class="flex items-center justify-between border-b pb-3 dark:border-slate-800">
            <div>
              <p class="text-xs text-slate-400 font-bold uppercase">Average Rating</p>
              <div class="flex items-center gap-2 mt-1">
                <span class="text-3xl font-extrabold text-slate-900 dark:text-white">{{ listing.rating > 0 ? listing.rating : 'N/A' }}</span>
                <div>
                  <div class="flex text-amber-400">
                    <Star v-for="i in 5" :key="i" class="h-3.5 w-3.5 fill-current" :class="{'opacity-25': i > Math.round(listing.rating)}" />
                  </div>
                  <span class="text-[10px] text-slate-400">{{ listing.reviews.length }} Reviews</span>
                </div>
              </div>
            </div>
            
            <button 
              @click="showReviewModal = true"
              class="rounded-full bg-slate-900 hover:bg-slate-800 px-4 py-2 text-xs font-bold text-white transition dark:bg-slate-800 dark:hover:bg-slate-700"
            >
              Write Review
            </button>
          </div>

          <div v-for="rev in listing.reviews" :key="rev.id" class="p-4 rounded-2xl border dark:border-slate-800 space-y-2">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-slate-800 dark:text-slate-200">{{ rev.user }}</span>
              <span class="text-slate-400">{{ rev.date }}</span>
            </div>
            <div class="flex text-amber-400">
              <Star v-for="i in 5" :key="i" class="h-3 w-3 fill-current" :class="{'opacity-25': i > rev.rating}" />
            </div>
            <p class="text-xs text-slate-600 dark:text-slate-400 leading-normal">{{ rev.comment }}</p>
          </div>
          
          <div v-if="listing.reviews.length === 0" class="py-10 text-center text-xs text-slate-400">
            No tenant reviews posted yet. Move-in verification required to post.
          </div>
        </div>        <!-- Walkthrough Video, Map, and 3D Tour Workspace -->
        <div id="media-section" class="border-t pt-6 border-slate-200 dark:border-slate-800 space-y-4">
          <div class="flex items-center justify-between border-b pb-3 dark:border-slate-800 flex-wrap gap-2">
            <h3 class="font-display font-extrabold text-slate-850 dark:text-slate-100 text-base my-0">Media, Location & 3D Walkthrough</h3>
            <!-- Toggles -->
            <div class="flex rounded-lg bg-slate-100 p-0.5 dark:bg-slate-850">
              <button 
                @click="mediaTab = 'map'" 
                class="rounded px-3 py-1 text-[11px] font-bold transition flex items-center gap-1 cursor-pointer"
                :class="mediaTab === 'map' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'"
              >
                <Map class="h-3 w-3 text-terracotta-500" /> Map View
              </button>
              <button 
                @click="mediaTab = 'video'" 
                class="rounded px-3 py-1 text-[11px] font-bold transition flex items-center gap-1 cursor-pointer"
                :class="mediaTab === 'video' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'"
              >
                <Play class="h-3 w-3 text-terracotta-500" /> Video Tour
              </button>
              <button 
                @click="mediaTab = '3d'" 
                class="rounded px-3 py-1 text-[11px] font-bold transition flex items-center gap-1 cursor-pointer"
                :class="mediaTab === '3d' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'"
              >
                <RotateCcw class="h-3 w-3 text-terracotta-500" /> 3D View
              </button>
            </div>
          </div>

          <!-- Active Workspace -->
          <div class="relative w-full h-[350px] sm:h-[420px] rounded-2xl border overflow-hidden bg-slate-900 dark:border-slate-800">
            <!-- Map View Workspace -->
            <div v-if="mediaTab === 'map'" class="w-full h-full relative">
              <MapViewer :listings="[listing]" />
            </div>

            <!-- Video Tour Workspace -->
            <div v-else-if="mediaTab === 'video'" class="w-full h-full relative flex items-center justify-center bg-black">
              <video v-if="listing.videoUrl" controls class="w-full h-full object-contain">
                <source :src="listing.videoUrl" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div v-else class="text-center text-slate-400 text-xs">
                <Play class="h-10 w-10 text-slate-500 mx-auto mb-2" />
                No walkthrough video available for this property.
              </div>
            </div>

            <!-- 3D Tour Workspace -->
            <div v-else-if="mediaTab === '3d'" class="w-full h-full relative">
              <iframe 
                v-if="listing.tour3dUrl" 
                src="https://my.matterport.com/show/?m=JGPmBB676P8" 
                class="w-full h-full border-0 absolute inset-0"
                allowfullscreen
              ></iframe>
              <div v-else class="w-full h-full flex flex-col items-center justify-center text-slate-400 text-xs">
                <RotateCcw class="h-10 w-10 text-slate-500 mx-auto mb-2" />
                No 3D Virtual tour link available.
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- Right Column: Sticky Sidebar -->
      <div class="lg:sticky lg:top-24 space-y-6 h-fit">
        
        <!-- Contact Card -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg dark:border-slate-850 dark:bg-slate-900 space-y-4">
          <div class="flex items-center gap-3">
            <div class="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 font-extrabold text-sm dark:text-slate-250">
              {{ listing.landlordName.charAt(0) }}
            </div>
            <div>
              <div class="flex items-center gap-1.5">
                <h3 class="font-bold text-sm text-slate-800 dark:text-slate-100">{{ listing.landlordName }}</h3>
                <ShieldCheck v-if="listing.isNIDVerified" class="h-4 w-4 text-emerald-500" title="Verified Landlord" />
              </div>
              <p class="text-[10px] text-slate-450">Landlord member since 2025</p>
            </div>
          </div>

          <!-- Phone Number Visibility Controller -->
          <div class="rounded-xl bg-slate-50 p-4 text-center dark:bg-slate-950/20">
            <p class="text-[10px] uppercase font-bold text-slate-400">Landlord Phone Number</p>
            
            <div class="mt-2 flex items-center justify-center gap-2">
              <span class="text-base font-extrabold text-slate-800 dark:text-white font-mono">
                {{ isRevealed ? listing.landlordPhone : '01X-XXXXXXX' }}
              </span>
              <button 
                v-if="!isRevealed" 
                @click="isRevealed = true"
                class="rounded bg-terracotta-50 px-2 py-1 text-[10px] font-bold text-terracotta-600 hover:bg-terracotta-100 dark:bg-terracotta-950 dark:text-terracotta-400"
              >
                Reveal
              </button>
            </div>
            <p v-if="!isRevealed" class="text-[9px] text-slate-400 mt-1">Available only to registered accounts.</p>
          </div>

          <!-- Multi-Option Contact CTAs -->
          <div class="grid grid-cols-1 gap-2.5">
            <a 
              :href="'tel:' + (isRevealed ? listing.landlordPhone : '#')"
              class="w-full rounded-xl bg-gradient-to-r from-terracotta-500 to-terracotta-600 hover:from-terracotta-600 hover:to-terracotta-700 text-center py-2.5 text-xs font-bold text-white shadow-sm flex items-center justify-center gap-1.5 transition active:scale-98"
            >
              <Phone class="h-3.5 w-3.5" /> Call Landlord
            </a>
            
            <a 
              :href="'https://wa.me/' + listing.landlordWhatsApp + '?text=Hi! I am interested in your property listing: ' + encodeURIComponent(listing.title)"
              target="_blank"
              class="w-full rounded-xl border border-emerald-500 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 text-center py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-98"
            >
              <MessageCircleCode class="h-3.5 w-3.5" /> Chat on WhatsApp
            </a>

            <a 
              :href="'mailto:' + listing.landlordEmail"
              class="w-full rounded-xl border border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-center py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-98"
            >
              <Mail class="h-3.5 w-3.5 text-slate-400" /> Send Email
            </a>
          </div>

          <!-- Save/Watchlist Button -->
          <button 
            @click="actions.toggleSaveListing(listing.id)"
            class="w-full rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300 text-xs font-semibold py-2 transition"
          >
            {{ store.watchlist.includes(listing.id) ? 'Saved in Watchlist' : 'Save to Watchlist' }}
          </button>
        </div>

        <!-- Tenant Safety Tips -->
        <div class="rounded-2xl border border-slate-200 p-5 bg-slate-50 dark:border-slate-850 dark:bg-slate-950/20 space-y-3">
          <h3 class="font-bold text-xs text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
            <ShieldAlert class="h-4 w-4 text-terracotta-500" />
            Safety Tips for Tenants
          </h3>
          <ul class="text-xs text-slate-550 leading-relaxed space-y-2 list-disc list-inside">
            <li>Never pay booking advance payments before physically visiting the flat.</li>
            <li>Request to verify Landlord NID badge and ownership paper logs beforehand.</li>
            <li>Ensure you receive a written tenancy contract matching security deposits.</li>
            <li>Report listing to Admin if details look fake or landlord requests cash transfers blindly.</li>
          </ul>
        </div>

      </div>

    </div>

    <!-- Similar Properties Section (3-4 items) -->
    <div class="border-t pt-8 mt-10 border-slate-200 dark:border-slate-800 space-y-6">
      <div class="flex items-baseline justify-between">
        <h3 class="font-display font-extrabold text-slate-900 dark:text-white text-xl">Similar Properties You May Like</h3>
        <button @click="actions.navigateTo('search')" class="text-xs font-semibold text-terracotta-500 hover:underline">Explore all</button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <PropertyCard 
          v-for="sim in similarListings" 
          :key="sim.id"
          :listing="sim"
        />
      </div>
    </div>

    <!-- Image Lightbox Modal Component (up to 10 images) -->
    <div 
      v-if="lightboxOpen"
      class="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex flex-col items-center justify-center p-4"
    >
      <button @click="lightboxOpen = false" class="absolute top-6 right-6 text-white hover:opacity-85 text-2xl font-bold">×</button>
      <div class="relative max-w-4xl w-full flex items-center justify-center">
        
        <button 
          @click="prevPhoto"
          class="absolute left-2 text-white/80 hover:text-white text-3xl font-extrabold"
        >
          ‹
        </button>

        <img :src="listing.photos[lightboxIndex]" class="max-h-[80vh] max-w-full rounded-lg object-contain" @error="handleImgError" />

        <button 
          @click="nextPhoto"
          class="absolute right-2 text-white/80 hover:text-white text-3xl font-extrabold"
        >
          ›
        </button>
      </div>
      <p class="text-white text-xs mt-4">Photo {{ lightboxIndex + 1 }} of {{ listing.photos.length }}</p>
    </div>

    <!-- Review Submission Dialog Modal -->
    <div 
      v-if="showReviewModal"
      class="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div class="bg-white rounded-2xl p-6 max-w-md w-full dark:bg-slate-900 border dark:border-slate-800 space-y-4 shadow-2xl">
        <div class="flex items-center justify-between">
          <h3 class="font-display font-bold text-slate-800 dark:text-white text-base">Write a Review</h3>
          <button @click="showReviewModal = false" class="text-slate-400 hover:text-slate-600 font-bold">×</button>
        </div>

        <div>
          <label class="block text-xs font-bold uppercase text-slate-450 mb-1">Rating</label>
          <div class="flex gap-1 text-amber-400">
            <Star 
              v-for="i in 5" 
              :key="i"
              @click="newReviewRating = i"
              class="h-6 w-6 cursor-pointer hover:scale-105 transition"
              :class="i <= newReviewRating ? 'fill-current' : 'opacity-25'"
            />
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold uppercase text-slate-455 mb-1">Comment</label>
          <textarea 
            v-model="newReviewComment"
            rows="3"
            class="w-full rounded-xl border border-slate-200 p-3 text-xs outline-none focus:border-terracotta-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-350"
            placeholder="Write details about the flat, water supply, building amenities, landlord behavior..."
          ></textarea>
        </div>

        <div class="flex justify-end gap-2.5">
          <button @click="showReviewModal = false" class="px-4 py-2 rounded-full border text-xs font-semibold hover:bg-slate-50 text-slate-500 dark:border-slate-800">Cancel</button>
          <button @click="submitReview" class="px-5 py-2 rounded-full bg-terracotta-505 text-white bg-terracotta-500 text-xs font-bold">Submit</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Image, Play, Map, RotateCcw, Bed, Bath, Maximize2, MapPin, Check, Star, Phone, MessageCircleCode, Mail, ShieldAlert, ShieldCheck, Calendar, Compass } from '@lucide/vue'
import { store, actions } from '../store/mockStore.js'
import PropertyCard from '../components/PropertyCard.vue'
import MapViewer from '../components/MapViewer.vue'

const activeChip = ref('photos')
const activeTab = ref('overview')
const mediaTab = ref('map')
const isRevealed = ref(false)

const lightboxOpen = ref(false)
const lightboxIndex = ref(0)

const showReviewModal = ref(false)
const newReviewRating = ref(5)
const newReviewComment = ref('')

const listing = computed(() => {
  return store.listings.find(l => l.id === store.selectedListingId) || store.listings[0]
})

const similarListings = computed(() => {
  return store.listings.filter(l => l.id !== listing.value.id).slice(0, 3)
})

const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A'
  const options = { year: 'numeric', month: 'long', day: 'numeric' }
  return new Date(dateStr).toLocaleDateString('en-US', options)
}

// Places nearby mock checklist
const nearby = [
  { name: 'Gulshan High School & College', type: 'School', distance: '300m (4 mins)' },
  { name: 'United Hospital Limited', type: 'Hospital', distance: '1.2 km (8 mins)' },
  { name: 'Mutual Trust Bank', type: 'Bank', distance: '150m (2 mins)' },
  { name: 'Gulshan Azad Mosque', type: 'Prayer', distance: '450m (6 mins)' }
]

const openLightbox = (index) => {
  lightboxIndex.value = index
  lightboxOpen.value = true
}

const prevPhoto = () => {
  if (lightboxIndex.value > 0) {
    lightboxIndex.value--
  } else {
    lightboxIndex.value = listing.value.photos.length - 1
  }
}

const nextPhoto = () => {
  if (lightboxIndex.value < listing.value.photos.length - 1) {
    lightboxIndex.value++
  } else {
    lightboxIndex.value = 0
  }
}

const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
}

const submitReview = () => {
  if (!newReviewComment.value.trim()) {
    alert('Please enter a review description.')
    return
  }
  actions.addReview(listing.value.id, {
    rating: newReviewRating.value,
    comment: newReviewComment.value
  })
  showReviewModal.value = false
  newReviewComment.value = ''
  newReviewRating.value = 5
}

const handleImgError = (event) => {
  const fallback = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'
  if (event.target.src !== fallback) {
    event.target.src = fallback
  }
}
</script>
