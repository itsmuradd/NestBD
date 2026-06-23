import { reactive, watch } from 'vue'

// Initialize state with some initial values or pull from localStorage if available
const savedState = localStorage.getItem('nestbd_state')
let parsedState = savedState ? JSON.parse(savedState) : null
if (parsedState && parsedState.listings && parsedState.listings.length < 10) {
  parsedState = null
  localStorage.removeItem('nestbd_state')
}

// Sample visual images from Unsplash for real estate listings
const images = {
  modernFlat: [
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=800&q=80'
  ],
  luxuryDuplex: [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80'
  ],
  cozyStudio: [
    'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=800&q=80'
  ],
  familyApartment: [
    'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1527030280862-64139fbe04ca?auto=format&fit=crop&w=800&q=80'
  ],
  commercialOffice: [
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80'
  ],
  childRoom: [
    'https://images.unsplash.com/photo-1532372320978-9b4d8a3a0245?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80'
  ],
  subletRoom: [
    'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80'
  ]
}

const defaultListings = [
  {
    id: 1,
    title: 'Premium 3 BHK Flat in Gulshan-2 near Lake',
    description: 'A lavish residential flat situated in the heart of Gulshan-2, offering scenic lake views, double glazed windows, emergency backup power, and round-the-clock security. Located within walking distance of prestigious schools and markets.',
    price: 85000,
    originalPrice: 90000,
    type: 'rent',
    category: 'Residential',
    division: 'Dhaka',
    district: 'Dhaka',
    area: 'Gulshan',
    bedrooms: 3,
    bathrooms: 3,
    size: 2100,
    isFurnished: true,
    targetAudience: 'family',
    availableFrom: '2026-07-01',
    status: 'Available',
    isFeatured: true,
    isNIDVerified: true,
    landlordName: 'Anisur Rahman',
    landlordPhone: '01711234567',
    landlordEmail: 'anisur@nestbd.com',
    landlordWhatsApp: '8801711234567',
    photos: images.luxuryDuplex,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    tour3dUrl: 'https://my.matterport.com/show/?m=mocktour',
    mapCoords: { x: 45, y: 55 },
    views: 450,
    inquiries: 24,
    rating: 4.8,
    reviews: [
      { id: 1, user: 'Tanvir Hasan', rating: 5, comment: 'Exceptional landlord, very responsive and the flat is in pristine condition. Highly recommended!', date: '2026-05-15' }
    ]
  },
  {
    id: 2,
    title: 'Modern Cozy Apartment in Dhanmondi R/A',
    description: 'Comfortable 2 bedroom apartment available in Dhanmondi. Features spacious balconies, fitted kitchen cabinet, generator backup, and dedicated parking slot. Perfect for families looking for peaceful living near parks.',
    price: 32000,
    originalPrice: 32000,
    type: 'rent',
    category: 'Residential',
    division: 'Dhaka',
    district: 'Dhaka',
    area: 'Dhanmondi',
    bedrooms: 2,
    bathrooms: 2,
    size: 1250,
    isFurnished: false,
    targetAudience: 'family',
    availableFrom: '2026-08-01',
    status: 'Available',
    isFeatured: false,
    isNIDVerified: true,
    landlordName: 'Mahmudul Hasan',
    landlordPhone: '01819876543',
    landlordEmail: 'mahmudul@gmail.com',
    landlordWhatsApp: '8801819876543',
    photos: images.modernFlat,
    videoUrl: '',
    tour3dUrl: '',
    mapCoords: { x: 30, y: 70 },
    views: 290,
    inquiries: 15,
    rating: 4.5,
    reviews: []
  },
  {
    id: 3,
    title: 'Bachelor Studio Flat in Uposhahar, Sylhet',
    description: 'Perfect budget-friendly flat for students or executives in Sylhet. Clean tiled floors, single bathroom, small pantry layout. Includes high-speed fiber internet connection and separate electricity meter.',
    price: 12000,
    originalPrice: 13500,
    type: 'rent',
    category: 'Single Room',
    division: 'Sylhet',
    district: 'Sylhet',
    area: 'Uposhahar',
    bedrooms: 1,
    bathrooms: 1,
    size: 550,
    isFurnished: true,
    targetAudience: 'bachelor',
    availableFrom: '2026-07-01',
    status: 'Available',
    isFeatured: true,
    isNIDVerified: false,
    landlordName: 'Syed Rafiq',
    landlordPhone: '01912345678',
    landlordEmail: 'rafiq@sylhethaven.com',
    landlordWhatsApp: '8801912345678',
    photos: images.cozyStudio,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    tour3dUrl: '',
    mapCoords: { x: 80, y: 35 },
    views: 520,
    inquiries: 38,
    rating: 4.2,
    reviews: [
      { id: 1, user: 'Sabbir Ahmed', rating: 4, comment: 'Nice place for bachelors. Internet is fast. Water supply is regular.', date: '2026-04-10' }
    ]
  },
  {
    id: 4,
    title: 'Luxury Commercial Office Space in Banani',
    description: 'Fully furnished dynamic corporate workspace in Banani. Central AC system, conference rooms, fire exits, lift, security access, reception lobby. High-speed networking structure ready for quick operations.',
    price: 150000,
    originalPrice: 150000,
    type: 'rent',
    category: 'Office Space',
    division: 'Dhaka',
    district: 'Dhaka',
    area: 'Banani',
    bedrooms: 4,
    bathrooms: 3,
    size: 3200,
    isFurnished: true,
    targetAudience: 'family',
    availableFrom: '2026-07-15',
    status: 'Available',
    isFeatured: true,
    isNIDVerified: true,
    landlordName: 'Anisur Rahman',
    landlordPhone: '01711234567',
    landlordEmail: 'anisur@nestbd.com',
    landlordWhatsApp: '8801711234567',
    photos: images.commercialOffice,
    videoUrl: '',
    tour3dUrl: 'https://my.matterport.com/show/?m=mocktour',
    mapCoords: { x: 42, y: 48 },
    views: 180,
    inquiries: 6,
    rating: 5.0,
    reviews: []
  },
  {
    id: 5,
    title: 'Brand New Duplex Villa in Halishahar, Chittagong',
    description: 'Magnificent 4 bedroom brand new duplex villa. Features modular kitchen, servant quarters, private rooftop garden, garage space for two cars. Located in a secured residential area in Halishahar.',
    price: 18500000,
    originalPrice: 19000000,
    type: 'sale',
    category: 'Residential',
    division: 'Chittagong',
    district: 'Chittagong',
    area: 'Halishahar',
    bedrooms: 4,
    bathrooms: 4,
    size: 3500,
    isFurnished: false,
    targetAudience: 'family',
    availableFrom: '2026-06-25',
    status: 'Available',
    isFeatured: true,
    isNIDVerified: true,
    landlordName: 'Choudhury Akbar',
    landlordPhone: '01511223344',
    landlordEmail: 'akbar.c@outlook.com',
    landlordWhatsApp: '8801511223344',
    photos: images.familyApartment,
    videoUrl: '',
    tour3dUrl: '',
    mapCoords: { x: 65, y: 85 },
    views: 890,
    inquiries: 42,
    rating: 4.9,
    reviews: []
  },
  {
    id: 6,
    title: 'Budget Apartment in Mirpur Sector-10',
    description: 'Affordable family apartment in Mirpur near metro station. 3 bed, 2 bath, tiled dining space. Water and gas supply available 24/7. Metro access facilitates easy commute.',
    price: 22000,
    originalPrice: 22000,
    type: 'rent',
    category: 'Residential',
    division: 'Dhaka',
    district: 'Dhaka',
    area: 'Mirpur',
    bedrooms: 3,
    bathrooms: 2,
    size: 1100,
    isFurnished: false,
    targetAudience: 'family',
    availableFrom: '2026-07-01',
    status: 'Available',
    isFeatured: false,
    isNIDVerified: false,
    landlordName: 'Jahangir Alam',
    landlordPhone: '01671234567',
    landlordEmail: 'jahangir.alam@yahoo.com',
    landlordWhatsApp: '8801671234567',
    photos: images.familyApartment,
    videoUrl: '',
    tour3dUrl: '',
    mapCoords: { x: 25, y: 40 },
    views: 310,
    inquiries: 18,
    rating: 4.0,
    reviews: []
  },
  {
    id: 7,
    title: 'Single Executive Room in Nikunja-2',
    description: 'Single executive room with attached bath in a shared apartment. Ideal for bachelors or working executives. Walking distance to Dhaka Airport Road and Nikunja Lake park.',
    price: 7500,
    originalPrice: 8000,
    type: 'rent',
    category: 'Single Room',
    division: 'Dhaka',
    district: 'Dhaka',
    area: 'Mirpur',
    bedrooms: 1,
    bathrooms: 1,
    size: 320,
    isFurnished: true,
    targetAudience: 'bachelor',
    availableFrom: '2026-07-01',
    status: 'Available',
    isFeatured: false,
    isNIDVerified: true,
    landlordName: 'Mahmudul Hasan',
    landlordPhone: '01819876543',
    landlordEmail: 'mahmudul@gmail.com',
    landlordWhatsApp: '8801819876543',
    photos: images.cozyStudio,
    videoUrl: '',
    tour3dUrl: '',
    mapCoords: { x: 38, y: 28 },
    views: 140,
    inquiries: 5,
    rating: 4.3,
    reviews: []
  },
  {
    id: 8,
    title: 'Premium Duplex Villa in Uttara Sector 3',
    description: 'Splendid architectural design, double height ceiling lobby, internal spiral staircase, backyard garden, and garage space for three vehicles. Ready for occupancy in sector 3 of Uttara.',
    price: 24000000,
    originalPrice: 24500000,
    type: 'sale',
    category: 'Residential',
    division: 'Dhaka',
    district: 'Dhaka',
    area: 'Uttara',
    bedrooms: 5,
    bathrooms: 5,
    size: 4200,
    isFurnished: false,
    targetAudience: 'family',
    availableFrom: '2026-07-10',
    status: 'Available',
    isFeatured: true,
    isNIDVerified: true,
    landlordName: 'Anisur Rahman',
    landlordPhone: '01711234567',
    landlordEmail: 'anisur@nestbd.com',
    landlordWhatsApp: '8801711234567',
    photos: images.luxuryDuplex,
    videoUrl: '',
    tour3dUrl: '',
    mapCoords: { x: 35, y: 15 },
    views: 610,
    inquiries: 19,
    rating: 4.9,
    reviews: []
  },
  {
    id: 9,
    title: 'Cozy Sublet in Bashundhara R/A Block C',
    description: 'A spacious master bed sublet available for a small family or executive. Shared drawing, dining, and kitchen. Clean environment with standard utilities and elevator access.',
    price: 10000,
    originalPrice: 10000,
    type: 'rent',
    category: 'Sublet',
    division: 'Dhaka',
    district: 'Dhaka',
    area: 'Gulshan',
    bedrooms: 1,
    bathrooms: 1,
    size: 450,
    isFurnished: true,
    targetAudience: 'bachelor',
    availableFrom: '2026-07-01',
    status: 'Available',
    isFeatured: false,
    isNIDVerified: false,
    landlordName: 'Jahangir Alam',
    landlordPhone: '01671234567',
    landlordEmail: 'jahangir.alam@yahoo.com',
    landlordWhatsApp: '8801671234567',
    photos: images.subletRoom,
    videoUrl: '',
    tour3dUrl: '',
    mapCoords: { x: 50, y: 45 },
    views: 220,
    inquiries: 12,
    rating: 4.1,
    reviews: []
  },
  {
    id: 10,
    title: 'Colorful Child-Friendly Room in Dhanmondi',
    description: 'Beautifully themed child room inside a luxury apartment. Contains modular storage, desk, reading lights, safety window grids, and a playful design. Perfect for children or students.',
    price: 18000,
    originalPrice: 19500,
    type: 'rent',
    category: 'Child Room',
    division: 'Dhaka',
    district: 'Dhaka',
    area: 'Dhanmondi',
    bedrooms: 1,
    bathrooms: 1,
    size: 400,
    isFurnished: true,
    targetAudience: 'family',
    availableFrom: '2026-07-01',
    status: 'Available',
    isFeatured: false,
    isNIDVerified: true,
    landlordName: 'Mahmudul Hasan',
    landlordPhone: '01819876543',
    landlordEmail: 'mahmudul@gmail.com',
    landlordWhatsApp: '8801819876543',
    photos: images.childRoom,
    videoUrl: '',
    tour3dUrl: '',
    mapCoords: { x: 28, y: 75 },
    views: 180,
    inquiries: 4,
    rating: 4.7,
    reviews: []
  },
  {
    id: 11,
    title: 'Corporate Office Space in Agrabad C/A',
    description: 'Modern corporate space in Chittagong’s commercial hub. Central lift, generator backup, structured cabling, server room. Easy access to harbor and banking zones.',
    price: 85000,
    originalPrice: 85000,
    type: 'rent',
    category: 'Office Space',
    division: 'Chittagong',
    district: 'Chittagong',
    area: 'Agrabad',
    bedrooms: 3,
    bathrooms: 2,
    size: 1800,
    isFurnished: false,
    targetAudience: 'family',
    availableFrom: '2026-07-01',
    status: 'Available',
    isFeatured: false,
    isNIDVerified: true,
    landlordName: 'Choudhury Akbar',
    landlordPhone: '01511223344',
    landlordEmail: 'akbar.c@outlook.com',
    landlordWhatsApp: '8801511223344',
    photos: images.commercialOffice,
    videoUrl: '',
    tour3dUrl: '',
    mapCoords: { x: 60, y: 90 },
    views: 95,
    inquiries: 3,
    rating: 4.4,
    reviews: []
  },
  {
    id: 12,
    title: 'Zindabazar Office Complex (Whole Floor)',
    description: 'Premium business property for sale in Zindabazar, Sylhet. Highly visible corner location, elevator access, 24/7 security. Perfect for banks, IT offices, or medical centers.',
    price: 15000000,
    originalPrice: 15000000,
    type: 'sale',
    category: 'Office Space',
    division: 'Sylhet',
    district: 'Sylhet',
    area: 'Zindabazar',
    bedrooms: 6,
    bathrooms: 4,
    size: 2800,
    isFurnished: false,
    targetAudience: 'family',
    availableFrom: '2026-08-01',
    status: 'Available',
    isFeatured: true,
    isNIDVerified: false,
    landlordName: 'Syed Rafiq',
    landlordPhone: '01912345678',
    landlordEmail: 'rafiq@sylhethaven.com',
    landlordWhatsApp: '8801912345678',
    photos: images.commercialOffice,
    videoUrl: '',
    tour3dUrl: '',
    mapCoords: { x: 75, y: 40 },
    views: 240,
    inquiries: 11,
    rating: 4.6,
    reviews: []
  },
  {
    id: 13,
    title: 'Shared Flat Sublet in Shibgonj, Sylhet',
    description: 'Single bedroom sublet in a friendly, quiet shared flat in Shibgonj. Shared dining space and kitchen. Ideal for students or professional bachelors seeking low-cost accommodation.',
    price: 8000,
    originalPrice: 8000,
    type: 'rent',
    category: 'Sublet',
    division: 'Sylhet',
    district: 'Sylhet',
    area: 'Shibgonj',
    bedrooms: 1,
    bathrooms: 1,
    size: 400,
    isFurnished: true,
    targetAudience: 'bachelor',
    availableFrom: '2026-07-01',
    status: 'Available',
    isFeatured: false,
    isNIDVerified: false,
    landlordName: 'Syed Rafiq',
    landlordPhone: '01912345678',
    landlordEmail: 'rafiq@sylhethaven.com',
    landlordWhatsApp: '8801912345678',
    photos: images.subletRoom,
    videoUrl: '',
    tour3dUrl: '',
    mapCoords: { x: 82, y: 38 },
    views: 110,
    inquiries: 7,
    rating: 4.0,
    reviews: []
  },
  {
    id: 14,
    title: 'Gulshan Premium Child Room Suite',
    description: 'Ensuite children’s room with safety locks, study desk, double bed, and specialized kids décor. Located inside an elite apartment building with kids playground on the ground floor.',
    price: 25000,
    originalPrice: 25000,
    type: 'rent',
    category: 'Child Room',
    division: 'Dhaka',
    district: 'Dhaka',
    area: 'Gulshan',
    bedrooms: 1,
    bathrooms: 1,
    size: 480,
    isFurnished: true,
    targetAudience: 'family',
    availableFrom: '2026-07-01',
    status: 'Available',
    isFeatured: true,
    isNIDVerified: true,
    landlordName: 'Anisur Rahman',
    landlordPhone: '01711234567',
    landlordEmail: 'anisur@nestbd.com',
    landlordWhatsApp: '8801711234567',
    photos: images.childRoom,
    videoUrl: '',
    tour3dUrl: '',
    mapCoords: { x: 47, y: 52 },
    views: 310,
    inquiries: 14,
    rating: 4.8,
    reviews: []
  },
  {
    id: 15,
    title: 'Executive Sublet Room in Halishahar, Chittagong',
    description: 'Nice, clean sublet room in Chittagong near high school. Attached private balcony, common bath. Rent includes electricity, gas, and WiFi internet bills.',
    price: 9000,
    originalPrice: 9000,
    type: 'rent',
    category: 'Sublet',
    division: 'Chittagong',
    district: 'Chittagong',
    area: 'Halishahar',
    bedrooms: 1,
    bathrooms: 1,
    size: 420,
    isFurnished: true,
    targetAudience: 'bachelor',
    availableFrom: '2026-07-05',
    status: 'Available',
    isFeatured: false,
    isNIDVerified: true,
    landlordName: 'Choudhury Akbar',
    landlordPhone: '01511223344',
    landlordEmail: 'akbar.c@outlook.com',
    landlordWhatsApp: '8801511223344',
    photos: images.subletRoom,
    videoUrl: '',
    tour3dUrl: '',
    mapCoords: { x: 67, y: 82 },
    views: 195,
    inquiries: 9,
    rating: 4.2,
    reviews: []
  },
  {
    id: 16,
    title: 'Modern Child-Friendly Flat in Uttara Sector 11',
    description: 'A beautiful child-friendly apartment for sale. Features child safety locks on all balconies/windows, custom playroom area, and natural sunlight in all bedrooms. Close to Uttara Lake.',
    price: 12000000,
    originalPrice: 12500000,
    type: 'sale',
    category: 'Child Room',
    division: 'Dhaka',
    district: 'Dhaka',
    area: 'Uttara',
    bedrooms: 3,
    bathrooms: 3,
    size: 1550,
    isFurnished: true,
    targetAudience: 'family',
    availableFrom: '2026-07-01',
    status: 'Available',
    isFeatured: false,
    isNIDVerified: true,
    landlordName: 'Anisur Rahman',
    landlordPhone: '01711234567',
    landlordEmail: 'anisur@nestbd.com',
    landlordWhatsApp: '8801711234567',
    photos: images.childRoom,
    videoUrl: '',
    tour3dUrl: '',
    mapCoords: { x: 39, y: 18 },
    views: 420,
    inquiries: 18,
    rating: 4.7,
    reviews: []
  }
]

