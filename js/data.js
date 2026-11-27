// Initial Dummy Data for Offline Travel & Event Booking App
// No external internet dependencies - All assets and data are 100% offline self-contained.

const SEED_DATA = {
  users: [
    {
      id: "usr_admin",
      name: "Alex Vance (Admin)",
      email: "admin@travel.com",
      password: "admin",
      phone: "+1 800-555-0190",
      role: "admin",
      createdAt: "2026-01-10T08:00:00Z"
    },
    {
      id: "usr_demo",
      name: "Sarah Miller",
      email: "user@travel.com",
      password: "user",
      phone: "+1 415-555-2671",
      role: "user",
      createdAt: "2026-01-15T10:30:00Z"
    }
  ],

  trips: [
    {
      id: "trp_1",
      title: "Bali Tropical Paradise & Nusa Penida",
      category: "Beach",
      type: "Trip",
      location: "Bali, Indonesia",
      duration: "5 Days / 4 Nights",
      price: 499,
      rating: 4.9,
      reviewsCount: 148,
      featured: true,
      popular: true,
      bannerGradient: "linear-gradient(135deg, #0ba360 0%, #3cba92 100%)",
      themeColor: "#0ba360",
      iconType: "beach",
      description: "Escape to the enchanting Island of the Gods. Explore lush green rice terraces in Ubud, dive with manta rays off Nusa Penida's pristine shores, marvel at ancient sea temples, and unwind with traditional Balinese wellness experiences.",
      highlights: [
        "Speedboat tour to Kelingking Secret Beach & Crystal Bay",
        "Sunrise trek across Mount Batur volcano",
        "Traditional Balinese cooking class & dinner in Ubud",
        "Private villa accommodation with infinity pool access"
      ],
      inclusions: [
        "4-Star Luxury Villa stay",
        "All local transfers & speedboat tickets",
        "Daily gourmet breakfast & 2 dinners",
        "Certified English-speaking guide",
        "Snorkeling gear & temple entry passes"
      ],
      itinerary: [
        { day: 1, title: "Arrival & Jimbaran Sunset Dinner", desc: "Welcome at Denpasar Airport, transfer to resort, fresh coconut greeting, and candlelit seafood dinner on Jimbaran Beach." },
        { day: 2, title: "Ubud Culture & Sacred Monkey Forest", desc: "Visit Tegallalang rice paddies, Tirta Empul holy spring temple, and explore art markets." },
        { day: 3, title: "Nusa Penida Island Adventure", desc: "Fast boat cruise to Nusa Penida, photo stop at Kelingking T-Rex cliff, and snorkeling in Manta Bay." },
        { day: 4, title: "Mount Batur & Spa Relaxation", desc: "Early morning viewpoint trek followed by hot natural springs soak and afternoon aromatherapy spa." },
        { day: 5, title: "Tanah Lot & Departure", desc: "Visit the iconic offshore rock temple Tanah Lot before airport transfer." }
      ]
    },
    {
      id: "trp_2",
      title: "Swiss Alps Express & Glacier Trek",
      category: "Mountain",
      type: "Trip",
      location: "Interlaken, Switzerland",
      duration: "6 Days / 5 Nights",
      price: 899,
      rating: 4.95,
      reviewsCount: 96,
      featured: true,
      popular: true,
      bannerGradient: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
      themeColor: "#1e3c72",
      iconType: "mountain",
      description: "Experience the peak of European alpine majesty. Journey through Switzerland's snow-capped peaks, crystal alpine lakes, and world-renowned glacier trains in Interlaken, Grindelwald, and Zermatt.",
      highlights: [
        "Cogwheel train journey up to Jungfraujoch 'Top of Europe'",
        "Guided crampon glacier walk on Aletsch Glacier",
        "Matterhorn panorama viewing in car-free Zermatt",
        "Scenic Lake Brienz steamboat cruise"
      ],
      inclusions: [
        "Swiss Rail 1st Class Flex Pass",
        "Mountain chalet stays with alpine views",
        "Daily Swiss fondue & breakfast",
        "Glacier excursion gear & mountain guide",
        "Luggage transfer service between stations"
      ],
      itinerary: [
        { day: 1, title: "Zurich to Interlaken by GoldenPass", desc: "Board the panoramic train through mountain valleys and check into chalet." },
        { day: 2, title: "Jungfraujoch Summit", desc: "Ascend 3,454m to the highest railway station in Europe, ice palace tour." },
        { day: 3, title: "Grindelwald First & Cliff Walk", desc: "Suspension bridge walkway with panoramic Eiger north face vistas." },
        { day: 4, title: "Scenic Transfer to Zermatt", desc: "Arrive in alpine village with unbroken views of the legendary Matterhorn." },
        { day: 5, title: "Gornergrat Mountain Vista", desc: "Panoramic train ride to 3,100m overlooking 29 four-thousand-meter peaks." },
        { day: 6, title: "Geneva / Zurich Departure", desc: "Morning Swiss pastry breakfast and scenic departure train." }
      ]
    },
    {
      id: "trp_3",
      title: "Neon Horizon Music & Arts Festival 2026",
      category: "Festival",
      type: "Event",
      location: "Austin, Texas, USA",
      duration: "3 Days Weekend Pass",
      price: 299,
      rating: 4.85,
      reviewsCount: 310,
      featured: true,
      popular: true,
      bannerGradient: "linear-gradient(135deg, #8a2387 0%, #e94057 50%, #f27121 100%)",
      themeColor: "#e94057",
      iconType: "festival",
      description: "The premier global open-air electronic and indie music festival. Featuring 5 massive visual stages, immersive interactive art domes, laser spectacles, and over 60 international top-charting performers.",
      highlights: [
        "Access to Mainstage, Techno Sphere & Neon Woods",
        "Cutting-edge holographic 3D laser projection visuals",
        "Culinary village with 50+ award-winning food vendors",
        "Silent disco afterparties under the starry Texas skies"
      ],
      inclusions: [
        "3-Day RFID wristband pass",
        "Free refillable water station access",
        "Festival merch pack (T-shirt, enamel pin, LED lanyard)",
        "Complimentary city shuttles to and from venue"
      ],
      itinerary: [
        { day: 1, title: "Friday: Grand Opening & Sunset Beats", desc: "Gates open at 2 PM. Opening ceremonies and headliner kickoff sets till midnight." },
        { day: 2, title: "Saturday: Mainstage Megashow", desc: "Art pavilions, surprise guest sets, and synchronized drone light extravaganza." },
        { day: 3, title: "Sunday: The Finale & Fireworks", desc: "Closing superstar countdown, laser finale, and farewell silent disco." }
      ]
    },
    {
      id: "trp_4",
      title: "Kyoto Heritage & Cherry Blossom Odyssey",
      category: "Cultural",
      type: "Trip",
      location: "Kyoto, Japan",
      duration: "4 Days / 3 Nights",
      price: 649,
      rating: 4.92,
      reviewsCount: 182,
      featured: false,
      popular: true,
      bannerGradient: "linear-gradient(135deg, #f857a6 0%, #ff5858 100%)",
      themeColor: "#f857a6",
      iconType: "cultural",
      description: "Immerse yourself in Japan's poetic historical heart. Walk among thousand-year-old vermilion torii gates at Fushimi Inari, experience a serene tea ceremony, and witness Kyoto's historic temples bathed in pastel pink cherry blossoms.",
      highlights: [
        "Private evening tea masterclass in historic Gion district",
        "Walking under thousands of torii gates at Fushimi Inari Taisha",
        "Bamboo Grove meditation walk in Arashiyama at dawn",
        "Traditional Ryokan stay with authentic Kaiseki multi-course dinner"
      ],
      inclusions: [
        "3 Nights in luxury authentic Ryokan with private onsen",
        "Traditional Kimono rental and professional portrait session",
        "All temple and shrine entry tickets",
        "Daily Japanese Kaiseki dining"
      ],
      itinerary: [
        { day: 1, title: "Kyoto Arrival & Gion Lanterns", desc: "Check into traditional ryokan, evening stroll along Pontocho alley." },
        { day: 2, title: "Fushimi Inari & Golden Pavilion", desc: "Morning mountain shrine hike, then afternoon at Kinkaku-ji golden temple." },
        { day: 3, title: "Arashiyama Bamboo & Monkey Park", desc: "Cross the Togetsukyo Bridge, zen rock garden walk at Tenryu-ji." },
        { day: 4, title: "Philosopher's Path & Farewell", desc: "Cherry blossom canal walk and souvenir shopping at Kyoto Station." }
      ]
    },
    {
      id: "trp_5",
      title: "Sahara Starlight Desert Safari",
      category: "Adventure",
      type: "Trip",
      location: "Merzouga, Morocco",
      duration: "3 Days / 2 Nights",
      price: 349,
      rating: 4.78,
      reviewsCount: 88,
      featured: false,
      popular: false,
      bannerGradient: "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)",
      themeColor: "#f7971e",
      iconType: "adventure",
      description: "Traverse high golden sand dunes on camelback, savor warm Berber tagine around campfire acoustic music, and sleep in luxury nomadic tents under an unpolluted galaxy of desert stars.",
      highlights: [
        "4x4 dune bashing thrill ride over Erg Chebbi dunes",
        "Sunset camel trek through majestic golden sands",
        "Berber drum circles and stargazing astronomical briefing",
        "Sandboarding from the crest of 150-meter desert dunes"
      ],
      inclusions: [
        "Luxury glamping tent with private ensuite bathroom",
        "Round-trip 4WD air-conditioned transport from Marrakech",
        "Traditional Moroccan breakfast and candlelit tagine dinner",
        "Camel guide, scarves, and sandboard equipment"
      ],
      itinerary: [
        { day: 1, title: "Atlas Mountains to Dades Valley", desc: "Cross Tizi n'Tichka pass, explore UNESCO fortress Ait Benhaddou." },
        { day: 2, title: "Todra Gorge & Deep Desert Glamping", desc: "Towering rock canyons, sunset camel ride to desert luxury camp." },
        { day: 3, title: "Sunrise Dune Ride & Return", desc: "Watch the golden desert dawn, quad biking option, scenic return journey." }
      ]
    },
    {
      id: "trp_6",
      title: "Grand Colosseum & Imperial Rome Tour",
      category: "City Tour",
      type: "Event",
      location: "Rome, Italy",
      duration: "1 Day VIP Pass",
      price: 119,
      rating: 4.88,
      reviewsCount: 520,
      featured: false,
      popular: true,
      bannerGradient: "linear-gradient(135deg, #4b6cb7 0%, #182848 100%)",
      themeColor: "#4b6cb7",
      iconType: "city",
      description: "Walk in the footsteps of gladiators and Roman emperors. Skip the long lines with priority arena floor access, underground dungeons access, and a guided exploration of the Roman Forum and Palatine Hill.",
      highlights: [
        "Direct skip-the-line arena floor & underground chambers access",
        "Expert archaeologist-led storytelling and interactive audio headset",
        "Stunning panoramic view of the Forum from Palatine Hill",
        "Small group restricted to maximum 12 travelers"
      ],
      inclusions: [
        "All entry passes & skip-the-line privileges",
        "Licensed Roman archaeologist guide",
        "Personal wireless audio headset",
        "Artisan Italian gelato coupon"
      ],
      itinerary: [
        { day: 1, title: "Colosseum, Forum & Palatine Hill", desc: "9:00 AM entrance through gladiator gate, 3-hour comprehensive historic immersion." }
      ]
    },
    {
      id: "trp_7",
      title: "Amalfi Coast Yacht & Hidden Coves",
      category: "Beach",
      type: "Trip",
      location: "Positano & Capri, Italy",
      duration: "4 Days / 3 Nights",
      price: 780,
      rating: 4.96,
      reviewsCount: 114,
      featured: false,
      popular: true,
      bannerGradient: "linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)",
      themeColor: "#0072ff",
      iconType: "beach",
      description: "Cruise along dramatic cliffside villages, turquoise Mediterranean waters, and fragrant lemon groves. Sail around Capri's legendary Blue Grotto and dine on clifftop Michelin-rated terraces.",
      highlights: [
        "Private 40ft Catamaran day cruise around Capri and Faraglioni rocks",
        "Limoncello tasting in Sorrento clifftop orchards",
        "Walking tour through pastel-colored alleys of Positano",
        "Swimming in secluded turquoise coves unreachable by land"
      ],
      inclusions: [
        "Boutique cliffside hotel accommodation with sea view balcony",
        "Private skippered boat tour with prosecco & snacks",
        "Ferry and port transfers",
        "Daily Italian artisan breakfast"
      ],
      itinerary: [
        { day: 1, title: "Naples to Sorrento & Sunset Spritz", desc: "Transfer along coastline, welcome dinner overlooking Bay of Naples." },
        { day: 2, title: "Capri Island & Blue Grotto Yachting", desc: "Full-day private sailing, swim stops, lunch at Marina Grande." },
        { day: 3, title: "Positano & Ravello Gardens", desc: "Explore postcard-perfect Positano and Villa Rufolo gardens." },
        { day: 4, title: "Farewell Limoncello & Transfer", desc: "Lemon orchard walk, artisan tastings, and departure transfer." }
      ]
    },
    {
      id: "trp_8",
      title: "Tomorrow's Techno Underground Rave",
      category: "Festival",
      type: "Event",
      location: "Berlin, Germany",
      duration: "2 Nights Pass",
      price: 145,
      rating: 4.74,
      reviewsCount: 205,
      featured: false,
      popular: false,
      bannerGradient: "linear-gradient(135deg, #434343 0%, #000000 100%)",
      themeColor: "#ff007f",
      iconType: "festival",
      description: "An authentic, deep electronic music experience in an industrial heritage power plant venue in Berlin. Featuring high-fidelity Funktion-One acoustic sound systems and minimalist light art.",
      highlights: [
        "Skip-the-line priority queue access",
        "3 distinct industrial halls: Peak-time, Hypnotic, Ambient garden",
        "World-renowned Berlin resident DJs",
        "Zero photography policy for pure immersive underground vibe"
      ],
      inclusions: [
        "Weekend full access pass",
        "2 complimentary signature cocktails",
        "Complimentary coat check & locker rental"
      ],
      itinerary: [
        { day: 1, title: "Night 1: The Dark Warehouse", desc: "Doors open 11:00 PM. Non-stop industrial modular techno till sunrise." },
        { day: 2, title: "Night 2: Melodic & Ambient Sunrise", desc: "Garden chillout zones, hypnotic sets through Sunday afternoon." }
      ]
    }
  ],

  bookings: [
    {
      id: "BK-829104",
      tripId: "trp_1",
      tripTitle: "Bali Tropical Paradise & Nusa Penida",
      tripLocation: "Bali, Indonesia",
      category: "Beach",
      userId: "usr_demo",
      userName: "Sarah Miller",
      userEmail: "user@travel.com",
      userPhone: "+1 415-555-2671",
      travelDate: "2026-12-10",
      persons: 2,
      basePrice: 499,
      addOns: ["Travel Insurance (+$25)", "Airport Transfer (+$30)"],
      addOnsTotal: 55,
      taxAmount: 84.24,
      totalAmount: 1137.24,
      status: "Confirmed",
      paymentMethod: "Card (ending in 4242)",
      paymentStatus: "Paid",
      bookedAt: "2026-11-10T14:22:00Z"
    },
    {
      id: "BK-716290",
      tripId: "trp_3",
      tripTitle: "Neon Horizon Music & Arts Festival 2026",
      tripLocation: "Austin, Texas, USA",
      category: "Festival",
      userId: "usr_demo",
      userName: "Sarah Miller",
      userEmail: "user@travel.com",
      userPhone: "+1 415-555-2671",
      travelDate: "2026-11-28",
      persons: 1,
      basePrice: 299,
      addOns: ["VIP Fast-Pass (+$50)"],
      addOnsTotal: 50,
      taxAmount: 27.92,
      totalAmount: 376.92,
      status: "Confirmed",
      paymentMethod: "UPI (demo@okaxis)",
      paymentStatus: "Paid",
      bookedAt: "2026-11-12T09:15:00Z"
    }
  ]
};

