<template>
  <div class="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-800 dark:bg-slate-900">
    
    <!-- Progress Indicator Header -->
    <div class="mb-8">
      <div class="flex items-center justify-between text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
        <span>Step {{ currentStep }} of 4: {{ stepNames[currentStep - 1] }}</span>
        <span>{{ Math.round((currentStep / 4) * 100) }}% Complete</span>
      </div>
      <div class="h-2 w-full bg-slate-100 rounded-full overflow-hidden dark:bg-slate-800">
        <div 
          class="h-full bg-gradient-to-r from-terracotta-400 to-terracotta-600 transition-all duration-300"
          :style="{ width: (currentStep / 4) * 100 + '%' }"
        ></div>
      </div>
      
      <!-- Stepper Nav Links -->
      <div class="flex justify-between mt-4 border-b pb-4 border-slate-100 dark:border-slate-800">
        <span 
          v-for="(name, index) in stepNames" 
          :key="index"
          class="text-xs font-semibold"
          :class="index + 1 === currentStep ? 'text-terracotta-500 font-bold' : (index + 1 < currentStep ? 'text-slate-700 dark:text-slate-300' : 'text-slate-400')"
        >
          {{ name }}
        </span>
      </div>
    </div>

    <!-- STEP 1: Basic Info -->
    <div v-if="currentStep === 1" class="space-y-4">
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Deal Type</label>
          <select 
            v-model="form.type"
            class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
          >
            <option value="rent">For Rent</option>
            <option value="sale">For Sale</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Price (BDT)</label>
          <input 
            v-model.number="form.price"
            type="number"
            placeholder="e.g. 25000"
            class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-350"
          />
        </div>
      </div>

      <div>
        <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Property Title</label>
        <input 
          v-model="form.title"
          type="text"
          placeholder="e.g. Luxury 3 BHK South Facing Flat in Banani"
          class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-350"
        />
      </div>

      <!-- BD Geography Selections -->
      <div class="grid grid-cols-3 gap-3">
        <div>
          <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Division</label>
          <select 
            v-model="form.division"
            class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-350"
          >
            <option value="Dhaka">Dhaka</option>
            <option value="Sylhet">Sylhet</option>
            <option value="Chittagong">Chittagong</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">District</label>
          <select 
            v-model="form.district"
            class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-350"
          >
            <option :value="form.division">{{ form.division }}</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Area / Zone</label>
          <select 
            v-model="form.area"
            class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-350"
          >
            <option v-for="area in areasByDivision[form.division]" :key="area" :value="area">{{ area }}</option>
          </select>
        </div>
      </div>

      <!-- AI Listing Description Generator Panel -->
      <div class="rounded-xl border border-terracotta-100 bg-terracotta-50/50 p-4 dark:border-terracotta-900/30 dark:bg-terracotta-950/20">
        <div class="flex items-center justify-between mb-2">
          <label class="block text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <Sparkles class="h-4 w-4 text-terracotta-500" />
            AI Description Generator
          </label>
          <button 
            type="button"
            @click="generateAIDescription"
            :disabled="isGeneratingAI"
            class="rounded-full bg-slate-900 hover:bg-slate-800 px-3 py-1 text-[10px] font-bold text-white transition flex items-center gap-1 dark:bg-terracotta-600 dark:hover:bg-terracotta-700"
          >
            <Loader2 v-if="isGeneratingAI" class="h-3 w-3 animate-spin" />
            <span>Generate Description</span>
          </button>
        </div>
        <textarea 
          v-model="form.description"
          rows="4"
          placeholder="Describe your property. Fill in basic details above first, then click 'Generate Description' for an instant professional write-up!"
          class="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs outline-none focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
        ></textarea>
      </div>
    </div>

    <!-- STEP 2: Details -->
    <div v-if="currentStep === 2" class="space-y-4">
      <div class="grid grid-cols-3 gap-4">
        <div>
          <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Bedrooms</label>
          <input 
            v-model.number="form.bedrooms"
            type="number"
            min="1"
            class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-355"
          />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Bathrooms</label>
          <input 
            v-model.number="form.bathrooms"
            type="number"
            min="1"
            class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-355"
          />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Size (sqft)</label>
          <input 
            v-model.number="form.size"
            type="number"
            placeholder="e.g. 1500"
            class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-355"
          />
        </div>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Furnishing Status</label>
          <div class="flex gap-2">
            <button 
              type="button"
              @click="form.isFurnished = true"
              class="flex-1 rounded-xl py-2 text-xs font-semibold border transition"
              :class="form.isFurnished ? 'border-terracotta-500 bg-terracotta-50 text-terracotta-600 dark:bg-terracotta-950 dark:text-terracotta-400' : 'border-slate-200 text-slate-650'"
            >
              Furnished
            </button>
            <button 
              type="button"
              @click="form.isFurnished = false"
              class="flex-1 rounded-xl py-2 text-xs font-semibold border transition"
              :class="!form.isFurnished ? 'border-terracotta-500 bg-terracotta-50 text-terracotta-600 dark:bg-terracotta-950 dark:text-terracotta-400' : 'border-slate-200 text-slate-650'"
            >
              Unfurnished
            </button>
          </div>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Tenant Target Group</label>
          <div class="flex gap-2">
            <button 
              type="button"
              @click="form.targetAudience = 'family'"
              class="flex-1 rounded-xl py-2 text-xs font-semibold border transition"
              :class="form.targetAudience === 'family' ? 'border-terracotta-500 bg-terracotta-50 text-terracotta-600 dark:bg-terracotta-950 dark:text-terracotta-400' : 'border-slate-200 text-slate-650'"
            >
              Family
            </button>
            <button 
              type="button"
              @click="form.targetAudience = 'bachelor'"
              class="flex-1 rounded-xl py-2 text-xs font-semibold border transition"
              :class="form.targetAudience === 'bachelor' ? 'border-terracotta-500 bg-terracotta-50 text-terracotta-600 dark:bg-terracotta-950 dark:text-terracotta-400' : 'border-slate-200 text-slate-650'"
            >
              Bachelor
            </button>
          </div>
        </div>
      </div>

      <div>
        <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Available From Date</label>
        <input 
          v-model="form.availableFrom"
          type="date"
          class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-350"
        />
      </div>
    </div>

    <!-- STEP 3: Photos & Media -->
    <div v-if="currentStep === 3" class="space-y-4">
      <div>
        <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">Upload Images (Up to 10 photos, Max 5MB per file)</label>
        
        <!-- Drag & Drop Mock Area -->
        <div 
          @click="triggerMockUpload"
          class="border-2 border-dashed border-slate-350 hover:border-terracotta-500 dark:border-slate-750 dark:hover:border-terracotta-500 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition bg-slate-50/50 hover:bg-slate-50 dark:bg-slate-950/20"
        >
          <UploadCloud class="h-10 w-10 text-slate-450 mb-2" />
          <p class="text-xs font-bold text-slate-700 dark:text-slate-300">Drag and drop images here, or tap to browse</p>
          <p class="text-[10px] text-slate-400 mt-1">Accepts JPG, PNG formats up to 5MB. Visual thumbnails will load.</p>
        </div>

        <!-- Thumbnails Display -->
        <div v-if="form.photos.length > 0" class="grid grid-cols-5 gap-3 mt-4">
          <div 
            v-for="(photo, i) in form.photos" 
            :key="i"
            class="relative aspect-square rounded-xl overflow-hidden group bg-slate-100 dark:bg-slate-800 border"
          >
            <img :src="photo" class="h-full w-full object-cover" />
            <button 
              type="button"
              @click="removePhoto(i)"
              class="absolute top-1 right-1 h-5 w-5 bg-black/70 hover:bg-black/90 text-white rounded-full flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"
            >
              ×
            </button>
            <span class="absolute bottom-1 left-1 bg-black/60 text-[8px] font-bold text-white px-1 rounded">{{ i === 0 ? 'Main' : '#' + (i + 1) }}</span>
          </div>
        </div>
      </div>

      <!-- Advanced Video & 3D Tours -->
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Walkthrough Video Link (Optional)</label>
          <input 
            v-model="form.videoUrl"
            type="text"
            placeholder="e.g. YouTube URL or walkthrough MP4"
            class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-350"
          />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">3D Virtual Tour Embed Link (Optional)</label>
          <input 
            v-model="form.tour3dUrl"
            type="text"
            placeholder="e.g. Matterport or 3D tour link"
            class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-350"
          />
        </div>
      </div>
    </div>

    <!-- STEP 4: Contact & Boosts -->
    <div v-if="currentStep === 4" class="space-y-6">
      
      <!-- Boost Plans selection -->
      <div>
        <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">Promote Your Listing (Boost Plans)</label>
        
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <!-- Plan: Free -->
          <div 
            @click="form.boosted = false; form.boostAmount = 0"
            class="border rounded-2xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200"
            :class="!form.boosted ? 'border-slate-900 ring-2 ring-slate-900 bg-slate-50/20 dark:border-white dark:ring-white' : 'border-slate-200 hover:border-slate-350 dark:border-slate-800'"
          >
            <div>
              <span class="inline-block px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[9px] font-bold dark:bg-slate-800 dark:text-slate-300">STANDARD</span>
              <h4 class="font-bold text-sm text-slate-800 dark:text-slate-150 mt-1">Free Basic Plan</h4>
              <p class="text-[10px] text-slate-450 mt-1">Listed on the platform. No extra boost. Standard search positioning.</p>
            </div>
            <div class="mt-4 border-t pt-2 border-slate-100 dark:border-slate-800">
              <span class="text-lg font-extrabold text-slate-800 dark:text-white">৳ 0</span>
              <span class="text-[10px] text-slate-500">/ forever</span>
            </div>
          </div>

          <!-- Plan: Boost 1 -->
          <div 
            @click="form.boosted = true; form.boostAmount = 500"
            class="border rounded-2xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 relative overflow-hidden"
            :class="form.boosted && form.boostAmount === 500 ? 'border-terracotta-500 ring-2 ring-terracotta-500 bg-terracotta-50/10' : 'border-slate-200 hover:border-slate-350 dark:border-slate-800'"
          >
            <!-- Badge -->
            <div class="absolute right-2 top-2 rounded bg-terracotta-500 px-1.5 py-0.5 text-[8px] font-bold text-white">POPULAR</div>
            <div>
              <span class="inline-block px-2 py-0.5 rounded bg-terracotta-50 text-terracotta-600 text-[9px] font-bold dark:bg-terracotta-950 dark:text-terracotta-400">WEEKLY BOOST</span>
              <h4 class="font-bold text-sm text-slate-800 dark:text-slate-150 mt-1">Featured Placement</h4>
              <p class="text-[10px] text-slate-450 mt-1">Appears above standard listings. Glowing Terracotta border. Featured badge for 7 days.</p>
            </div>
            <div class="mt-4 border-t pt-2 border-slate-100 dark:border-slate-800">
              <span class="text-lg font-extrabold text-terracotta-600">৳ 500</span>
              <span class="text-[10px] text-slate-550">/ 7 days</span>
            </div>
          </div>

          <!-- Plan: Boost 2 -->
          <div 
            @click="form.boosted = true; form.boostAmount = 1500"
            class="border rounded-2xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200"
            :class="form.boosted && form.boostAmount === 1500 ? 'border-terracotta-500 ring-2 ring-terracotta-500 bg-terracotta-50/10' : 'border-slate-200 hover:border-slate-350 dark:border-slate-800'"
          >
            <div>
              <span class="inline-block px-2 py-0.5 rounded bg-terracotta-50 text-terracotta-600 text-[9px] font-bold dark:bg-terracotta-950 dark:text-terracotta-400">MONTHLY BOOST</span>
              <h4 class="font-bold text-sm text-slate-800 dark:text-slate-150 mt-1">Premium Plus Boost</h4>
              <p class="text-[10px] text-slate-450 mt-1">30 days top rank. Automated price change tracker email. Featured badge. Priority dashboard support.</p>
            </div>
            <div class="mt-4 border-t pt-2 border-slate-100 dark:border-slate-800">
              <span class="text-lg font-extrabold text-terracotta-600">৳ 1,500</span>
              <span class="text-[10px] text-slate-555">/ 30 days</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Payment / Review Terms -->
      <div class="rounded-xl border border-slate-200 p-4 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/20 text-xs text-slate-500 leading-relaxed">
        <p class="font-semibold text-slate-700 dark:text-slate-300 mb-1">Terms of Posting</p>
        Your listing will be submitted to the <span class="font-bold text-slate-800 dark:text-white">Admin approval queue</span> to screen out fraudulent or fake properties in Bangladesh. Verified Landlord NID profiles bypass secondary reviews. Listings are approved within 1-2 hours.
      </div>
    </div>

    <!-- Stepper Footer Action Controls -->
    <div class="flex items-center justify-between border-t border-slate-100 pt-6 mt-8 dark:border-slate-800">
      <button 
        v-if="currentStep > 1"
        type="button"
        @click="prevStep"
        class="rounded-full border border-slate-300 px-5 py-2 text-xs font-semibold hover:bg-slate-50 text-slate-600 transition dark:border-slate-700 dark:hover:bg-slate-800 dark:text-slate-350"
      >
        Back
      </button>
      <div v-else></div> <!-- spacer -->

      <button 
        type="button"
        @click="handleNext"
        class="rounded-full bg-gradient-to-r from-terracotta-500 to-terracotta-600 hover:from-terracotta-600 hover:to-terracotta-700 px-6 py-2.5 text-xs font-bold text-white shadow transition-all transform hover:translate-x-0.5 active:scale-95"
      >
        {{ currentStep === 4 ? 'Confirm & Post Property' : 'Next Step' }}
      </button>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { UploadCloud, Sparkles, Loader2 } from '@lucide/vue'
