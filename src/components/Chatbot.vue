<template>
  <div class="fixed bottom-6 right-6 z-50">
    <!-- Floating Circular Button -->
    <button 
      @click="toggleChat"
      class="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-terracotta-500 to-terracotta-600 text-white shadow-xl shadow-terracotta-500/20 hover:from-terracotta-600 hover:to-terracotta-700 focus:outline-none transition-all transform hover:scale-105"
      :class="{'rotate-90': isOpen}"
    >
      <MessageSquare v-if="!isOpen" class="h-6 w-6" />
      <X v-else class="h-6 w-6" />
      <!-- Animated Notification Dot -->
      <span class="absolute top-0 right-0 flex h-3 w-3">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-terracotta-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full h-3 w-3 bg-terracotta-500"></span>
      </span>
    </button>

    <!-- Chat Drawer -->
    <div 
      v-if="isOpen"
      class="absolute bottom-16 right-0 w-80 sm:w-96 h-[500px] flex flex-col rounded-2xl border border-slate-200 bg-white shadow-2xl transition-all duration-300 overflow-hidden dark:border-slate-800 dark:bg-slate-900"
    >
      <!-- Chat Header -->
      <div class="bg-gradient-to-r from-terracotta-500 to-terracotta-600 p-4 text-white flex items-center gap-3">
        <div class="h-9 w-9 rounded-full bg-white/20 flex items-center justify-center">
          <Bot class="h-5 w-5" />
        </div>
        <div>
          <h4 class="font-display font-bold text-sm">NestBD AI Assistant</h4>
          <p class="text-[10px] text-white/80">Active 24/7 • Conversational NLP</p>
        </div>
      </div>

      <!-- Messages Body -->
      <div ref="msgContainer" class="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50 dark:bg-slate-950">
        <div 
          v-for="msg in store.chatHistory" 
          :key="msg.id" 
          class="flex"
          :class="msg.sender === 'user' ? 'justify-end' : 'justify-start'"
        >
          <div 
            class="max-w-[85%] rounded-2xl p-3 text-xs leading-normal"
            :class="msg.sender === 'user' 
              ? 'bg-slate-900 text-white rounded-tr-none dark:bg-slate-850' 
              : 'bg-white border border-slate-100 text-slate-800 rounded-tl-none dark:bg-slate-900 dark:border-slate-800 dark:text-slate-200 shadow-sm'"
          >
            <p>{{ msg.text }}</p>

            <!-- Render Recommended Listings if present -->
            <div v-if="msg.properties && msg.properties.length > 0" class="mt-2 space-y-2">
              <div 
                v-for="prop in msg.properties" 
                :key="prop.id" 
                @click="openListing(prop.id)"
                class="flex gap-2 p-1.5 rounded-lg border border-slate-100 hover:border-terracotta-500 bg-slate-50 hover:bg-white transition cursor-pointer dark:bg-slate-950 dark:border-slate-800 dark:hover:bg-slate-900"
              >
                <img :src="prop.photos[0]" class="h-10 w-12 rounded object-cover" />
                <div class="min-w-0">
                  <p class="font-semibold truncate text-[10px] text-slate-800 dark:text-slate-200">{{ prop.title }}</p>
                  <p class="text-[9px] text-terracotta-500 font-bold">{{ prop.price.toLocaleString() }} BDT/mo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Suggestion Pills -->
      <div class="px-4 py-2 border-t border-slate-100 bg-white dark:bg-slate-900 dark:border-slate-800 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
        <button 
          v-for="sug in suggestions" 
          :key="sug"
          @click="sendSuggestion(sug)"
          class="inline-block rounded-full bg-slate-100 hover:bg-slate-200 px-3 py-1 text-[10px] font-medium text-slate-600 transition dark:bg-slate-800 dark:text-slate-350 dark:hover:bg-slate-700"
        >
          {{ sug }}
        </button>
      </div>

      <!-- Footer Inputs -->
      <div class="p-3 border-t border-slate-200 bg-white dark:bg-slate-900 dark:border-slate-800 flex items-center gap-2">
        <input 
          v-model="inputMsg"
          type="text"
          placeholder="Ask NestBot something..."
          class="flex-1 rounded-full border border-slate-200 px-4 py-1.5 text-xs outline-none focus:border-terracotta-500 dark:border-slate-800 dark:bg-slate-950 dark:focus:border-terracotta-600"
          @keyup.enter="sendMessage"
        />
        <button 
          @click="sendMessage"
          class="flex h-8 w-8 items-center justify-center rounded-full bg-terracotta-500 text-white hover:bg-terracotta-600 transition shadow-sm"
        >
          <Send class="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'
import { MessageSquare, X, Send, Bot } from '@lucide/vue'
import { store, actions } from '../store/mockStore.js'

const isOpen = computed({
  get: () => store.isChatOpen,
  set: (val) => { store.isChatOpen = val }
})
const inputMsg = ref('')
const msgContainer = ref(null)

const suggestions = [
  'Flat in Sylhet under 15k',
  'Flat in Gulshan 3 BHK',
  'How to post a property?',
  'What is NID verified badge?'
]

const toggleChat = () => {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    scrollToBottom()
  }
}

const scrollToBottom = () => {
  nextTick(() => {
    if (msgContainer.value) {
      msgContainer.value.scrollTop = msgContainer.value.scrollHeight
    }
  })
}

const sendMessage = () => {
  if (inputMsg.value.trim()) {
    actions.sendChatMessage(inputMsg.value)
    inputMsg.value = ''
    scrollToBottom()
  }
}

const sendSuggestion = (sugText) => {
  actions.sendChatMessage(sugText)
  scrollToBottom()
}

const openListing = (id) => {
  isOpen.value = false
  actions.navigateTo('detail', id)
}
</script>

<style scoped>
/* Hide scrollbar for Chrome, Safari and Opera */
.scrollbar-none::-webkit-scrollbar {
  display: none;
}
/* Hide scrollbar for IE, Edge and Firefox */
.scrollbar-none {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}
</style>