// SVG Vector Illustration Artworks Generator (100% Offline Guaranteed)
function getTripArtworkSVG(iconType, title, location, width = "100%", height = "100%") {
  // Safe color gradients and landmarks embedded purely as vector paths
  switch (iconType) {
    case "beach":
      return `
        <svg viewBox="0 0 400 240" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" style="border-radius: inherit; display: block;">
          <defs>
            <linearGradient id="beachSky_${title.replace(/\s+/g, '')}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#FF7E5F"/>
              <stop offset="45%" stop-color="#FEB47B"/>
              <stop offset="80%" stop-color="#FFECCC"/>
              <stop offset="100%" stop-color="#38ef7d"/>
            </linearGradient>
            <linearGradient id="seaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#00c6ff"/>
              <stop offset="100%" stop-color="#0072ff"/>
            </linearGradient>
            <linearGradient id="sandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#f6d365"/>
              <stop offset="100%" stop-color="#fda085"/>
            </linearGradient>
          </defs>
          <!-- Sky -->
          <rect width="400" height="240" fill="url(#beachSky_${title.replace(/\s+/g, '')})"/>
          <!-- Glowing Sun -->
          <circle cx="200" cy="115" r="48" fill="#FFF275" opacity="0.95"/>
          <circle cx="200" cy="115" r="65" fill="#FFE066" opacity="0.35"/>
          <!-- Distant Island Hills -->
          <path d="M 0 145 Q 90 120 180 145 Q 260 128 350 148 Q 380 142 400 145 L 400 170 L 0 170 Z" fill="#2d6a4f" opacity="0.8"/>
          <!-- Ocean Waves -->
          <rect y="145" width="400" height="45" fill="url(#seaGrad)" opacity="0.85"/>
          <path d="M 0 155 Q 50 150 100 155 T 200 155 T 300 155 T 400 155" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.5"/>
          <path d="M 0 170 Q 70 165 140 170 T 280 170 T 400 170" stroke="#ffffff" stroke-width="2.5" fill="none" opacity="0.65"/>
          <!-- Sandy Shore -->
          <path d="M 0 180 Q 150 175 400 190 L 400 240 L 0 240 Z" fill="url(#sandGrad)"/>
          <!-- Silhouette Palm Trees -->
          <path d="M 50 240 Q 60 180 85 140 Q 87 138 90 140 Q 70 185 62 240 Z" fill="#1b4332"/>
          <!-- Palm Fronds -->
          <path d="M 87 138 Q 60 115 25 125 Q 55 130 87 138 Z" fill="#1b4332"/>
          <path d="M 87 138 Q 80 100 55 90 Q 75 110 87 138 Z" fill="#2d6a4f"/>
          <path d="M 87 138 Q 115 105 135 110 Q 115 125 87 138 Z" fill="#1b4332"/>
          <path d="M 87 138 Q 125 130 145 145 Q 115 145 87 138 Z" fill="#2d6a4f"/>
          <!-- Flying birds -->
          <path d="M 270 70 Q 278 62 286 70 Q 294 62 302 70" stroke="#333" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M 310 82 Q 316 76 322 82 Q 328 76 334 82" stroke="#333" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        </svg>
      `;

    case "mountain":
      return `
        <svg viewBox="0 0 400 240" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" style="border-radius: inherit; display: block;">
          <defs>
            <linearGradient id="mtnSky_${title.replace(/\s+/g, '')}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#0f2027"/>
              <stop offset="50%" stop-color="#203a43"/>
              <stop offset="100%" stop-color="#2c5364"/>
            </linearGradient>
            <linearGradient id="snowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="100%" stop-color="#d4e6f1"/>
            </linearGradient>
          </defs>
          <!-- Sky -->
          <rect width="400" height="240" fill="url(#mtnSky_${title.replace(/\s+/g, '')})"/>
          <!-- Alpine Sun -->
          <circle cx="280" cy="80" r="34" fill="#f9d423" opacity="0.9"/>
          <!-- Far Mountains -->
          <polygon points="60,240 180,90 280,240" fill="#3a6073"/>
          <polygon points="180,90 205,125 180,135 160,120" fill="url(#snowGrad)"/>
          <!-- Huge Swiss Peak -->
          <polygon points="120,240 240,60 380,240" fill="#243b55"/>
          <polygon points="240,60 275,115 240,128 215,110" fill="url(#snowGrad)"/>
          <!-- Fore Mountain -->
          <polygon points="-20,240 110,105 230,240" fill="#141e30"/>
          <polygon points="110,105 135,145 110,155 90,138" fill="url(#snowGrad)"/>
          <!-- Pine tree forest silhouette -->
          <path d="M 0 240 L 0 210 L 20 190 L 40 210 L 60 195 L 80 215 L 100 190 L 120 220 L 150 185 L 180 220 L 210 190 L 240 225 L 280 195 L 320 220 L 360 190 L 400 215 L 400 240 Z" fill="#0b132b"/>
          <!-- Cable Car -->
          <line x1="80" y1="90" x2="320" y2="170" stroke="#f1c40f" stroke-width="2"/>
          <rect x="180" y="125" width="22" height="18" rx="4" fill="#e74c3c"/>
          <line x1="191" y1="120" x2="191" y2="125" stroke="#f1c40f" stroke-width="2"/>
          <rect x="183" y="128" width="7" height="6" fill="#ecf0f1"/>
          <rect x="193" y="128" width="7" height="6" fill="#ecf0f1"/>
        </svg>
      `;

    case "festival":
      return `
        <svg viewBox="0 0 400 240" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" style="border-radius: inherit; display: block;">
          <defs>
            <linearGradient id="festSky_${title.replace(/\s+/g, '')}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#2b0036"/>
              <stop offset="50%" stop-color="#4a0e4e"/>
              <stop offset="100%" stop-color="#0d001a"/>
            </linearGradient>
            <linearGradient id="laser1" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#ff007f" stop-opacity="0.9"/>
              <stop offset="100%" stop-color="#ff007f" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="laser2" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stop-color="#00f2fe" stop-opacity="0.9"/>
              <stop offset="100%" stop-color="#00f2fe" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <!-- Background -->
          <rect width="400" height="240" fill="url(#festSky_${title.replace(/\s+/g, '')})"/>
          <!-- Stage Light Beams -->
          <polygon points="200,160 50,0 90,0" fill="url(#laser1)"/>
          <polygon points="200,160 310,0 350,0" fill="url(#laser2)"/>
          <polygon points="200,160 160,0 190,0" fill="#f9d423" opacity="0.4"/>
          <polygon points="200,160 210,0 240,0" fill="#ff007f" opacity="0.4"/>
          <!-- Sound Stage Rig Truss -->
          <polygon points="120,160 280,160 250,110 150,110" fill="#150826" stroke="#9b51e0" stroke-width="2"/>
          <circle cx="200" cy="135" r="22" fill="#00f2fe" opacity="0.8"/>
          <circle cx="200" cy="135" r="14" fill="#ffffff"/>
          <!-- Speaker Towers -->
          <rect x="90" y="100" width="22" height="60" fill="#111" stroke="#ff007f" stroke-width="1.5"/>
          <rect x="288" y="100" width="22" height="60" fill="#111" stroke="#00f2fe" stroke-width="1.5"/>
          <!-- Energetic Crowd Silhouette with hands up -->
          <path d="M 0 240 L 0 200 
            Q 15 180 20 205 Q 35 175 40 200 Q 55 165 65 195 Q 80 185 90 210
            Q 110 170 120 200 Q 135 160 145 195 Q 160 180 170 205 Q 185 165 195 190
            Q 210 170 220 205 Q 235 160 245 190 Q 260 175 270 200 Q 285 165 295 195
            Q 310 180 320 210 Q 335 170 345 200 Q 360 160 370 195 Q 385 175 400 200
            L 400 240 Z" fill="#0a0012"/>
          <!-- Confetti Particles -->
          <circle cx="100" cy="50" r="3" fill="#ffea00"/>
          <circle cx="150" cy="80" r="2.5" fill="#ff007f"/>
          <circle cx="240" cy="40" r="3" fill="#00f2fe"/>
          <circle cx="310" cy="65" r="2.5" fill="#76ff03"/>
          <circle cx="270" cy="90" r="3" fill="#ff9100"/>
        </svg>
      `;

    case "cultural":
      return `
        <svg viewBox="0 0 400 240" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" style="border-radius: inherit; display: block;">
          <defs>
            <linearGradient id="cultSky_${title.replace(/\s+/g, '')}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fbc2eb"/>
              <stop offset="100%" stop-color="#a6c1ee"/>
            </linearGradient>
          </defs>
          <rect width="400" height="240" fill="url(#cultSky_${title.replace(/\s+/g, '')})"/>
          <!-- Sun in mist -->
          <circle cx="110" cy="90" r="45" fill="#e74c3c" opacity="0.8"/>
          <!-- Distant Mt Fuji style silhouette -->
          <polygon points="0,190 120,110 240,190" fill="#9575cd" opacity="0.6"/>
          <polygon points="90,130 120,110 150,130" fill="#ffffff" opacity="0.9"/>
          <!-- Traditional Japanese Pagoda Temple Silhouette -->
          <!-- Base -->
          <rect x="250" y="140" width="80" height="60" fill="#2d132c"/>
          <!-- Tier 1 Roof -->
          <path d="M 230 145 Q 290 135 350 145 L 340 135 Q 290 130 240 135 Z" fill="#b83b5e"/>
          <!-- Tier 2 -->
          <rect x="260" y="105" width="60" height="30" fill="#2d132c"/>
          <path d="M 240 110 Q 290 102 340 110 L 330 100 Q 290 95 250 100 Z" fill="#b83b5e"/>
          <!-- Tier 3 -->
          <rect x="270" y="78" width="40" height="22" fill="#2d132c"/>
          <path d="M 252 82 Q 290 75 328 82 L 320 72 Q 290 68 260 72 Z" fill="#b83b5e"/>
          <!-- Spire -->
          <line x1="290" y1="45" x2="290" y2="72" stroke="#f08a5d" stroke-width="3"/>
          <!-- Torii Gate in foreground -->
          <rect x="30" y="160" width="10" height="60" fill="#e84545"/>
          <rect x="80" y="160" width="10" height="60" fill="#e84545"/>
          <rect x="20" y="150" width="80" height="9" rx="2" fill="#e84545"/>
          <rect x="23" y="165" width="74" height="6" fill="#2b2e4a"/>
          <!-- Cherry Blossom Branch (Sakura) -->
          <path d="M 0 30 Q 80 20 130 60 Q 150 40 200 50" stroke="#4a2810" stroke-width="4" fill="none"/>
          <circle cx="80" cy="25" r="7" fill="#ff758c"/>
          <circle cx="120" cy="45" r="8" fill="#ff7eb3"/>
          <circle cx="160" cy="42" r="6" fill="#ff758c"/>
          <circle cx="100" cy="35" r="5" fill="#ffffff"/>
          <circle cx="140" cy="58" r="6.5" fill="#ffb199"/>
          <rect y="195" width="400" height="45" fill="#3f2b96" opacity="0.3"/>
        </svg>
      `;

    case "adventure":
      return `
        <svg viewBox="0 0 400 240" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" style="border-radius: inherit; display: block;">
          <defs>
            <linearGradient id="advSky_${title.replace(/\s+/g, '')}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#f85032"/>
              <stop offset="50%" stop-color="#e73827"/>
              <stop offset="100%" stop-color="#f16f5c"/>
            </linearGradient>
            <linearGradient id="duneGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#e67e22"/>
              <stop offset="100%" stop-color="#d35400"/>
            </linearGradient>
          </defs>
          <rect width="400" height="240" fill="url(#advSky_${title.replace(/\s+/g, '')})"/>
          <!-- Giant Desert Sun -->
          <circle cx="200" cy="95" r="50" fill="#f39c12"/>
          <circle cx="200" cy="95" r="38" fill="#f1c40f"/>
          <!-- Sand Dunes with smooth ridges -->
          <path d="M 0 160 Q 120 120 240 170 Q 320 140 400 175 L 400 240 L 0 240 Z" fill="url(#duneGrad1)" opacity="0.85"/>
          <path d="M 0 190 Q 150 145 300 195 Q 360 180 400 205 L 400 240 L 0 240 Z" fill="#ba4a00"/>
          <path d="M 0 215 Q 180 185 400 220 L 400 240 L 0 240 Z" fill="#873600"/>
          <!-- Camel Caravan Silhouette -->
          <g transform="translate(130, 142) scale(0.65)" fill="#421b05">
            <!-- Camel 1 -->
            <ellipse cx="40" cy="25" rx="16" ry="12"/>
            <path d="M 40 13 Q 48 5 55 12 Q 62 2 68 8 Q 65 18 56 20 Z"/>
            <rect x="30" y="30" width="4" height="22"/>
            <rect x="44" y="30" width="4" height="22"/>
            <!-- Camel 2 -->
            <ellipse cx="90" cy="25" rx="16" ry="12"/>
            <path d="M 90 13 Q 98 5 105 12 Q 112 2 118 8 Q 115 18 106 20 Z"/>
            <rect x="80" y="30" width="4" height="22"/>
            <rect x="94" y="30" width="4" height="22"/>
            <!-- Lead Guide Person -->
            <circle cx="12" cy="18" r="4"/>
            <rect x="9" y="23" width="7" height="18"/>
            <line x1="12" y1="28" x2="25" y2="22" stroke="#421b05" stroke-width="2"/>
            <line x1="50" y1="22" x2="75" y2="22" stroke="#421b05" stroke-width="1.5"/>
          </g>
        </svg>
      `;

    case "city":
    default:
      return `
        <svg viewBox="0 0 400 240" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" style="border-radius: inherit; display: block;">
          <defs>
            <linearGradient id="citySky_${title.replace(/\s+/g, '')}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#141e30"/>
              <stop offset="100%" stop-color="#243b55"/>
            </linearGradient>
          </defs>
          <rect width="400" height="240" fill="url(#citySky_${title.replace(/\s+/g, '')})"/>
          <!-- Roman Moon -->
          <circle cx="310" cy="60" r="30" fill="#f4d03f" opacity="0.9"/>
          <!-- Stars -->
          <circle cx="60" cy="40" r="1.5" fill="#fff"/>
          <circle cx="140" cy="25" r="2" fill="#fff"/>
          <circle cx="210" cy="50" r="1.5" fill="#fff"/>
          <!-- Colosseum Silhouette Architecture -->
          <rect x="40" y="115" width="320" height="95" rx="6" fill="#784212"/>
          <rect x="60" y="100" width="280" height="20" rx="3" fill="#6e2c00"/>
          <!-- Arches Row 1 -->
          <g fill="#1a0c02">
            <rect x="60" y="130" width="20" height="35" rx="10"/>
            <rect x="95" y="130" width="20" height="35" rx="10"/>
            <rect x="130" y="130" width="20" height="35" rx="10"/>
            <rect x="165" y="130" width="20" height="35" rx="10"/>
            <rect x="200" y="130" width="20" height="35" rx="10"/>
            <rect x="235" y="130" width="20" height="35" rx="10"/>
            <rect x="270" y="130" width="20" height="35" rx="10"/>
            <rect x="305" y="130" width="20" height="35" rx="10"/>
          </g>
          <!-- Arches Row 2 Ground Level -->
          <g fill="#1a0c02">
            <rect x="60" y="175" width="20" height="35" rx="10"/>
            <rect x="95" y="175" width="20" height="35" rx="10"/>
            <rect x="130" y="175" width="20" height="35" rx="10"/>
            <rect x="165" y="175" width="20" height="35" rx="10"/>
            <rect x="200" y="175" width="20" height="35" rx="10"/>
            <rect x="235" y="175" width="20" height="35" rx="10"/>
            <rect x="270" y="175" width="20" height="35" rx="10"/>
            <rect x="305" y="175" width="20" height="35" rx="10"/>
          </g>
          <!-- Ground cobblestone -->
          <rect y="210" width="400" height="30" fill="#2c3e50"/>
          <!-- Italian Cypress Trees -->
          <polygon points="25,220 32,130 39,220" fill="#0e3a1f"/>
          <polygon points="365,220 372,135 379,220" fill="#0e3a1f"/>
        </svg>
      `;
  }
}