const cleanListings = (list) => {
  return list.map(l => {
    let cat = l.category
    if (cat === 'Residential') {
      if (l.title.toLowerCase().includes('duplex') || l.title.toLowerCase().includes('villa')) {
        cat = 'House'
      } else {
        cat = 'Flat'
      }
    } else if (cat === 'Child Room') {
      cat = 'Flat'
    } else if (cat === 'Sublet') {
      cat = 'Single Room'
    }
    return { ...l, category: cat }
  })
}

export const store = reactive({
  // Auth state
  currentUser: parsedState?.currentUser || {
    name: 'Murad Hossain',
    email: 'murad@example.com',
    phone: '01712987654',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    role: 'tenant', // tenant / landlord / admin
    isNIDVerified: false,
    nidDocument: null
  },
  
  // App state
  listings: parsedState?.listings ? cleanListings(parsedState.listings) : cleanListings(defaultListings),
  pendingListings: parsedState?.pendingListings || [
    {
      id: 101,
      title: 'Beautiful Flat in Uttara Sector 4',
      description: 'A cozy 2 BHK apartment near Uttara park. Modern layout with south facing balcony.',
      price: 25000,
      type: 'rent',
      division: 'Dhaka',
      district: 'Dhaka',
      area: 'Uttara',
      bedrooms: 2,
      bathrooms: 2,
      size: 1050,
      isFurnished: true,
      targetAudience: 'family',
      availableFrom: '2026-07-10',
      status: 'Under Review',
      isFeatured: false,
      isNIDVerified: false,
      landlordName: 'Imtiaz Ahmed',
      landlordPhone: '01722334455',
      landlordEmail: 'imtiaz@gmail.com',
      landlordWhatsApp: '8801722334455',
      photos: images.modernFlat,
      videoUrl: '',
      tour3dUrl: '',
      mapCoords: { x: 38, y: 22 },
      views: 0,
      inquiries: 0,
      rating: 0,
      reviews: []
    }
  ],
  
  // Tenant Specifics
  watchlist: parsedState?.watchlist || [1, 3], // Saved property IDs
  recentlyViewed: parsedState?.recentlyViewed || [2, 3, 1], // History IDs (max 10)
  searchHistory: parsedState?.searchHistory || [
    '3 bed flat in Gulshan Dhaka',
    'Studio apartment Sylhet Uposhahar',
    'Dhanmondi apartments under 40000 BDT'
  ],
  priceDropAlerts: parsedState?.priceDropAlerts || { 1: true, 3: true },
  
  // Landlord verification statuses
  nidVerificationRequests: parsedState?.nidVerificationRequests || [
    {
      id: 1,
      landlordName: 'Jahangir Alam',
      nidNumber: '8204928491',
      fileUrl: 'nid_card_draft.jpg',
      status: 'Pending'
    }
  ],
  
  // System messages/notifications
  notifications: parsedState?.notifications || [
    { id: 1, title: 'Price drop alert!', message: 'The price for Uposhahar Studio Flat dropped from 13,500 BDT to 12,000 BDT.', read: false, time: '1 hour ago' },
    { id: 2, title: 'Inquiry response', message: 'Landlord Anisur Rahman accepted your inquiry on Gulshan-2 Flat.', read: false, time: '2 hours ago' },
    { id: 3, title: 'Listing approved', message: 'Your listing "Beautiful Flat in Uttara Sector 4" is currently under review by Admin.', read: true, time: '1 day ago' }
  ],

  // Reported listings
  reports: parsedState?.reports || [
    { id: 1, listingId: 6, reason: 'Incorrect rental price listed.', reportedBy: 'Riad Karim', status: 'Pending' }
  ],
  
  // Navigation / Router emulation (since it is a mock frontend)
  currentPage: 'home', // home, search, detail, landlord-dashboard, tenant-dashboard, admin-dashboard, post-property, area-page
  selectedListingId: 1,
  selectedArea: 'Dhaka', // Default City/Area page filter
  isChatOpen: false,
  
  // Dynamic search filters
  searchFilters: {
    query: '',
    division: 'All',
    district: 'All',
    area: 'All',
    category: 'All',
    priceMin: 0,
    priceMax: 200000,
    bedrooms: 'Any',
    bathrooms: 'Any',
    isFurnished: 'Any', // Any, Furnished, Unfurnished
    targetAudience: 'Any', // Any, Family, Bachelor
    availableFrom: '',
    type: 'rent', // rent / sale
    sort: 'newest' // newest, price-asc, price-desc, most-saved
  },
  
  // AI Chat Bot history
  chatHistory: [
    { id: 1, sender: 'bot', text: 'Hello! I am NestBot, your AI Assistant. I can help you find rental properties in Bangladesh or assist in managing your listings. Try asking me "find 2 bed flat in Sylhet under 15,000"!', time: 'Just now' }
  ]
})