import { actions } from '../store/mockStore.js'

const currentStep = ref(1)
const stepNames = ['Basic Info', 'Property Details', 'Photos & Video', 'Contact & Boost']
const isGeneratingAI = ref(false)

const areasByDivision = {
  Dhaka: ['Gulshan', 'Dhanmondi', 'Banani', 'Mirpur', 'Uttara'],
  Sylhet: ['Uposhahar', 'Zindabazar', 'Shibgonj'],
  Chittagong: ['Halishahar', 'Agrabad', 'Nasirabad']
}

// Initial form state (state saved between steps since it is reactive in component memory)
const form = ref({
  type: 'rent',
  price: 25000,
  title: '',
  division: 'Dhaka',
  district: 'Dhaka',
  area: 'Gulshan',
  description: '',
  bedrooms: 3,
  bathrooms: 3,
  size: 1500,
  isFurnished: false,
  targetAudience: 'family',
  availableFrom: new Date().toISOString().split('T')[0],
  photos: [
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80'
  ],
  videoUrl: '',
  tour3dUrl: '',
  boosted: false,
  boostAmount: 0
})

const prevStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--
  }
}

const handleNext = () => {
  if (currentStep.value < 4) {
    currentStep.value++
  } else {
    // Post Property to mock store database
    actions.postProperty(form.value)
  }
}

