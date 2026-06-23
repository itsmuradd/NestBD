<template>
  <div class="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
    <!-- Navbar component -->
    <Navbar />

    <!-- Core Page Content Wrapper -->
    <main class="flex-grow">
      
      <!-- PAGE: HOME -->
      <div v-if="store.currentPage === 'home'" class="pb-16 space-y-20">
        
        <!-- Redesigned Hero Section (Center-aligned, modern design) -->
        <div class="relative overflow-hidden bg-slate-950 text-white min-h-[580px] flex items-center justify-center">
          <div class="absolute inset-0 z-0">
            <img 
              src="./assets/hero.png" 
              class="w-full h-full object-cover opacity-65 filter brightness-75 scale-102"
              alt="NestBD Bangladesh Properties"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
          </div>

          <div class="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center space-y-8 flex flex-col items-center">
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-tight max-w-3xl">
              Your Trusted Platform to Rent & Sell <span class="text-gradient">Properties</span> Easily
            </h1>
            
            <p class="text-xs sm:text-sm text-slate-300 max-w-lg leading-relaxed">
              Find location-aware listings, verify landlords via NID, and enjoy a premium discovery experience with our terracotta map view.
            </p>

            <!-- Search Wrapper: Tabs + Search Bar -->
            <div class="w-full max-w-2xl bg-white/5 backdrop-blur-md border border-white/10 p-2.5 rounded-3xl shadow-2xl flex flex-col items-center gap-3">
              <!-- Toggle Tabs for To Rent and For Sale -->
              <div class="flex rounded-2xl bg-slate-900/60 p-1 border border-white/5">
                <button 
                  @click="heroType = 'rent'"
                  class="rounded-xl px-5 py-1.5 text-[10px] sm:text-xs font-bold uppercase transition duration-300"
                  :class="heroType === 'rent' ? 'bg-terracotta-500 text-white shadow-md' : 'text-slate-400 hover:text-white'"
                >
                  To Rent
                </button>
                <button 
                  @click="heroType = 'sale'"
                  class="rounded-xl px-5 py-1.5 text-[10px] sm:text-xs font-bold uppercase transition duration-300"
                  :class="heroType === 'sale' ? 'bg-terracotta-500 text-white shadow-md' : 'text-slate-400 hover:text-white'"
                >
                  For Sale
                </button>
              </div>

              <!-- Search Bar -->
              <div class="w-full flex flex-col sm:flex-row gap-2">
                <!-- Location Input -->
                <div class="flex-1 relative">
                  <Search class="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  <input 
                    v-model="heroQuery"
                    type="text" 
                    placeholder="Search Location (e.g. Gulshan, Dhanmondi, Sylhet)..."
                    class="w-full bg-slate-900/40 border border-white/5 pl-10 pr-4 py-3 text-xs sm:text-sm text-white placeholder:text-slate-400 outline-none rounded-2xl focus:border-terracotta-500/50 transition"
                    @keyup.enter="runAdvancedHeroSearch"
                  />
                </div>

                <!-- Category Select Dropdown -->
                <div class="relative min-w-[140px]">
                  <select 
                    v-model="heroCategory"
                    class="w-full appearance-none bg-slate-900/40 border border-white/5 pl-4 pr-8 py-3 text-xs sm:text-sm text-slate-300 outline-none rounded-2xl focus:border-terracotta-500/50 transition cursor-pointer"
                  >
                    <option value="All" class="text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900">Select Property</option>
                    <option value="Flat" class="text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900">Flat</option>
                    <option value="House" class="text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900">House</option>
                    <option value="Single Room" class="text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900">Single Room</option>
                    <option value="Office Space" class="text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900">Office Space</option>
                  </select>
                  <ChevronDown class="absolute right-3 top-3.5 h-4 w-4 text-slate-450 pointer-events-none" />
                </div>

                <!-- Action Buttons Wrapper -->
                <div class="flex gap-2 w-full sm:w-auto">
                  <!-- Search Button (Icon only) -->
                  <button 
                    @click="runAdvancedHeroSearch"
                    class="flex-1 sm:flex-none rounded-2xl bg-gradient-to-r from-terracotta-500 to-terracotta-600 p-3.5 text-white shadow-md hover:from-terracotta-600 hover:to-terracotta-700 transition flex items-center justify-center active:scale-95 cursor-pointer"
                    title="Search"
                  >
                    <Search class="h-4.5 w-4.5" />
                  </button>

                  <!-- Ask AI Button (Right beside it) -->
                  <button 
                    @click="actions.navigateTo('ai-search')"
                    class="flex-2 sm:flex-none rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-650 px-5 py-3 text-xs font-extrabold text-white shadow-lg shadow-indigo-500/20 hover:from-violet-750 hover:to-indigo-700 transition flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer animate-pulse-glow"
                    title="Search with AI"
                  >
                    <Sparkles class="h-4 w-4 text-violet-200" />
                    <span>Ask AI</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Explore by City Section -->
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="text-center space-y-2">
            <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white my-0">Explore by City</h2>
            <p class="text-xs text-slate-500 max-w-md mx-auto">Discover properties across major cities in Bangladesh.</p>
          </div>

          <!-- 10 major cities cards in a grid -->
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            <div 
              v-for="city in citiesList" 
              :key="city.name"
              @click="filterByCity(city.name)"
              class="group relative h-28 rounded-2xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer transition active:scale-95"
            >
              <!-- Background Image -->
              <img 
                :src="city.img" 
                class="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60 dark:opacity-40" 
                :alt="city.name"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
              
              <!-- City Details -->
              <div class="absolute bottom-3 left-3 right-3 text-white">
                <p class="font-display font-bold text-sm leading-tight my-0">{{ city.name }}</p>
                <span class="text-[9px] text-slate-350 font-semibold mt-0.5 inline-block">
                  {{ city.count }} Properties
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. Categories Section -->
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="flex items-end justify-between gap-4 border-b border-slate-200/60 pb-5 dark:border-slate-800/60">
            <div class="space-y-1">
              <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white my-0">Our Most Popular Categories</h2>
              <p class="text-xs text-slate-505 max-w-md">Explore premium verified properties tailored precisely to your requirements.</p>
            </div>
            
            <!-- Controls (Navigation arrows on the right side of the header) -->
            <div class="flex items-center gap-2">
              <button 
                @click="scrollCategories('left')"
                class="rounded-full border border-slate-200 bg-white p-2 text-slate-650 hover:bg-slate-50 hover:text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-350 dark:hover:bg-slate-800 shadow-sm transition cursor-pointer"
                title="Scroll Left"
              >
                <ChevronLeft class="h-4 w-4" />
              </button>
              <button 
                @click="scrollCategories('right')"
                class="rounded-full border border-slate-200 bg-white p-2 text-slate-655 hover:bg-slate-50 hover:text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-350 dark:hover:bg-slate-800 shadow-sm transition cursor-pointer"
                title="Scroll Right"
              >
                <ChevronRight class="h-4 w-4" />
              </button>
            </div>
          </div>

          <!-- Cards Container: Scrollable horizontally, displaying 4 items side-by-side on desktop -->
          <div 
            ref="categoriesContainer"
            class="flex gap-5 overflow-x-auto snap-x scroll-smooth pb-4 scrollbar-none w-full"
          >
            <div 
              v-for="cat in categoriesList" 
              :key="cat.name"
              @click="toggleCategoryFilter(cat.name)"
              class="group flex-none w-[280px] sm:w-[320px] lg:w-[calc(25%-15px)] snap-center rounded-2xl overflow-hidden aspect-[4/5] border cursor-pointer relative bg-slate-950 text-white shadow-md transition-all duration-300 hover:shadow-lg hover:scale-102"
              :class="selectedCategory === cat.name ? 'ring-2 ring-terracotta-500 border-transparent' : 'border-slate-200 dark:border-slate-800'"
            >
              <!-- Background Image -->
              <img 
                :src="cat.img" 
                class="absolute inset-0 h-full w-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-500" 
                :alt="cat.name"
              />
              <!-- Gradient Overlay -->
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              
              <!-- Category Info -->
              <div class="absolute bottom-5 left-4 right-4 z-10 space-y-1">
                <h4 class="font-display font-extrabold text-sm sm:text-base leading-snug my-0">{{ cat.name }}</h4>
                <p class="text-[9px] text-slate-300 leading-normal">{{ cat.description }}</p>
                <div class="pt-2 flex items-center justify-between">
                  <span class="inline-flex rounded bg-terracotta-500/20 border border-terracotta-500/30 px-1.5 py-0.5 text-[8px] font-bold text-terracotta-400">
                    {{ getCategoryCount(cat.name) }} Listings
                  </span>
                  <span class="text-[10px] text-terracotta-500 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </div>
          </div>
          
          <div v-if="selectedCategory !== 'All'" class="flex justify-center mt-2">
            <span class="text-[10px] font-bold text-terracotta-500 bg-terracotta-50 dark:bg-terracotta-950/30 px-3 py-1 rounded-full flex items-center gap-1.5">
              Active Category: {{ selectedCategory }}
              <button @click="selectedCategory = 'All'" class="text-[12px] font-extrabold hover:text-terracotta-700">×</button>
            </span>
          </div>
        </div>iv>

        <!-- 4. Property Listing Grid -->
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/60 pb-5 dark:border-slate-800/60">
            <div class="space-y-1">
              <h2 class="font-display font-extrabold text-2xl text-slate-900 dark:text-white my-0">Featured Listings Collection</h2>
              <p class="text-xs text-slate-500 max-w-lg">Discover our premium housing options. Select categories or toggle filters to find exact fits.</p>
            </div>

            <!-- Filters: Top tab buttons to filter results -->
            <div class="flex rounded-xl bg-slate-100 p-1 dark:bg-slate-900/60 border dark:border-slate-800 shrink-0">
              <button 
                @click="gridType = 'all'"
                class="rounded-lg px-4 py-1.5 text-xs font-bold transition duration-200"
                :class="gridType === 'all' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-850 dark:text-white' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'"
              >
                All Listings
              </button>
              <button 
                @click="gridType = 'rent'"
                class="rounded-lg px-4 py-1.5 text-xs font-bold transition duration-200"
                :class="gridType === 'rent' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-850 dark:text-white' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'"
              >
                For Rent
              </button>
              <button 
                @click="gridType = 'sale'"
                class="rounded-lg px-4 py-1.5 text-xs font-bold transition duration-200"
                :class="gridType === 'sale' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-850 dark:text-white' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'"
              >
                For Sale
              </button>
            </div>
          </div>

          <!-- The Grid: A large 4x4 matrix layout featuring 8 property cards -->
          <div v-if="gridListings.length > 0" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <PropertyCard 
              v-for="listing in gridListings" 
              :key="listing.id"
              :listing="listing"
            />
          </div>
          
          <div v-else class="rounded-2xl border-2 border-dashed border-slate-200 p-12 text-center text-slate-400 dark:border-slate-800 max-w-md mx-auto">
            <Search class="h-10 w-10 text-slate-300 mx-auto mb-2" />
            <p class="text-xs font-bold">No active properties match the selected criteria.</p>
            <button @click="resetGridFilters" class="mt-2 text-xs text-terracotta-500 hover:underline">Reset collection filters</button>
          </div>

          <!-- Pagination/Navigation: "See All" action button centered at the bottom of the grid -->
          <div class="flex justify-center pt-6">
            <button 
              @click="actions.navigateTo('search')"
              class="inline-flex items-center gap-1.5 rounded-full border border-slate-900 px-6 py-3 text-xs font-bold text-slate-900 hover:bg-slate-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-slate-950 transition duration-300 active:scale-95 cursor-pointer shadow-sm"
            >
              <span>See All Properties</span>
              <ChevronRight class="h-4 w-4" />
            </button>
          </div>
        </div>

        <!-- AI Assistant Banner CTA -->
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 to-terracotta-900 p-8 sm:p-12 text-white shadow-xl">
            <div class="absolute right-0 bottom-0 opacity-10 translate-x-12 translate-y-12">
              <Bot class="h-64 w-64" />
            </div>
            <div class="relative z-10 max-w-2xl space-y-6">
              <span class="inline-flex rounded-full bg-terracotta-500/20 px-3.5 py-1.5 text-[10px] font-bold text-terracotta-300 uppercase tracking-widest border border-terracotta-500/30">AI Finder Assistant</span>
              <h2 class="font-display font-black text-2xl sm:text-3xl leading-tight my-0">Can't find what you're looking for?</h2>
              <p class="text-xs sm:text-sm text-slate-205 leading-relaxed max-w-lg">
                Our AI assistant helps you find the perfect home by asking you a few simple questions. Try it now to chat and discover listings in Dhaka, Chittagong, or Sylhet instantly.
              </p>
              <button 
                @click="store.isChatOpen = true"
                class="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-xs font-bold text-slate-900 shadow-md hover:bg-slate-50 transition active:scale-95 cursor-pointer"
              >
                <Bot class="h-4.5 w-4.5 text-terracotta-500" />
                <span>Chat with NestBot Assistant</span>
              </button>
            </div>
          </div>
        </div>

        <!-- How NestBD works Section -->
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div class="text-center space-y-2">
            <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white my-0">How NestBD Works</h2>
            <p class="text-xs text-slate-500 max-w-md mx-auto">Three simple steps to search and secure verified properties.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Step 1 -->
            <div class="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
              <div class="absolute right-6 top-4 font-display font-black text-slate-100 dark:text-slate-850 text-5xl leading-none select-none">01</div>
              <div class="space-y-2 z-10">
                <div class="h-10 w-10 rounded-xl bg-terracotta-50 text-terracotta-600 flex items-center justify-center dark:bg-terracotta-950/40 dark:text-terracotta-400">
                  <Search class="h-5 w-5" />
                </div>
                <h3 class="font-display font-bold text-sm text-slate-800 dark:text-white my-0">Search</h3>
                <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Find properties by area, type, price or use AI search to find matching listings.
                </p>
              </div>
            </div>

            <!-- Step 2 -->
            <div class="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
              <div class="absolute right-6 top-4 font-display font-black text-slate-100 dark:text-slate-850 text-5xl leading-none select-none">02</div>
              <div class="space-y-2 z-10">
                <div class="h-10 w-10 rounded-xl bg-terracotta-50 text-terracotta-600 flex items-center justify-center dark:bg-terracotta-950/40 dark:text-terracotta-400">
                  <MessageSquare class="h-5 w-5" />
                </div>
                <h3 class="font-display font-bold text-sm text-slate-800 dark:text-white my-0">Connect</h3>
                <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Contact verified landlords directly through the platform or chat instantly on WhatsApp.
                </p>
              </div>
            </div>

            <!-- Step 3 -->
            <div class="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
              <div class="absolute right-6 top-4 font-display font-black text-slate-100 dark:text-slate-850 text-5xl leading-none select-none">03</div>
              <div class="space-y-2 z-10">
                <div class="h-10 w-10 rounded-xl bg-terracotta-50 text-terracotta-600 flex items-center justify-center dark:bg-terracotta-950/40 dark:text-terracotta-400">
                  <Sparkles class="h-5 w-5" />
                </div>
                <h3 class="font-display font-bold text-sm text-slate-800 dark:text-white my-0">Move in</h3>
                <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Confirm the rental contract parameters, secure the keys, and enjoy moving in.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Why Choose NestBD? Section -->
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div class="text-center space-y-2">
            <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white my-0">Why Choose NestBD?</h2>
            <p class="text-xs text-slate-500 max-w-md mx-auto">NestBD provides a premium property renting and discovery platform in Bangladesh.</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <!-- Feature 1 -->
            <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div class="h-9 w-9 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center dark:bg-teal-950/40 dark:text-teal-400">
                <ShieldCheck class="h-5 w-5" />
              </div>
              <h4 class="font-display font-bold text-sm text-slate-850 dark:text-white my-0">Verified Listings</h4>
              <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Admin-approved NID checked properties to avoid fake listings and ensure secure rents.
              </p>
            </div>

            <!-- Feature 2 -->
            <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div class="h-9 w-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center dark:bg-purple-950/40 dark:text-purple-400">
                <Bot class="h-5 w-5" />
              </div>
              <h4 class="font-display font-bold text-sm text-slate-850 dark:text-white my-0">AI Smart Finder</h4>
              <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Conversational search bot understands complex layout and area demands dynamically.
              </p>
            </div>

            <!-- Feature 3 -->
            <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div class="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center dark:bg-blue-950/40 dark:text-blue-400">
                <MessageSquare class="h-5 w-5" />
              </div>
              <h4 class="font-display font-bold text-sm text-slate-850 dark:text-white my-0">Direct Messaging</h4>
              <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Chat directly with verified hosts or call them without any broker middleman fees.
              </p>
            </div>

            <!-- Feature 4 -->
            <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div class="h-9 w-9 rounded-lg bg-terracotta-50 text-terracotta-600 flex items-center justify-center dark:bg-terracotta-950/40 dark:text-terracotta-400">
                <PlusCircle class="h-5 w-5" />
              </div>
              <h4 class="font-display font-bold text-sm text-slate-850 dark:text-white my-0">Flexible Options</h4>
              <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Wide variety of residential rooms, bachelors flats, sublets & spaces to choose from.
              </p>
            </div>
          </div>
        </div>

        <!-- Sleek Banner / Trust Elements -->
        <div class="bg-slate-900 text-white py-12 dark:bg-slate-950 border-y dark:border-slate-800">
          <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div class="space-y-2">
              <div class="mx-auto h-10 w-10 rounded-full bg-terracotta-500/20 flex items-center justify-center text-terracotta-500">
                <ShieldCheck class="h-6 w-6" />
              </div>
              <h4 class="font-bold text-sm">Anti-Fraud Screening</h4>
              <p class="text-xs text-slate-400 max-w-xs mx-auto">Admin queue filters fake properties before approval. NID checks secure reliability.</p>
            </div>
            <div class="space-y-2">
              <div class="mx-auto h-10 w-10 rounded-full bg-terracotta-500/20 flex items-center justify-center text-terracotta-500">
                <MapPin class="h-6 w-6" />
              </div>
              <h4 class="font-bold text-sm">Terracotta Map view</h4>
              <p class="text-xs text-slate-400 max-w-xs mx-auto">Explore properties visually on vector layouts displaying direct pricing pins.</p>
            </div>
            <div class="space-y-2">
              <div class="mx-auto h-10 w-10 rounded-full bg-terracotta-500/20 flex items-center justify-center text-terracotta-500">
                <Bot class="h-6 w-6" />
              </div>
              <h4 class="font-bold text-sm">AI Conversational Bot</h4>
              <p class="text-xs text-slate-400 max-w-xs mx-auto">Find apartments instantly through our NLP chatbot matching custom parameters.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- PAGE: SEARCH EXPLORER (With Grid vs Map Toggle) -->
      <div v-else-if="store.currentPage === 'search'" class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        <!-- Top Toolbar count -->
        <div class="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div>
            <h2 class="font-display font-extrabold text-xl text-slate-905 dark:text-white">
              Property Search Explorer
            </h2>
            <p class="text-xs text-slate-500 mt-0.5">Found {{ filteredListings.length }} matching listings in Bangladesh.</p>
          </div>

          <div class="flex items-center gap-3">
            <!-- Grid vs Map toggle -->
            <div class="flex rounded-full bg-slate-100 p-0.5 dark:bg-slate-800">
              <button 
                @click="searchViewMode = 'grid'" 
                class="rounded-full px-3 py-1 text-[10px] font-bold uppercase transition"
                :class="searchViewMode === 'grid' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white' : 'text-slate-500'"
              >
                <Grid class="h-3 w-3 inline mr-1" /> Grid View
              </button>
              <button 
                @click="searchViewMode = 'map'" 
                class="rounded-full px-3 py-1 text-[10px] font-bold uppercase transition"
                :class="searchViewMode === 'map' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white' : 'text-slate-500'"
              >
                <Map class="h-3 w-3 inline mr-1" /> Map Pin View
              </button>
            </div>
          </div>
        </div>

        <!-- Split Panel layout -->
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <!-- Sidebar filter pane -->
          <div class="lg:col-span-1">
            <SearchFilter />
          </div>

          <!-- Main search results wrapper -->
          <div class="lg:col-span-3">
            <!-- Grid Mode -->
            <div v-if="searchViewMode === 'grid'">
              <div v-if="filteredListings.length > 0" class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <PropertyCard 
                  v-for="listing in filteredListings" 
                  :key="listing.id"
                  :listing="listing"
                />
              </div>
              <div v-else class="rounded-2xl border-2 border-dashed border-slate-200 p-12 text-center text-slate-400 dark:border-slate-800">
                <Search class="h-10 w-10 text-slate-300 mx-auto mb-2" />
                <p class="text-xs">No listings matched your criteria. Try loosening your search filters.</p>
              </div>
            </div>

            <!-- Map View Mode -->
            <div v-else class="h-[600px] w-full">
              <MapViewer :listings="filteredListings" />
            </div>
          </div>
        </div>
      </div>

      <!-- PAGE: PROPERTY DETAIL -->
      <div v-else-if="store.currentPage === 'detail'">
        <PropertyDetail />
      </div>

      <!-- PAGE: LANDLORD DASHBOARD -->
      <div v-else-if="store.currentPage === 'landlord-dashboard'">
        <LandlordDashboard />
      </div>

      <!-- PAGE: TENANT DASHBOARD -->
      <div v-else-if="store.currentPage === 'tenant-dashboard'">
        <TenantDashboard />
      </div>

      <!-- PAGE: ADMIN DASHBOARD -->
      <div v-else-if="store.currentPage === 'admin-dashboard'">
        <AdminDashboard />
      </div>

      <!-- PAGE: POST PROPERTY FORM -->
      <div v-else-if="store.currentPage === 'post-property'" class="py-8 bg-slate-50/50 dark:bg-slate-950/20">
        <div class="text-center space-y-1 mb-6">
          <h1 class="text-2xl font-display font-extrabold text-slate-900 dark:text-white my-0">List Your Property</h1>
          <p class="text-xs text-slate-500">Fill out our multi-step form to list your property and target thousands of verified tenants in Bangladesh.</p>
        </div>
        <MultiStepPostForm />
      </div>

      <!-- PAGE: CITY LANDING AREA PAGES -->
      <div v-else-if="store.currentPage === 'area-page'">
        <CityAreaPages />
      </div>

      <!-- PAGE: CONTACT PAGE -->
      <div v-else-if="store.currentPage === 'contact'">
        <ContactPage />
      </div>

      <!-- PAGE: LOGIN PAGE -->
      <div v-if="store.currentPage === 'login'">
        <LoginPage />
      </div>

      <!-- PAGE: AI SEARCH -->
      <div v-else-if="store.currentPage === 'ai-search'">
        <AISearchPage />
      </div>

    </main>

    <!-- Floating Chatbot Assistant Component -->
    <Chatbot />

    <!-- site footer -->
    <footer class="bg-slate-950 text-slate-400 border-t border-slate-900 text-xs py-12">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Col 1: Logo & Copy -->
        <div class="space-y-4">
          <div class="flex items-center gap-2">
            <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-terracotta-500 to-terracotta-700 text-white">
              <span class="font-display font-bold text-base">N</span>
            </div>
            <span class="font-display font-black text-white text-base">Nest<span class="text-terracotta-500">BD</span></span>
          </div>
          <p class="text-[10px] text-slate-500 leading-relaxed">
            The next-generation location-aware property ecosystem in Bangladesh. Secure rentals, smart discovery, verified landlords.
          </p>
          <p class="text-[10px] text-slate-600">© 2026 NestBD Property Group. All rights reserved.</p>
        </div>

        <!-- Col 2: Navigation Links -->
        <div class="space-y-3">
          <h5 class="font-bold text-white text-[11px] uppercase tracking-wider">Quick Links</h5>
          <ul class="space-y-2 text-[11px]">
            <li><a @click="actions.navigateTo('home')" class="hover:text-white transition cursor-pointer">Home</a></li>
            <li><a @click="handleNavType('rent')" class="hover:text-white transition cursor-pointer">To Rent</a></li>
            <li><a @click="handleNavType('sale')" class="hover:text-white transition cursor-pointer">For Sale</a></li>
            <li><a @click="actions.navigateTo('search')" class="hover:text-white transition cursor-pointer">Properties</a></li>
          </ul>
        </div>

        <!-- Col 3: Support Info -->
        <div class="space-y-3">
          <h5 class="font-bold text-white text-[11px] uppercase tracking-wider">Help & Blog</h5>
          <ul class="space-y-2 text-[11px]">
            <li class="hover:text-white cursor-pointer" @click="actions.navigateTo('home')">Company Blog</li>
            <li class="hover:text-white cursor-pointer" @click="actions.navigateTo('home')">Pricing Plans</li>
            <li class="hover:text-white cursor-pointer" @click="actions.navigateTo('home')">Privacy Policy</li>
            <li class="hover:text-white cursor-pointer" @click="actions.navigateTo('home')">Terms of Service</li>
          </ul>
        </div>

        <!-- Col 4: Regional Zones / Newsletter -->
        <div class="space-y-4">
          <h5 class="font-bold text-white text-[11px] uppercase tracking-wider">Regional Zones</h5>
          <div class="flex flex-wrap gap-2 text-[10px]">
            <span class="hover:text-white cursor-pointer bg-slate-900 border border-slate-800 px-2.5 py-1 rounded" @click="changeFooterArea('Dhaka')">Dhaka</span>
            <span class="hover:text-white cursor-pointer bg-slate-900 border border-slate-800 px-2.5 py-1 rounded" @click="changeFooterArea('Sylhet')">Sylhet</span>
            <span class="hover:text-white cursor-pointer bg-slate-900 border border-slate-800 px-2.5 py-1 rounded" @click="changeFooterArea('Chittagong')">Chittagong</span>
          </div>

          <div class="space-y-1.5">
            <p class="text-[10px] text-slate-500 font-semibold">Subscribe to listings digest</p>
            <div class="flex gap-1">
              <input type="email" placeholder="Your email..." class="bg-slate-900 text-slate-200 border border-slate-800 rounded px-2.5 py-1.5 w-full text-[10px] outline-none focus:border-terracotta-500/50" />
              <button class="bg-terracotta-500 text-white rounded px-3 text-[10px] font-bold hover:bg-terracotta-600">Join</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Sparkles, Search, ShieldCheck, MapPin, Bot, Grid, Map, ChevronLeft, ChevronRight, ChevronDown, MessageSquare, CheckCircle, PlusCircle } from '@lucide/vue'