// Persistence logic
watch(() => store, (newState) => {
  localStorage.setItem('nestbd_state', JSON.stringify(newState))
}, { deep: true })

// Watch for search filter type changes globally to keep priceMax in logical ranges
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

// Helper Actions
export const actions = {
  // Navigation Helper
  navigateTo(page, extra = null) {
    store.currentPage = page
    if (page === 'detail' && extra) {
      store.selectedListingId = extra
      // Add to recently viewed
      if (!store.recentlyViewed.includes(extra)) {
        store.recentlyViewed.unshift(extra)
        if (store.recentlyViewed.length > 10) {
          store.recentlyViewed.pop()
        }
      } else {
        // move to front
        store.recentlyViewed = store.recentlyViewed.filter(id => id !== extra)
        store.recentlyViewed.unshift(extra)
      }
    } else if (page === 'area-page' && extra) {
      store.selectedArea = extra
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  },
  
  // Toggle Saved Watchlist
  toggleSaveListing(listingId) {
    const index = store.watchlist.indexOf(listingId)
    if (index === -1) {
      store.watchlist.push(listingId)
      store.notifications.unshift({
        id: Date.now(),
        title: 'Property Saved',
        message: `Saved listing #${listingId} to your watchlist. You will receive alerts if the price changes.`,
        read: false,
        time: 'Just now'
      })
    } else {
      store.watchlist.splice(index, 1)
    }
  },
  
  // Create / Post property
  postProperty(listingData) {
    const newId = store.listings.length + store.pendingListings.length + 100
    const newListing = {
      id: newId,
      views: 0,
      inquiries: 0,
      rating: 0,
      reviews: [],
      status: 'Under Review',
      isFeatured: listingData.boosted || false,
      isNIDVerified: store.currentUser.isNIDVerified,
      landlordName: store.currentUser.name,
      landlordPhone: store.currentUser.phone,
      landlordEmail: store.currentUser.email,
      landlordWhatsApp: '88' + store.currentUser.phone,
      photos: listingData.photos && listingData.photos.length ? listingData.photos : images.modernFlat,
      videoUrl: listingData.videoUrl || '',
      tour3dUrl: listingData.tour3dUrl || '',
      mapCoords: { x: Math.floor(Math.random() * 80) + 10, y: Math.floor(Math.random() * 80) + 10 },
      ...listingData
    }
    store.pendingListings.push(newListing)
    
    // Add transaction to history if boosted
    if (listingData.boosted) {
      store.notifications.unshift({
        id: Date.now(),
        title: 'Boost Purchased!',
        message: `Standard Boost applied to your new listing for BDT ${listingData.boostAmount}. Approval pending.`,
        read: false,
        time: 'Just now'
      })
    }
    
    // Notify admin queue
    store.notifications.unshift({
      id: Date.now() + 1,
      title: 'Review Required',
      message: `New listing "${newListing.title}" submitted by landlord ${newListing.landlordName} requires approval.`,
      read: false,
      time: 'Just now'
    })
    
    this.navigateTo('landlord-dashboard')
  },
  
  // Admin Operations
  approveListing(listingId) {
    const index = store.pendingListings.findIndex(l => l.id === listingId)
    if (index !== -1) {
      const listing = store.pendingListings.splice(index, 1)[0]
      listing.status = 'Available'
      store.listings.unshift(listing)
      
      store.notifications.unshift({
        id: Date.now(),
        title: 'Listing Approved!',
        message: `Your listing "${listing.title}" has been approved and is now live.`,
        read: false,
        time: 'Just now'
      })
    }
  },
  
  rejectListing(listingId, reason = 'Listing did not pass our authenticity checks.') {
    const index = store.pendingListings.findIndex(l => l.id === listingId)
    if (index !== -1) {
      const listing = store.pendingListings.splice(index, 1)[0]
      
      store.notifications.unshift({
        id: Date.now(),
        title: 'Listing Rejected',
        message: `Your listing "${listing.title}" was rejected. Reason: ${reason}`,
        read: false,
        time: 'Just now'
      })
    }
  },
  
  // Apply for landlord verification
  applyNID(nidNumber) {
    store.currentUser.isNIDVerified = false
    const newRequest = {
      id: store.nidVerificationRequests.length + 1,
      landlordName: store.currentUser.name,
      nidNumber: nidNumber,
      fileUrl: 'uploaded_nid.png',
      status: 'Pending'
    }
    store.nidVerificationRequests.unshift(newRequest)
    
    store.notifications.unshift({
      id: Date.now(),
      title: 'NID Submitted',
      message: 'Your NID has been submitted for admin verification. This usually takes 24 hours.',
      read: false,
      time: 'Just now'
    })
  },
  
  approveNID(requestId) {
    const req = store.nidVerificationRequests.find(r => r.id === requestId)
    if (req) {
      req.status = 'Approved'
      if (req.landlordName === store.currentUser.name) {
        store.currentUser.isNIDVerified = true
      }
      
      // Update all listings of this landlord to verified
      store.listings.forEach(l => {
        if (l.landlordName === req.landlordName) {
          l.isNIDVerified = true
        }
      })
      store.pendingListings.forEach(l => {
        if (l.landlordName === req.landlordName) {
          l.isNIDVerified = true
        }
      })
      
      store.notifications.unshift({
        id: Date.now(),
        title: 'NID Verified!',
        message: `Landlord "${req.landlordName}" verification badge has been approved.`,
        read: false,
        time: 'Just now'
      })
    }
  },
  
  rejectNID(requestId) {
    const req = store.nidVerificationRequests.find(r => r.id === requestId)
    if (req) {
      req.status = 'Rejected'
      store.notifications.unshift({
        id: Date.now(),
        title: 'NID Rejected',
        message: `Landlord verification request for "${req.landlordName}" was rejected.`,
        read: false,
        time: 'Just now'
      })
    }
  },

  // Mark status (Rented / Under Review / Available)
  updateListingStatus(listingId, newStatus) {
    const listing = store.listings.find(l => l.id === listingId)
    if (listing) {
      listing.status = newStatus
    }
  },
  
  // Delete listing
  deleteListing(listingId) {
    store.listings = store.listings.filter(l => l.id !== listingId)
    store.pendingListings = store.pendingListings.filter(l => l.id !== listingId)
  },

  // Add review
  addReview(listingId, reviewData) {
    const listing = store.listings.find(l => l.id === listingId)
    if (listing) {
      const newReview = {
        id: Date.now(),
        user: store.currentUser.name,
        rating: reviewData.rating,
        comment: reviewData.comment,
        date: new Date().toISOString().split('T')[0]
      }
      listing.reviews.unshift(newReview)
      
      // Re-calculate rating
      const sum = listing.reviews.reduce((acc, curr) => acc + curr.rating, 0)
      listing.rating = parseFloat((sum / listing.reviews.length).toFixed(1))
    }
  },

  // Chat message send and auto-reply
  sendChatMessage(text) {
    if (!text.trim()) return
    
    // Add user message
    store.chatHistory.push({
      id: Date.now(),
      sender: 'user',
      text: text,
      time: 'Just now'
    })
    
    // Auto parsing NLP reply
    setTimeout(() => {
      const query = text.toLowerCase()
      let replyText = ""
      let matchedProps = []
      
      if (query.includes('sylhet') || query.includes('uposhahar')) {
        matchedProps = store.listings.filter(l => l.division === 'Sylhet')
        replyText = `I found ${matchedProps.length} matching properties in Sylhet. Here is our recommended listing: Uposhahar Studio flat.`
      } else if (query.includes('gulshan') || query.includes('lake') || query.includes('bhk')) {
        matchedProps = store.listings.filter(l => l.area === 'Gulshan')
        replyText = `Based on your request, I found Gulshan properties. Here is the best Match: "${matchedProps[0]?.title}" for BDT ${matchedProps[0]?.price.toLocaleString()}/month.`
      } else if (query.includes('rent') || query.includes('flat') || query.includes('house')) {
        matchedProps = store.listings.filter(l => l.type === 'rent').slice(0, 2)
        replyText = `Here are some active rental listings that match your description. Click on them to see details!`
      } else if (query.includes('how to post') || query.includes('landlord') || query.includes('sell')) {
        replyText = `To post a property, click the "Post Property" button in the navigation header. You can fill out the 4-step wizard with photos, description, and contact info, then choose to boost your listing to appear at the top!`
      } else {
        replyText = "I parsed your search. I recommend checking our Search Explorer tab where you can apply multi-filters for price range, furnish status, and specific Dhaka/Sylhet zones."
      }
      
      store.chatHistory.push({
        id: Date.now() + 1,
        sender: 'bot',
        text: replyText,
        properties: matchedProps.map(m => ({ id: m.id, title: m.title, price: m.price, area: m.area, photos: m.photos })),
        time: 'Just now'
      })
    }, 800)
  },

  // Natural Language Search parser
  runNLPSearch(nlQuery) {
    store.searchFilters.query = nlQuery
    const query = nlQuery.toLowerCase()
    
    // Reset filters before mapping
    store.searchFilters.division = 'All'
    store.searchFilters.area = 'All'
    store.searchFilters.category = 'All'
    store.searchFilters.bedrooms = 'Any'
    store.searchFilters.priceMax = 200000

    // Parse category
    if (query.includes('flat') || query.includes('apartment') || query.includes('hostel')) {
      store.searchFilters.category = 'Flat'
    } else if (query.includes('house') || query.includes('villa') || query.includes('duplex')) {
      store.searchFilters.category = 'House'
    } else if (query.includes('single') || query.includes('studio') || query.includes('room') || query.includes('sublet')) {
      store.searchFilters.category = 'Single Room'
    } else if (query.includes('office') || query.includes('commercial') || query.includes('workspace')) {
      store.searchFilters.category = 'Office Space'
    }
    
    // Simple parsing logic
    if (query.includes('sylhet')) store.searchFilters.division = 'Sylhet'
    if (query.includes('dhaka')) store.searchFilters.division = 'Dhaka'
    if (query.includes('chittagong')) store.searchFilters.division = 'Chittagong'
    
    if (query.includes('gulshan')) {
      store.searchFilters.division = 'Dhaka'
      store.searchFilters.area = 'Gulshan'
    }
    if (query.includes('dhanmondi')) {
      store.searchFilters.division = 'Dhaka'
      store.searchFilters.area = 'Dhanmondi'
    }
    if (query.includes('uposhahar')) {
      store.searchFilters.division = 'Sylhet'
      store.searchFilters.area = 'Uposhahar'
    }

    // Bedroom count parsing
    if (query.includes('1 bed') || query.includes('1bed') || query.includes('studio')) {
      store.searchFilters.bedrooms = 1
    } else if (query.includes('2 bed') || query.includes('2bed') || query.includes('2 bhk')) {
      store.searchFilters.bedrooms = 2
    } else if (query.includes('3 bed') || query.includes('3bed') || query.includes('3 bhk')) {
      store.searchFilters.bedrooms = 3
    }

    // Price parsing: e.g. "under 15,000" or "under 15000"
    const priceMatch = query.match(/under\s*([\d,]+)/)
    if (priceMatch) {
      const parsedPrice = parseInt(priceMatch[1].replace(/,/g, ''))
      if (!isNaN(parsedPrice)) {
        store.searchFilters.priceMax = parsedPrice
      }
    }
    
    // Record search in history
    if (!store.searchHistory.includes(nlQuery)) {
      store.searchHistory.unshift(nlQuery)
      if (store.searchHistory.length > 10) store.searchHistory.pop()
    }
    
    this.navigateTo('search')
  }
}
export default { store, actions }