// Helper to render Firebase Storage image or fallback to vector artwork
function renderTripMedia(trip, width = "100%", height = "100%") {
  if (!trip) return "";
  if (trip.imageUrl && typeof trip.imageUrl === "string" && (trip.imageUrl.startsWith("http") || trip.imageUrl.startsWith("data:"))) {
    return `
      <div style="width: ${width}; height: ${height}; position: relative; overflow: hidden; border-radius: inherit;">
        <img src="${trip.imageUrl}" alt="${trip.title}" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='block';">
        <div style="display: none; width: 100%; height: 100%;">
          ${getTripArtworkSVG(trip.iconType, trip.title, trip.location, width, height)}
        </div>
      </div>
    `;
  }
  return getTripArtworkSVG(trip.iconType, trip.title, trip.location, width, height);
}

// Ensure global accessibility in all environments
if (typeof window !== "undefined") {
  window.SEED_DATA = SEED_DATA;
  window.getTripArtworkSVG = getTripArtworkSVG;
  window.renderTripMedia = renderTripMedia;
}
if (typeof globalThis !== "undefined") {
  globalThis.SEED_DATA = SEED_DATA;
  globalThis.getTripArtworkSVG = getTripArtworkSVG;
  globalThis.renderTripMedia = renderTripMedia;
}