// Import store & components
import { store, actions } from './store/mockStore.js'
import Navbar from './components/Navbar.vue'
import Chatbot from './components/Chatbot.vue'
import PropertyCard from './components/PropertyCard.vue'
import SearchFilter from './components/SearchFilter.vue'
import MapViewer from './components/MapViewer.vue'
import MultiStepPostForm from './components/MultiStepPostForm.vue'

// Import Views
import PropertyDetail from './views/PropertyDetail.vue'
import LandlordDashboard from './views/LandlordDashboard.vue'
import TenantDashboard from './views/TenantDashboard.vue'
import AdminDashboard from './views/AdminDashboard.vue'
import CityAreaPages from './views/CityAreaPages.vue'
import ContactPage from './views/ContactPage.vue'
import LoginPage from './views/LoginPage.vue'
import AISearchPage from './views/AISearchPage.vue'

const heroQuery = ref('')
const heroType = ref('rent')
const heroCategory = ref('All')
const heroPriceMax = ref(250000)

const gridType = ref('all')
const selectedCategory = ref('All')
const categoriesContainer = ref(null)

const citiesList = [
  { name: 'Dhaka', count: 3200, img: 'https://images.unsplash.com/photo-1605007493699-af65834f8a00?auto=format&fit=crop&w=400&q=80' },
  { name: 'Chittagong', count: 1800, img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80' },
  { name: 'Sylhet', count: 1400, img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=400&q=80' },
  { name: 'Rajshahi', count: 560, img: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=400&q=80' },
  { name: 'Khulna', count: 420, img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=400&q=80' },
  { name: 'Barisal', count: 380, img: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=400&q=80' },
  { name: 'Rangpur', count: 290, img: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=400&q=80' },
  { name: 'Mymensingh', count: 240, img: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=400&q=80' },
  { name: 'Comilla', count: 310, img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80' }
]

const filterByCity = (cityName) => {
  store.searchFilters.division = cityName
  store.searchFilters.area = 'All'
  actions.navigateTo('search')
}

// Visual theme category details - exactly 4 columns
const categoriesList = [
  { name: 'Flat', description: 'Modern apartments & flats', img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=400&q=80' },
  { name: 'House', description: 'Duplex villas & private homes', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80' },
  { name: 'Single Room', description: 'Bachelors rooms & studios', img: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=400&q=80' },
  { name: 'Office Space', description: 'Corporate workspaces', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80' }
]

const searchViewMode = ref('grid')

const getCategoryCount = (catName) => {
  return store.listings.filter(listing => listing.category === catName && listing.status === 'Available').length
}

const toggleCategoryFilter = (catName) => {
  if (selectedCategory.value === catName) {
    selectedCategory.value = 'All'
  } else {
    selectedCategory.value = catName
  }
}

const scrollCategories = (direction) => {
  if (categoriesContainer.value) {
    const scrollVal = direction === 'left' ? -220 : 220
    categoriesContainer.value.scrollBy({ left: scrollVal, behavior: 'smooth' })
  }
}

const runAdvancedHeroSearch = () => {
  // Transfer hero details to search explorer filters
  store.searchFilters.type = heroType.value
  store.searchFilters.query = heroQuery.value
  store.searchFilters.category = heroCategory.value
  
  if (heroType.value === 'sale') {
    store.searchFilters.priceMax = 30000000
  } else {
    store.searchFilters.priceMax = heroPriceMax.value || 200000
  }
  
  // Scoping division search based on keywords
  const q = heroQuery.value.toLowerCase()
  if (q.includes('sylhet')) store.searchFilters.division = 'Sylhet'
  if (q.includes('dhaka')) store.searchFilters.division = 'Dhaka'
  if (q.includes('chittagong')) store.searchFilters.division = 'Chittagong'
  
  actions.navigateTo('search')
}

const handleNavType = (dealType) => {
  store.searchFilters.type = dealType
  if (dealType === 'sale') {
    store.searchFilters.priceMax = 30000000
  } else {
    store.searchFilters.priceMax = 200000
  }
  actions.navigateTo('search')
}

const changeFooterArea = (areaName) => {
  actions.navigateTo('area-page', areaName)
}

const resetGridFilters = () => {
  gridType.value = 'all'
  selectedCategory.value = 'All'
}

// Exactly 8 grid listings for home page
const gridListings = computed(() => {
  return store.listings.filter(listing => {
    if (listing.status !== 'Available') return false
    
    // Type filter
    if (gridType.value !== 'all' && listing.type !== gridType.value) return false
    
    // Category filter
    if (selectedCategory.value !== 'All' && listing.category !== selectedCategory.value) return false
    
    return true
  }).slice(0, 8)
})

const filteredListings = computed(() => {
  const f = store.searchFilters
  return store.listings.filter(listing => {
    if (listing.type !== f.type) return false
    if (listing.status !== 'Available') return false

    // Division
    if (f.division !== 'All' && listing.division !== f.division) return false
    
    // District
    if (f.district !== 'All' && listing.district !== f.district) return false

    // Area
    if (f.area !== 'All' && listing.area !== f.area) return false

    // Category
    if (f.category !== 'All' && listing.category !== f.category) return false

    // Price Max
    if (listing.price > f.priceMax) return false

    // Bedrooms
    if (f.bedrooms !== 'Any' && listing.bedrooms !== f.bedrooms) return false

    // Bathrooms
    if (f.bathrooms !== 'Any') {
      if (f.bathrooms === '3') {
        if (listing.bathrooms < 3) return false
      } else {
        if (listing.bathrooms !== parseInt(f.bathrooms)) return false
      }
    }

    // Furnished
    if (f.isFurnished !== 'Any') {
      const isFurn = f.isFurnished === 'Furnished'
      if (listing.isFurnished !== isFurn) return false
    }

    // Audience
    if (f.targetAudience !== 'Any') {
      if (listing.targetAudience !== f.targetAudience.toLowerCase()) return false
    }

    // Text search query
    if (f.query.trim()) {
      const q = f.query.toLowerCase()
      const matchTitle = listing.title.toLowerCase().includes(q)
      const matchDesc = listing.description.toLowerCase().includes(q)
      const matchArea = listing.area.toLowerCase().includes(q)
      const matchDiv = listing.division.toLowerCase().includes(q)
      const matchCategory = listing.category.toLowerCase().includes(q)
      if (!matchTitle && !matchDesc && !matchArea && !matchDiv && !matchCategory) return false
    }

    return true
  }).sort((a, b) => {
    if (f.sort === 'price-asc') return a.price - b.price
    if (f.sort === 'price-desc') return b.price - a.price
    if (f.sort === 'most-saved') return b.views - a.views
    return b.id - a.id
  })
})
</script>

<style>
body {
  margin: 0;
  padding: 0;
}
.scrollbar-none::-webkit-scrollbar {
  display: none;
}
.scrollbar-none {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