// AI listing description generator
const generateAIDescription = () => {
  if (!form.value.title) {
    alert('Please enter a property title first!')
    return
  }
  
  isGeneratingAI.value = true
  
  setTimeout(() => {
    const furnishStr = form.value.isFurnished ? 'fully furnished' : 'unfurnished'
    form.value.description = `Nestled in the prominent neighborhood of ${form.value.area}, ${form.value.district}, this pristine ${form.value.size} sqft residential flat features ${form.value.bedrooms} bedrooms, ${form.value.bathrooms} bathrooms, and modern tiled architectural accents. Offered ${furnishStr} and catered especially for ${form.value.targetAudience} rentals, it guarantees a vibrant family-friendly environment close to reputable institutions. Amenities include 24/7 security watch, designated car parking, high-speed lift access, and constant power generator backup.`
    isGeneratingAI.value = false
  }, 1000)
}

const triggerMockUpload = () => {
  // Mock adding another sample image from our stock array
  const mockImages = [
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=800&q=80'
  ]
  
  if (form.value.photos.length >= 10) {
    alert('Maximum of 10 photos reached!')
    return
  }

  // Pick random image
  const randImg = mockImages[Math.floor(Math.random() * mockImages.length)]
  form.value.photos.push(randImg)
}

const removePhoto = (index) => {
  form.value.photos.splice(index, 1)
}
</script>
