// ===================================================================
// ANDROID TRAVEL & EVENT BOOKING APP
// 100% Offline Single Page Application (SPA) Controller
// ===================================================================

const App = {
  state: {
    currentScreen: "home",
    previousScreen: "home",
    selectedCategory: "All",
    searchQuery: "",
    exploreTypeFilter: "All",
    explorePriceFilter: "all",
    exploreSort: "recommended",
    currentTripId: null,
    pendingBooking: null,
    activeBookingId: null,
    myBookingsFilter: "all",
    adminTab: "trips",
    editingTripId: null,
    authMode: "login", // 'login' or 'signup'
    redirectAfterAuth: null
  },

  init() {
    Storage.init();
    this.initClock();
    this.bindGlobalEvents();
    this.renderScreen("home");
    this.updateAuthBadge();
  },

  // Android Status Bar Clock (Updates dynamically)
  initClock() {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes();
      minutes = minutes < 10 ? "0" + minutes : minutes;
      const clockEl = document.getElementById("statusBarClock");
      if (clockEl) {
        clockEl.textContent = `${hours}:${minutes}`;
      }
    };
    updateTime();
    setInterval(updateTime, 10000);
  },

  // Global UI events (Navigation, Toolbar, Frame Toggles)
  bindGlobalEvents() {
    // Bottom Nav clicks
    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const screen = btn.getAttribute("data-screen");
        if (screen === "admin") {
          const user = Storage.getActiveUser();
          if (!user || user.role !== "admin") {
            this.showToast("Admin access required. Please log in as Admin.");
            this.state.redirectAfterAuth = "admin";
            this.renderScreen("auth");
            return;
          }
        }
        this.renderScreen(screen);
      });
    });

    // Frame toggle button (on desktop toolbar)
    const toggleFrameBtn = document.getElementById("toggleFrameBtn");
    if (toggleFrameBtn) {
      toggleFrameBtn.addEventListener("click", () => {
        const frame = document.getElementById("androidDeviceFrame");
        frame.classList.toggle("frameless");
        toggleFrameBtn.textContent = frame.classList.contains("frameless") ? "Frame: Off" : "Frame: On";
      });
    }

    // Quick role switch button in toolbar
    const quickSwitchBtn = document.getElementById("quickSwitchBtn");
    if (quickSwitchBtn) {
      quickSwitchBtn.addEventListener("click", () => {
        const current = Storage.getActiveUser();
        const newRole = (current && current.role === "admin") ? "user" : "admin";
        const switched = Storage.switchAccount(newRole);
        this.updateAuthBadge();
        this.showToast(`Switched account to: ${switched.name} (${switched.role.toUpperCase()})`);
        this.renderScreen(this.state.currentScreen);
      });
    }
  },

  // Update Auth indicator & Bottom Nav items
  updateAuthBadge() {
    const user = Storage.getActiveUser();
    const adminNavBtn = document.getElementById("navAdminBtn");
    const profileNavBtn = document.getElementById("navProfileBtn");
    const roleIndicator = document.getElementById("toolbarUserRole");

    if (roleIndicator) {
      roleIndicator.textContent = user ? `${user.role.toUpperCase()}: ${user.name.split(' ')[0]}` : "GUEST";
    }

    if (adminNavBtn) {
      if (user && user.role === "admin") {
        adminNavBtn.style.display = "flex";
      } else {
        adminNavBtn.style.display = "flex"; // Keep visible so user can explore or test Admin feature
      }
    }

    if (profileNavBtn) {
      const label = profileNavBtn.querySelector(".nav-label");
      if (label) {
        label.textContent = user ? "Profile" : "Login";
      }
    }
  },

  // Screen Router
  renderScreen(screenName, params = {}) {
    this.state.previousScreen = this.state.currentScreen;
    this.state.currentScreen = screenName;

    // Update Bottom Nav Active Indicator
    document.querySelectorAll(".nav-item").forEach(item => {
      item.classList.toggle("active", item.getAttribute("data-screen") === screenName);
    });

    const container = document.getElementById("appScreenContainer");
    container.scrollTop = 0;

    switch (screenName) {
      case "home":
        container.innerHTML = this.views.home();
        this.bindHomeEvents();
        break;
      case "explore":
        container.innerHTML = this.views.explore();
        this.bindExploreEvents();
        break;
      case "detail":
        this.state.currentTripId = params.tripId || this.state.currentTripId;
        container.innerHTML = this.views.detail(this.state.currentTripId);
        this.bindDetailEvents();
        break;
      case "booking":
        this.state.currentTripId = params.tripId || this.state.currentTripId;
        container.innerHTML = this.views.booking(this.state.currentTripId);
        this.bindBookingEvents();
        break;
      case "payment":
        container.innerHTML = this.views.payment(this.state.pendingBooking);
        this.bindPaymentEvents();
        break;
      case "success":
        container.innerHTML = this.views.success(this.state.activeBookingId);
        this.bindSuccessEvents();
        break;
      case "my-bookings":
        container.innerHTML = this.views.myBookings();
        this.bindMyBookingsEvents();
        break;
      case "admin":
        container.innerHTML = this.views.admin();
        this.bindAdminEvents();
        break;
      case "auth":
      case "profile":
        container.innerHTML = this.views.auth();
        this.bindAuthEvents();
        break;
      default:
        container.innerHTML = this.views.home();
        this.bindHomeEvents();
    }

    this.updateAuthBadge();
  },

  // ===================================================================
  // SCREEN VIEWS
  // ===================================================================
  views: {
    // 1. HOME SCREEN
    home() {
      const user = Storage.getActiveUser();
      const trips = Storage.getTrips();
      const featured = trips.filter(t => t.featured || t.popular);
      const categories = ["All", "Beach", "Mountain", "Festival", "Cultural", "Adventure", "City Tour"];

      return `
        <!-- Home Top Bar -->
        <div class="app-header">
          <div class="header-left">
            <div class="user-avatar-badge">${user ? user.name.charAt(0) : "G"}</div>
            <div>
              <div style="font-size: 11px; color: var(--md-sys-color-outline); font-weight: 600;">Welcome back</div>
              <div style="font-size: 15px; font-weight: 800; color: var(--md-sys-color-on-surface);">
                ${user ? user.name : "Guest Traveler"}
              </div>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 6px;">
            <span class="role-pill ${user && user.role === 'admin' ? 'admin' : 'user'}">
              ${user ? user.role : 'Guest'}
            </span>
            <button class="icon-btn" onclick="App.renderScreen('auth')" title="User Profile / Auth">
              <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
            </button>
          </div>
        </div>

        <!-- Greeting Headline -->
        <div class="home-welcome-card">
          <div class="welcome-sub">Explore the extraordinary</div>
          <div class="welcome-name">Where to next? ✈️</div>
        </div>

        <!-- Search Bar -->
        <div class="search-bar-container">
          <div class="m3-search-box">
            <svg style="width: 20px; height: 20px; fill: var(--md-sys-color-outline);" viewBox="0 0 24 24">
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
            <input type="text" id="homeSearchInput" placeholder="Search trips, events, cities..." autocomplete="off">
          </div>
        </div>

        <!-- Category Horizontal Filter -->
        <div class="categories-rail">
          ${categories.map(cat => `
            <button class="category-chip ${App.state.selectedCategory === cat ? 'active' : ''}" data-category="${cat}">
              ${cat}
            </button>
          `).join('')}
        </div>

        <!-- Featured Experiences Carousel -->
        <div class="section-header">
          <span class="section-title">🌟 Featured Experiences</span>
          <button class="section-link" onclick="App.renderScreen('explore')">See All</button>
        </div>
        <div class="featured-rail">
          ${featured.map(trip => `
            <div class="featured-card" onclick="App.renderScreen('detail', { tripId: '${trip.id}' })">
              <div class="card-media">
                ${getTripArtworkSVG(trip.iconType, trip.title, trip.location, "100%", "140")}
                <span class="card-badge badge-featured">Popular</span>
                <span class="badge-type">${trip.type}</span>
              </div>
              <div class="card-body">
                <div class="card-title">${trip.title}</div>
                <div class="card-location">
                  <svg style="width: 14px; height: 14px; fill: var(--md-sys-color-outline);" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <span>${trip.location}</span>
                </div>
                <div class="card-footer">
                  <div class="price-box">
                    <span class="price-sub">Starting from</span>
                    <span class="price-amount">$${trip.price}</span>
                  </div>
                  <span class="rating-badge">★ ${trip.rating}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Trending Trips & Events Vertical List -->
        <div class="section-header">
          <span class="section-title">🔥 Trending Destinations</span>
          <span style="font-size: 11px; color: var(--md-sys-color-outline); font-weight: 600;">${trips.length} offline available</span>
        </div>
        <div class="trips-vertical-list">
          ${trips.slice(0, 4).map(trip => `
            <div class="trip-card-vertical" onclick="App.renderScreen('detail', { tripId: '${trip.id}' })">
              <div class="trip-card-media">
                ${getTripArtworkSVG(trip.iconType, trip.title, trip.location, "100%", "160")}
                <span class="badge-type" style="top: 10px; right: 10px;">${trip.duration}</span>
              </div>
              <div class="trip-card-content">
                <span class="trip-category-pill">${trip.category}</span>
                <h3 class="card-title">${trip.title}</h3>
                <div class="card-location">
                  <svg style="width: 14px; height: 14px; fill: var(--md-sys-color-outline);" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <span>${trip.location}</span>
                </div>
                <div class="card-footer">
                  <div class="price-box">
                    <span class="price-sub">per person</span>
                    <span class="price-amount">$${trip.price}</span>
                  </div>
                  <button class="btn-primary" style="padding: 7px 16px; font-size: 12px;">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    },

    // 2. EXPLORE / LIST SCREEN
    explore() {
      let trips = Storage.getTrips();

      // Filter by category
      if (App.state.selectedCategory !== "All") {
        trips = trips.filter(t => t.category.toLowerCase().includes(App.state.selectedCategory.toLowerCase()) || 
                                  App.state.selectedCategory.toLowerCase().includes(t.category.toLowerCase()));
      }

      // Filter by search query
      if (App.state.searchQuery) {
        const q = App.state.searchQuery.toLowerCase();
        trips = trips.filter(t => 
          t.title.toLowerCase().includes(q) || 
          t.location.toLowerCase().includes(q) || 
          t.category.toLowerCase().includes(q)
        );
      }

      // Filter by type
      if (App.state.exploreTypeFilter !== "All") {
        trips = trips.filter(t => t.type === App.state.exploreTypeFilter);
      }

      // Filter by price
      if (App.state.explorePriceFilter === "under300") {
        trips = trips.filter(t => t.price < 300);
      } else if (App.state.explorePriceFilter === "300to600") {
        trips = trips.filter(t => t.price >= 300 && t.price <= 600);
      } else if (App.state.explorePriceFilter === "over600") {
        trips = trips.filter(t => t.price > 600);
      }

      // Sort
      if (App.state.exploreSort === "price-low") {
        trips.sort((a, b) => a.price - b.price);
      } else if (App.state.exploreSort === "price-high") {
        trips.sort((a, b) => b.price - a.price);
      } else if (App.state.exploreSort === "rating") {
        trips.sort((a, b) => b.rating - a.rating);
      }

      return `
        <!-- Explore Header -->
        <div class="app-header">
          <div class="header-left">
            <button class="icon-btn" onclick="App.renderScreen('home')">
              <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
            </button>
            <div class="header-title">Explore Catalog</div>
          </div>
          <span style="font-size: 12px; font-weight: 700; color: var(--md-sys-color-primary);">
            ${trips.length} Results
          </span>
        </div>

        <!-- Search Bar -->
        <div class="search-bar-container">
          <div class="m3-search-box">
            <svg style="width: 20px; height: 20px; fill: var(--md-sys-color-outline);" viewBox="0 0 24 24">
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
            <input type="text" id="exploreSearchInput" value="${App.state.searchQuery}" placeholder="Search destination, event, keyword...">
            ${App.state.searchQuery ? `
              <button class="icon-btn" style="width: 24px; height: 24px;" id="clearSearchBtn">✕</button>
            ` : ''}
          </div>
        </div>

        <!-- Filters -->
        <div class="filter-bar">
          <select class="filter-select" id="filterTypeSelect">
            <option value="All" ${App.state.exploreTypeFilter === 'All' ? 'selected' : ''}>Type: All</option>
            <option value="Trip" ${App.state.exploreTypeFilter === 'Trip' ? 'selected' : ''}>Trips</option>
            <option value="Event" ${App.state.exploreTypeFilter === 'Event' ? 'selected' : ''}>Events</option>
          </select>
          <select class="filter-select" id="filterPriceSelect">
            <option value="all" ${App.state.explorePriceFilter === 'all' ? 'selected' : ''}>Price: Any</option>
            <option value="under300" ${App.state.explorePriceFilter === 'under300' ? 'selected' : ''}>Under $300</option>
            <option value="300to600" ${App.state.explorePriceFilter === '300to600' ? 'selected' : ''}>$300 - $600</option>
            <option value="over600" ${App.state.explorePriceFilter === 'over600' ? 'selected' : ''}>$600+</option>
          </select>
          <select class="filter-select" id="sortSelect">
            <option value="recommended" ${App.state.exploreSort === 'recommended' ? 'selected' : ''}>Sort: Featured</option>
            <option value="price-low" ${App.state.exploreSort === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
            <option value="price-high" ${App.state.exploreSort === 'price-high' ? 'selected' : ''}>Price: High to Low</option>
            <option value="rating" ${App.state.exploreSort === 'rating' ? 'selected' : ''}>Highest Rated</option>
          </select>
        </div>

        <!-- Trips List -->
        <div class="trips-vertical-list">
          ${trips.length === 0 ? `
            <div class="empty-state">
              <svg class="empty-icon" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
              <div class="empty-title">No experiences found</div>
              <div class="empty-sub">Try adjusting your filters or search keywords.</div>
              <button class="btn-primary" id="resetFiltersBtn">Reset Filters</button>
            </div>
          ` : trips.map(trip => `
            <div class="trip-card-vertical" onclick="App.renderScreen('detail', { tripId: '${trip.id}' })">
              <div class="trip-card-media">
                ${getTripArtworkSVG(trip.iconType, trip.title, trip.location, "100%", "160")}
                <span class="badge-type" style="top: 10px; right: 10px;">${trip.duration}</span>
                <span class="rating-badge" style="position: absolute; bottom: 10px; left: 10px; background: rgba(0,0,0,0.65); color: #fff;">
                  ★ ${trip.rating} (${trip.reviewsCount})
                </span>
              </div>
              <div class="trip-card-content">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                  <span class="trip-category-pill">${trip.category}</span>
                  <span style="font-size: 11px; font-weight: 700; color: var(--md-sys-color-primary);">${trip.type}</span>
                </div>
                <h3 class="card-title">${trip.title}</h3>
                <div class="card-location">
                  <svg style="width: 14px; height: 14px; fill: var(--md-sys-color-outline);" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <span>${trip.location}</span>
                </div>
                <div class="card-footer">
                  <div class="price-box">
                    <span class="price-sub">Price per guest</span>
                    <span class="price-amount">$${trip.price}</span>
                  </div>
                  <button class="btn-primary" style="padding: 7px 16px; font-size: 12px;">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    },

    // 3. DETAIL SCREEN
    detail(tripId) {
      const trip = Storage.getTripById(tripId);
      if (!trip) {
        return `
          <div class="empty-state">
            <div class="empty-title">Trip Not Found</div>
            <button class="btn-primary" onclick="App.renderScreen('home')">Return Home</button>
          </div>
        `;
      }

      return `
        <!-- Detail Hero & Floating Nav -->
        <div class="detail-hero">
          ${getTripArtworkSVG(trip.iconType, trip.title, trip.location, "100%", "240")}
          <div class="detail-nav-overlay">
            <button class="overlay-btn" onclick="App.renderScreen('${App.state.previousScreen || 'explore'}')">
              <svg viewBox="0 0 24 24" style="width: 20px; height: 20px; fill: #fff;"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
            </button>
            <div style="display: flex; gap: 8px;">
              <button class="overlay-btn" id="favToggleBtn" onclick="App.toggleFavorite('${trip.id}')">
                <svg viewBox="0 0 24 24" style="width: 20px; height: 20px; fill: #fff;"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
              </button>
              <button class="overlay-btn" onclick="App.showToast('Link copied to offline clipboard!')">
                <svg viewBox="0 0 24 24" style="width: 20px; height: 20px; fill: #fff;"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Detail Sheet Content -->
        <div class="detail-body-container">
          <div class="detail-meta-row">
            <span class="trip-category-pill">${trip.category} • ${trip.type}</span>
            <span class="rating-badge">★ ${trip.rating} (${trip.reviewsCount} reviews)</span>
          </div>

          <h1 class="detail-title">${trip.title}</h1>

          <div class="detail-location-pill">
            <svg style="width: 16px; height: 16px; fill: var(--md-sys-color-primary);" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            <span>${trip.location}</span>
          </div>

          <!-- Quick Stats Grid -->
          <div class="detail-stats-grid">
            <div class="stat-item">
              <div class="val">${trip.duration}</div>
              <div class="lbl">Duration</div>
            </div>
            <div class="stat-item">
              <div class="val">Small Group</div>
              <div class="lbl">Max 12 Pax</div>
            </div>
            <div class="stat-item">
              <div class="val">English / Multi</div>
              <div class="lbl">Live Guide</div>
            </div>
          </div>

          <!-- Detail Sub Tabs -->
          <div class="tabs-switch">
            <button class="tab-btn active" data-tab="overview">Overview</button>
            <button class="tab-btn" data-tab="itinerary">Itinerary</button>
            <button class="tab-btn" data-tab="inclusions">Inclusions</button>
          </div>

          <!-- Overview Tab Pane -->
          <div id="tabPaneOverview" class="tab-pane">
            <p style="margin-bottom: 14px; font-size: 13.5px; line-height: 1.6; color: var(--md-sys-color-on-surface-variant);">
              ${trip.description}
            </p>
            <h4 style="font-size: 14px; font-weight: 800; color: var(--md-sys-color-on-surface); margin-top: 14px;">Key Highlights</h4>
            <ul class="highlights-list">
              ${trip.highlights.map(h => `
                <li>
                  <svg class="check-icon" viewBox="0 0 24 24"><path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                  <span>${h}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <!-- Itinerary Tab Pane -->
          <div id="tabPaneItinerary" class="tab-pane" style="display: none;">
            <div style="margin-top: 8px;">
              ${trip.itinerary.map(item => `
                <div class="timeline-item">
                  <div class="timeline-dot"></div>
                  <div class="timeline-day">Day ${item.day}</div>
                  <div class="timeline-title">${item.title}</div>
                  <div class="timeline-desc">${item.desc}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Inclusions Tab Pane -->
          <div id="tabPaneInclusions" class="tab-pane" style="display: none;">
            <h4 style="font-size: 14px; font-weight: 800; color: #166534; margin-top: 8px;">Included in Package</h4>
            <ul class="inclusions-list">
              ${trip.inclusions.map(inc => `
                <li>
                  <svg class="check-icon" style="color: #166534;" viewBox="0 0 24 24"><path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                  <span>${inc}</span>
                </li>
              `).join('')}
            </ul>
            <h4 style="font-size: 14px; font-weight: 800; color: #991b1b; margin-top: 18px;">Excluded</h4>
            <ul class="inclusions-list">
              <li>
                <span style="color: #991b1b; font-weight: bold; margin-right: 4px;">✕</span>
                <span>International airfare flights</span>
              </li>
              <li>
                <span style="color: #991b1b; font-weight: bold; margin-right: 4px;">✕</span>
                <span>Personal travel insurance (available as add-on)</span>
              </li>
              <li>
                <span style="color: #991b1b; font-weight: bold; margin-right: 4px;">✕</span>
                <span>Gratuities for crew & tour guides</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Sticky Bottom CTA -->
        <div class="bottom-cta-bar">
          <div class="cta-price-box">
            <div class="lbl">Total price</div>
            <div class="amount">$${trip.price} <span style="font-size: 12px; font-weight: 500; color: var(--md-sys-color-outline);">/ person</span></div>
          </div>
          <button class="btn-primary" style="padding: 12px 28px;" onclick="App.renderScreen('booking', { tripId: '${trip.id}' })">
            Book Now
          </button>
        </div>
      `;
    },

    // 4. BOOKING SCREEN
    booking(tripId) {
      const trip = Storage.getTripById(tripId);
      const user = Storage.getActiveUser() || { name: "", email: "", phone: "" };
      
      // Default date: 7 days from today
      const defaultDate = new Date();
      defaultDate.setDate(defaultDate.getDate() + 7);
      const defaultDateStr = defaultDate.toISOString().split("T")[0];

      return `
        <!-- Booking Header -->
        <div class="app-header">
          <div class="header-left">
            <button class="icon-btn" onclick="App.renderScreen('detail', { tripId: '${trip.id}' })">
              <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
            </button>
            <div class="header-title">Booking Details</div>
          </div>
          <span style="font-size: 11px; font-weight: 700; color: var(--md-sys-color-outline);">Step 1 of 2</span>
        </div>

        <div style="padding: 16px;">
          <!-- Trip Summary Small Card -->
          <div style="display: flex; gap: 12px; background: var(--md-sys-color-surface); padding: 12px; border-radius: var(--radius-md); box-shadow: var(--md-elevation-1); margin-bottom: 18px; align-items: center;">
            <div style="width: 70px; height: 70px; border-radius: var(--radius-sm); overflow: hidden; flex-shrink: 0;">
              ${getTripArtworkSVG(trip.iconType, trip.title, trip.location, "70", "70")}
            </div>
            <div style="flex: 1; min-width: 0;">
              <span class="trip-category-pill" style="font-size: 10px;">${trip.category}</span>
              <div style="font-size: 14px; font-weight: 800; color: var(--md-sys-color-on-surface); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                ${trip.title}
              </div>
              <div style="font-size: 12px; color: var(--md-sys-color-outline); margin-top: 2px;">
                $${trip.price} per person • ${trip.duration}
              </div>
            </div>
          </div>

          <!-- Traveler Details Form -->
          <form id="bookingForm" onsubmit="event.preventDefault(); App.handleBookingProceed();">
            <h3 style="font-size: 15px; font-weight: 800; color: var(--md-sys-color-on-surface); margin-bottom: 12px;">
              Primary Traveler Details
            </h3>

            <div class="input-group">
              <label class="input-label">Full Name *</label>
              <input type="text" id="bookName" class="input-field" required value="${user.name}" placeholder="John Doe">
            </div>

            <div class="input-group">
              <label class="input-label">Email Address *</label>
              <input type="email" id="bookEmail" class="input-field" required value="${user.email}" placeholder="john@example.com">
            </div>

            <div class="input-group">
              <label class="input-label">Mobile Phone Number *</label>
              <input type="tel" id="bookPhone" class="input-field" required value="${user.phone}" placeholder="+1 (555) 000-0000">
            </div>

            <div class="input-group">
              <label class="input-label">Departure / Event Date *</label>
              <input type="date" id="bookDate" class="input-field" required value="${defaultDateStr}" min="${new Date().toISOString().split('T')[0]}">
            </div>

            <!-- Number of Persons Stepper -->
            <div class="input-group" style="margin-top: 16px;">
              <label class="input-label">Number of Persons / Tickets</label>
              <div class="person-stepper">
                <button type="button" class="stepper-btn" id="stepperMinus">−</button>
                <span class="stepper-val" id="stepperVal">1</span>
                <button type="button" class="stepper-btn" id="stepperPlus">+</button>
              </div>
            </div>

            <!-- Extra Add-ons -->
            <div style="margin-top: 18px;">
              <label class="input-label" style="display: block; margin-bottom: 8px;">Select Experience Add-ons (Optional)</label>
              
              <div class="addon-card" data-addon="Travel Insurance" data-price="25">
                <div class="addon-info">
                  <input type="checkbox" id="addon_ins" style="width: 18px; height: 18px;">
                  <div>
                    <div class="addon-title">Comprehensive Travel Insurance</div>
                    <div class="input-hint">Covers cancellation, medical & baggage</div>
                  </div>
                </div>
                <div class="addon-price">+$25</div>
              </div>

              <div class="addon-card" data-addon="VIP Fast-Pass" data-price="50">
                <div class="addon-info">
                  <input type="checkbox" id="addon_vip" style="width: 18px; height: 18px;">
                  <div>
                    <div class="addon-title">VIP Priority Fast-Track Pass</div>
                    <div class="input-hint">Skip queues and priority check-in</div>
                  </div>
                </div>
                <div class="addon-price">+$50</div>
              </div>

              <div class="addon-card" data-addon="Airport Transfer" data-price="30">
                <div class="addon-info">
                  <input type="checkbox" id="addon_trans" style="width: 18px; height: 18px;">
                  <div>
                    <div class="addon-title">Private Airport Transfer</div>
                    <div class="input-hint">Chauffeured pickup and drop-off</div>
                  </div>
                </div>
                <div class="addon-price">+$30</div>
              </div>
            </div>

            <!-- Price Breakdown Summary -->
            <div class="bill-card">
              <div class="bill-row">
                <span>Base Package (<span id="summaryPersonCount">1</span> x $${trip.price})</span>
                <span id="summaryBasePrice">$${trip.price.toFixed(2)}</span>
              </div>
              <div class="bill-row">
                <span>Selected Add-ons</span>
                <span id="summaryAddonsPrice">$0.00</span>
              </div>
              <div class="bill-row">
                <span>Taxes & Service Fees (8%)</span>
                <span id="summaryTaxPrice">$${(trip.price * 0.08).toFixed(2)}</span>
              </div>
              <div class="bill-row total">
                <span>Total Payable</span>
                <span class="price" id="summaryTotalPrice">$${(trip.price * 1.08).toFixed(2)}</span>
              </div>
            </div>

            <button type="submit" class="btn-primary btn-block" style="padding: 14px; font-size: 15px; margin-top: 10px;">
              Proceed to Payment ➔
            </button>
          </form>
        </div>
      `;
    },

    // 5. PAYMENT SCREEN (WITH MANDATORY AMOUNT VALIDATION)
    payment(bookingData) {
      if (!bookingData) {
        return `
          <div class="empty-state">
            <div class="empty-title">No pending booking session found</div>
            <button class="btn-primary" onclick="App.renderScreen('home')">Return Home</button>
          </div>
        `;
      }

      return `
        <!-- Payment Header -->
        <div class="app-header">
          <div class="header-left">
            <button class="icon-btn" onclick="App.renderScreen('booking', { tripId: '${bookingData.tripId}' })">
              <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
            </button>
            <div class="header-title">Payment Verification</div>
          </div>
          <span style="font-size: 11px; font-weight: 700; color: #166534; background: #def7ec; padding: 2px 8px; border-radius: var(--radius-full);">
            🔒 Simulated Gateway
          </span>
        </div>

        <div style="padding: 16px;">
          <!-- Payable Amount Highlight Banner -->
          <div class="payment-amount-box">
            <div class="lbl">Exact Amount Payable</div>
            <div class="val" id="paymentRequiredAmount">$${bookingData.totalAmount.toFixed(2)}</div>
            <div style="font-size: 12px; opacity: 0.85; margin-top: 4px;">
              Booking for ${bookingData.persons} person(s) • ${bookingData.tripTitle}
            </div>
          </div>

          <!-- Payment Method Selector Tabs -->
          <div class="payment-tabs">
            <div class="pay-tab active" data-method="card">💳 Card</div>
            <div class="pay-tab" data-method="upi">📱 UPI / QR</div>
            <div class="pay-tab" data-method="netbanking">🏦 NetBanking</div>
          </div>

          <!-- Card Form View -->
          <div id="cardPaymentView">
            <div class="input-group">
              <label class="input-label">Cardholder Name</label>
              <input type="text" id="payCardName" class="input-field" value="${bookingData.userName}" placeholder="Alex Vance">
            </div>
            <div class="input-group">
              <label class="input-label">16-Digit Card Number</label>
              <input type="text" id="payCardNumber" class="input-field" maxlength="19" value="4242 •••• •••• 4242" placeholder="4242 4242 4242 4242">
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div class="input-group">
                <label class="input-label">Expiry Date</label>
                <input type="text" id="payCardExp" class="input-field" maxlength="5" value="12/28" placeholder="MM/YY">
              </div>
              <div class="input-group">
                <label class="input-label">CVV / CVC</label>
                <input type="password" id="payCardCvv" class="input-field" maxlength="3" value="888" placeholder="123">
              </div>
            </div>
          </div>

          <!-- UPI Form View (Hidden by default) -->
          <div id="upiPaymentView" style="display: none; text-align: center; padding: 12px 0;">
            <div style="width: 140px; height: 140px; margin: 0 auto 12px auto; background: #fff; padding: 10px; border-radius: var(--radius-sm); border: 2px solid #e2e8f0; display: flex; align-items: center; justify-content: center;">
              <!-- Simulated QR Code SVG -->
              <svg viewBox="0 0 100 100" style="width: 120px; height: 120px;">
                <rect width="100" height="100" fill="#fff"/>
                <!-- Corner 1 -->
                <rect x="10" y="10" width="24" height="24" fill="#000"/>
                <rect x="14" y="14" width="16" height="16" fill="#fff"/>
                <rect x="18" y="18" width="8" height="8" fill="#000"/>
                <!-- Corner 2 -->
                <rect x="66" y="10" width="24" height="24" fill="#000"/>
                <rect x="70" y="14" width="16" height="16" fill="#fff"/>
                <rect x="74" y="18" width="8" height="8" fill="#000"/>
                <!-- Corner 3 -->
                <rect x="10" y="66" width="24" height="24" fill="#000"/>
                <rect x="14" y="70" width="16" height="16" fill="#fff"/>
                <rect x="18" y="74" width="8" height="8" fill="#000"/>
                <!-- Random Pattern Pixels -->
                <rect x="42" y="12" width="6" height="6" fill="#000"/>
                <rect x="52" y="20" width="6" height="6" fill="#000"/>
                <rect x="42" y="32" width="8" height="8" fill="#000"/>
                <rect x="60" y="45" width="6" height="6" fill="#000"/>
                <rect x="45" y="60" width="8" height="8" fill="#000"/>
                <rect x="70" y="70" width="6" height="6" fill="#000"/>
                <rect x="80" y="60" width="6" height="6" fill="#000"/>
                <rect x="40" y="80" width="8" height="8" fill="#000"/>
              </svg>
            </div>
            <div style="font-size: 12px; color: var(--md-sys-color-outline); margin-bottom: 8px;">Scan with GPay / PhonePe / Paytm</div>
            <div class="input-group">
              <label class="input-label" style="text-align: left;">Or Enter UPI ID</label>
              <input type="text" id="payUpiId" class="input-field" value="traveler@okaxis" placeholder="username@upi">
            </div>
          </div>

          <!-- Net Banking View (Hidden by default) -->
          <div id="netbankingPaymentView" style="display: none; padding: 10px 0;">
            <div class="input-group">
              <label class="input-label">Select Your Bank</label>
              <select id="payBankSelect" class="input-field">
                <option value="HDFC">HDFC Bank</option>
                <option value="SBI">State Bank of India</option>
                <option value="ICICI">ICICI Bank</option>
                <option value="Chase">Chase Bank</option>
                <option value="BoA">Bank of America</option>
              </select>
            </div>
          </div>

          <!-- MANDATORY AMOUNT VALIDATION FIELD -->
          <div class="verification-card">
            <div class="title">
              <svg style="width: 18px; height: 18px; fill: currentColor;" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
              <span>Amount Validation Required</span>
            </div>
            <div class="desc">
              To verify payment integrity, please enter the exact amount payable ($${bookingData.totalAmount.toFixed(2)}) below:
            </div>

            <div style="display: flex; gap: 8px;">
              <input type="number" step="0.01" id="enteredValidationAmount" class="input-field" placeholder="Enter $${bookingData.totalAmount.toFixed(2)}" style="font-size: 15px; font-weight: 700;">
              <button type="button" class="btn-secondary" id="autoFillAmountBtn" style="white-space: nowrap; font-size: 11px;">
                Exact Fill
              </button>
            </div>

            <!-- Error Notification Banner -->
            <div id="paymentErrorAlert" class="error-alert">
              <svg style="width: 18px; height: 18px; fill: currentColor; flex-shrink: 0;" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
              <span id="paymentErrorMessage">Entered amount does not match required total.</span>
            </div>
          </div>

          <!-- Submit Button -->
          <button type="button" id="confirmPaymentBtn" class="btn-primary btn-block" style="padding: 14px; font-size: 15px;">
            Pay $${bookingData.totalAmount.toFixed(2)}
          </button>
        </div>
      `;
    },

    // 6. BOOKING SUCCESS SCREEN
    success(bookingId) {
      const bookings = Storage.getBookings();
      const booking = bookings.find(b => b.id === bookingId) || bookings[0];

      return `
        <div class="success-screen">
          <div class="success-badge-circle">
            <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          </div>

          <h2 style="font-size: 22px; font-weight: 800; color: var(--md-sys-color-on-surface);">Booking Confirmed!</h2>
          <p style="font-size: 13px; color: var(--md-sys-color-on-surface-variant); margin-top: 4px;">
            Your ticket has been generated and stored offline in localStorage.
          </p>

          <!-- Digital Boarding Pass -->
          <div class="digital-ticket-pass">
            <div class="ticket-header-strip">
              <div class="airline-logo">🎫 TRAVEL PASS</div>
              <div class="booking-num">${booking ? booking.id : '#BK-000000'}</div>
            </div>

            <div class="ticket-content">
              <div class="ticket-title">${booking ? booking.tripTitle : 'Trip Experience'}</div>
              <div class="ticket-loc">${booking ? booking.tripLocation : 'Destination'}</div>

              <div class="ticket-grid">
                <div class="ticket-cell">
                  <div class="lbl">Primary Guest</div>
                  <div class="val">${booking ? booking.userName : 'Guest'}</div>
                </div>
                <div class="ticket-cell">
                  <div class="lbl">Date of Departure</div>
                  <div class="val">${booking ? booking.travelDate : '2026-12-01'}</div>
                </div>
                <div class="ticket-cell">
                  <div class="lbl">Passengers</div>
                  <div class="val">${booking ? booking.persons : 1} Adult(s)</div>
                </div>
                <div class="ticket-cell">
                  <div class="lbl">Amount Paid</div>
                  <div class="val" style="color: var(--md-sys-color-primary); font-weight: 800;">
                    $${booking ? booking.totalAmount.toFixed(2) : '0.00'}
                  </div>
                </div>
              </div>
            </div>

            <!-- Perforation notch -->
            <div class="ticket-perforation">
              <div class="perforation-line"></div>
            </div>

            <!-- Ticket QR Code Footer -->
            <div class="ticket-qr-section">
              <div>
                <span class="status-badge confirmed">Status: Confirmed</span>
                <div style="font-size: 11px; color: var(--md-sys-color-outline); margin-top: 4px;">Present at boarding gate</div>
              </div>
              <div class="qr-code-box">
                <svg viewBox="0 0 100 100" style="width: 60px; height: 60px;">
                  <rect width="100" height="100" fill="#fff"/>
                  <rect x="5" y="5" width="26" height="26" fill="#000"/>
                  <rect x="9" y="9" width="18" height="18" fill="#fff"/>
                  <rect x="13" y="13" width="10" height="10" fill="#000"/>
                  <rect x="69" y="5" width="26" height="26" fill="#000"/>
                  <rect x="73" y="9" width="18" height="18" fill="#fff"/>
                  <rect x="77" y="13" width="10" height="10" fill="#000"/>
                  <rect x="5" y="69" width="26" height="26" fill="#000"/>
                  <rect x="9" y="73" width="18" height="18" fill="#fff"/>
                  <rect x="13" y="77" width="10" height="10" fill="#000"/>
                  <rect x="40" y="15" width="8" height="8" fill="#000"/>
                  <rect x="52" y="30" width="8" height="8" fill="#000"/>
                  <rect x="35" y="45" width="12" height="12" fill="#000"/>
                  <rect x="60" y="60" width="8" height="8" fill="#000"/>
                  <rect x="45" y="75" width="10" height="10" fill="#000"/>
                </svg>
              </div>
            </div>
          </div>

          <!-- Action buttons -->
          <button class="btn-primary btn-block" style="padding: 13px; font-size: 14px;" onclick="App.renderScreen('my-bookings')">
            View in My Bookings ➔
          </button>
          <button class="btn-secondary btn-block" style="margin-top: 10px;" onclick="App.renderScreen('home')">
            Back to Home
          </button>
        </div>
      `;
    },

    // 7. MY BOOKINGS SCREEN
    myBookings() {
      const user = Storage.getActiveUser();
      if (!user) {
        return `
          <div class="empty-state">
            <div class="empty-title">Please Log In</div>
            <div class="empty-sub">Log in to view and manage your travel bookings.</div>
            <button class="btn-primary" onclick="App.renderScreen('auth')">Log In Now</button>
          </div>
        `;
      }

      let bookings = Storage.getUserBookings(user.id);

      if (App.state.myBookingsFilter === "confirmed") {
        bookings = bookings.filter(b => b.status === "Confirmed");
      } else if (App.state.myBookingsFilter === "cancelled") {
        bookings = bookings.filter(b => b.status === "Cancelled");
      }

      return `
        <!-- My Bookings Header -->
        <div class="app-header">
          <div class="header-left">
            <button class="icon-btn" onclick="App.renderScreen('home')">
              <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
            </button>
            <div class="header-title">My Bookings</div>
          </div>
          <span style="font-size: 12px; font-weight: 700; color: var(--md-sys-color-primary);">
            ${bookings.length} Saved
          </span>
        </div>

        <!-- Filter Sub-tabs -->
        <div class="filter-bar" style="justify-content: flex-start; gap: 8px;">
          <button class="category-chip ${App.state.myBookingsFilter === 'all' ? 'active' : ''}" onclick="App.filterMyBookings('all')">All</button>
          <button class="category-chip ${App.state.myBookingsFilter === 'confirmed' ? 'active' : ''}" onclick="App.filterMyBookings('confirmed')">Confirmed</button>
          <button class="category-chip ${App.state.myBookingsFilter === 'cancelled' ? 'active' : ''}" onclick="App.filterMyBookings('cancelled')">Cancelled</button>
        </div>

        <div style="padding: 14px 16px;">
          ${bookings.length === 0 ? `
            <div class="empty-state">
              <svg class="empty-icon" viewBox="0 0 24 24">
                <path d="M22 10V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v4a3 3 0 0 1 0 6v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a3 3 0 0 1 0-6zm-2-1.46c-1.19.69-2 1.99-2 3.46s.81 2.77 2 3.46V18H4v-2.54c1.19-.69 2-1.99 2-3.46s-.81-2.77-2-3.46V6h16v2.54z"/>
              </svg>
              <div class="empty-title">No bookings found</div>
              <div class="empty-sub">You have no ${App.state.myBookingsFilter !== 'all' ? App.state.myBookingsFilter : ''} bookings yet.</div>
              <button class="btn-primary" onclick="App.renderScreen('explore')">Explore Trips</button>
            </div>
          ` : bookings.map(b => `
            <div class="booking-history-card">
              <div class="b-card-top">
                <span class="b-id">${b.id}</span>
                <span class="status-badge ${b.status.toLowerCase()}">${b.status}</span>
              </div>
              <div class="b-title">${b.tripTitle}</div>
              <div class="b-meta">
                <span>📅 ${b.travelDate}</span>
                <span>👥 ${b.persons} Person(s)</span>
                <span>💰 $${b.totalAmount.toFixed(2)}</span>
              </div>
              <div class="b-card-actions">
                <button class="btn-secondary" style="flex: 1;" onclick="App.openTicketModal('${b.id}')">
                  View Pass
                </button>
                ${b.status !== 'Cancelled' ? `
                  <button class="btn-danger" onclick="App.confirmCancelBooking('${b.id}')">
                    Cancel
                  </button>
                ` : `
                  <span style="font-size: 11px; color: var(--md-sys-color-error); align-self: center; font-weight: 600;">Refund Processed</span>
                `}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    },

    // 8. ADMIN DASHBOARD SCREEN
    admin() {
      const user = Storage.getActiveUser();
      if (!user || user.role !== "admin") {
        return `
          <div class="empty-state">
            <div class="empty-title">🔒 Admin Access Required</div>
            <div class="empty-sub">This dashboard is restricted to administrator accounts.</div>
            <button class="btn-primary" onclick="App.quickLoginAs('admin')">Switch to Admin Account</button>
            <button class="btn-secondary" style="margin-top: 10px;" onclick="App.renderScreen('home')">Return Home</button>
          </div>
        `;
      }

      const stats = Storage.getAdminStats();
      const trips = Storage.getTrips();
      const bookings = Storage.getBookings();
      const users = Storage.getUsers();

      return `
        <!-- Admin Header -->
        <div class="app-header">
          <div class="header-left">
            <button class="icon-btn" onclick="App.renderScreen('home')">
              <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
            </button>
            <div class="header-title">Admin Console</div>
          </div>
          <span class="role-pill admin">Administrator</span>
        </div>

        <!-- KPI Analytics -->
        <div class="admin-stats-grid">
          <div class="kpi-card">
            <div class="kpi-label">Total Revenue</div>
            <div class="kpi-num" style="color: #0e9f6e;">$${stats.totalRevenue}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Bookings</div>
            <div class="kpi-num">${stats.totalBookings}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Active Trips</div>
            <div class="kpi-num">${stats.totalTrips}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Users Registered</div>
            <div class="kpi-num">${stats.totalUsers}</div>
          </div>
        </div>

        <!-- Sub Tabs -->
        <div class="admin-subnav">
          <button class="admin-tab ${App.state.adminTab === 'trips' ? 'active' : ''}" onclick="App.switchAdminTab('trips')">
            Trips & Events (${trips.length})
          </button>
          <button class="admin-tab ${App.state.adminTab === 'bookings' ? 'active' : ''}" onclick="App.switchAdminTab('bookings')">
            All Bookings (${bookings.length})
          </button>
          <button class="admin-tab ${App.state.adminTab === 'users' ? 'active' : ''}" onclick="App.switchAdminTab('users')">
            Users (${users.length})
          </button>
        </div>

        <!-- Tab 1: Trips Management -->
        <div id="adminTripsTab" style="padding: 14px 16px; ${App.state.adminTab === 'trips' ? '' : 'display: none;'}">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
            <span style="font-size: 14px; font-weight: 800; color: var(--md-sys-color-on-surface);">Catalog Inventory</span>
            <button class="btn-primary" style="padding: 6px 14px; font-size: 12px;" onclick="App.openTripModal()">
              + Add New
            </button>
          </div>

          ${trips.map(t => `
            <div class="admin-trip-item">
              <div class="admin-trip-thumb">
                ${getTripArtworkSVG(t.iconType, t.title, t.location, "60", "60")}
              </div>
              <div class="admin-trip-info">
                <div class="admin-trip-title">${t.title}</div>
                <div class="admin-trip-meta">${t.location} • $${t.price}</div>
              </div>
              <div class="admin-actions">
                <button class="icon-btn" title="Edit Trip" onclick="App.openTripModal('${t.id}')">
                  <svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
                </button>
                <button class="icon-btn" style="color: var(--md-sys-color-error);" title="Delete Trip" onclick="App.confirmDeleteTrip('${t.id}')">
                  <svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
                </button>
              </div>
            </div>
          `).join('')}

          <div style="text-align: center; margin-top: 16px;">
            <button class="btn-secondary" style="font-size: 11px;" onclick="App.resetSeedData()">
              🔄 Reset to Default Seed Data
            </button>
          </div>
        </div>

        <!-- Tab 2: All Bookings Management -->
        <div id="adminBookingsTab" style="padding: 14px 16px; ${App.state.adminTab === 'bookings' ? '' : 'display: none;'}">
          <div style="font-size: 14px; font-weight: 800; color: var(--md-sys-color-on-surface); margin-bottom: 12px;">
            All Customer Bookings
          </div>
          ${bookings.map(b => `
            <div class="booking-history-card">
              <div class="b-card-top">
                <div>
                  <span class="b-id">${b.id}</span>
                  <div style="font-size: 12px; font-weight: 700; color: var(--md-sys-color-on-surface); margin-top: 2px;">
                    👤 ${b.userName} (${b.userEmail})
                  </div>
                </div>
                <span class="status-badge ${b.status.toLowerCase()}">${b.status}</span>
              </div>
              <div class="b-title">${b.tripTitle}</div>
              <div class="b-meta">
                <span>📅 ${b.travelDate}</span>
                <span>👥 ${b.persons}</span>
                <span>💰 $${b.totalAmount.toFixed(2)}</span>
              </div>
              <div style="display: flex; gap: 8px; align-items: center; padding-top: 8px; border-top: 1px solid #f1f5f9;">
                <span style="font-size: 11px; font-weight: 600; color: var(--md-sys-color-outline);">Set Status:</span>
                <select class="filter-select" style="padding: 4px 8px; font-size: 11px;" onchange="App.changeBookingStatus('${b.id}', this.value)">
                  <option value="Confirmed" ${b.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
                  <option value="Completed" ${b.status === 'Completed' ? 'selected' : ''}>Completed</option>
                  <option value="Cancelled" ${b.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                </select>
                <button class="btn-secondary" style="padding: 4px 10px; font-size: 11px;" onclick="App.openTicketModal('${b.id}')">
                  Pass
                </button>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Tab 3: Users Directory -->
        <div id="adminUsersTab" style="padding: 14px 16px; ${App.state.adminTab === 'users' ? '' : 'display: none;'}">
          <div style="font-size: 14px; font-weight: 800; color: var(--md-sys-color-on-surface); margin-bottom: 12px;">
            Registered Users (${users.length})
          </div>
          ${users.map(u => `
            <div style="background: var(--md-sys-color-surface); padding: 12px; border-radius: var(--radius-sm); margin-bottom: 8px; box-shadow: var(--md-elevation-1); display: flex; justify-content: space-between; align-items: center;">
              <div>
                <div style="font-size: 13.5px; font-weight: 700; color: var(--md-sys-color-on-surface);">${u.name}</div>
                <div style="font-size: 11.5px; color: var(--md-sys-color-outline);">${u.email}</div>
                <div style="font-size: 11px; color: var(--md-sys-color-outline); margin-top: 2px;">📞 ${u.phone || 'No phone'}</div>
              </div>
              <span class="role-pill ${u.role === 'admin' ? 'admin' : 'user'}">
                ${u.role}
              </span>
            </div>
          `).join('')}
        </div>
      `;
    },

    // 9. AUTH / PROFILE SCREEN (LOGIN & REGISTER)
    auth() {
      const user = Storage.getActiveUser();

      // If already logged in, show User Profile view with quick logout
      if (user) {
        return `
          <div class="app-header">
            <div class="header-left">
              <button class="icon-btn" onclick="App.renderScreen('home')">
                <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
              </button>
              <div class="header-title">My Profile</div>
            </div>
            <span class="role-pill ${user.role === 'admin' ? 'admin' : 'user'}">${user.role}</span>
          </div>

          <div style="padding: 24px 16px; text-align: center;">
            <div style="width: 80px; height: 80px; border-radius: 50%; background: var(--md-sys-color-primary); color: #fff; font-size: 32px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 12px; box-shadow: var(--md-elevation-2);">
              ${user.name.charAt(0)}
            </div>
            <h2 style="font-size: 20px; font-weight: 800; color: var(--md-sys-color-on-surface);">${user.name}</h2>
            <div style="font-size: 13px; color: var(--md-sys-color-outline); margin-top: 2px;">${user.email}</div>
            <div style="font-size: 12px; color: var(--md-sys-color-outline); margin-top: 2px;">${user.phone || 'No phone set'}</div>

            <!-- Profile Info Card -->
            <div style="background: var(--md-sys-color-surface); border-radius: var(--radius-md); padding: 14px; text-align: left; margin: 20px 0; box-shadow: var(--md-elevation-1);">
              <div style="font-size: 12px; font-weight: 700; color: var(--md-sys-color-outline); text-transform: uppercase; margin-bottom: 8px;">Account Details</div>
              <div style="font-size: 13px; margin-bottom: 6px;"><strong>Role:</strong> <span class="role-pill ${user.role === 'admin' ? 'admin' : 'user'}">${user.role.toUpperCase()}</span></div>
              <div style="font-size: 13px; margin-bottom: 6px;"><strong>Member Since:</strong> ${new Date(user.createdAt || Date.now()).toLocaleDateString()}</div>
              <div style="font-size: 13px;"><strong>Data Storage:</strong> 100% Offline (Local Browser)</div>
            </div>

            <!-- Switcher Buttons for Quick Demo Testing -->
            <div style="background: #f1f5f9; padding: 12px; border-radius: var(--radius-md); margin-bottom: 16px; text-align: left;">
              <div style="font-size: 11px; font-weight: 800; color: #475569; text-transform: uppercase; margin-bottom: 6px;">
                ⚡ Fast Switch Demo Persona
              </div>
              <div style="display: flex; gap: 8px;">
                <button class="btn-secondary" style="flex: 1; font-size: 11px;" onclick="App.quickLoginAs('user')">
                  Sarah (User)
                </button>
                <button class="btn-secondary" style="flex: 1; font-size: 11px;" onclick="App.quickLoginAs('admin')">
                  Alex (Admin)
                </button>
              </div>
            </div>

            <button class="btn-danger btn-block" style="padding: 12px; font-size: 14px;" onclick="App.handleLogout()">
              Log Out of Account
            </button>
          </div>
        `;
      }

      // If logged out, show Login & Signup Form
      return `
        <div class="app-header">
          <div class="header-left">
            <button class="icon-btn" onclick="App.renderScreen('home')">
              <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
            </button>
            <div class="header-title">${App.state.authMode === 'login' ? 'Sign In' : 'Create Account'}</div>
          </div>
        </div>

        <div style="padding: 20px 16px;">
          <!-- Auth Toggle Tabs -->
          <div class="tabs-switch" style="margin-bottom: 20px;">
            <button class="tab-btn ${App.state.authMode === 'login' ? 'active' : ''}" onclick="App.setAuthMode('login')">
              Login
            </button>
            <button class="tab-btn ${App.state.authMode === 'signup' ? 'active' : ''}" onclick="App.setAuthMode('signup')">
              Sign Up
            </button>
          </div>

          <!-- Quick Demo Account Fill -->
          <div style="background: #e0f2fe; border: 1px solid #bae6fd; padding: 12px; border-radius: var(--radius-sm); margin-bottom: 18px;">
            <div style="font-size: 11px; font-weight: 800; color: #0369a1; text-transform: uppercase; margin-bottom: 6px;">
              ⚡ Quick Fill Preset Demo Accounts
            </div>
            <div style="display: flex; gap: 8px;">
              <button type="button" class="btn-secondary" style="flex: 1; font-size: 11px; padding: 6px;" onclick="App.quickFillAuth('user')">
                👤 Demo User
              </button>
              <button type="button" class="btn-secondary" style="flex: 1; font-size: 11px; padding: 6px;" onclick="App.quickFillAuth('admin')">
                🛡️ Demo Admin
              </button>
            </div>
          </div>

          <!-- Login Form -->
          <form id="authForm" onsubmit="event.preventDefault(); App.handleAuthSubmit();">
            ${App.state.authMode === 'signup' ? `
              <div class="input-group">
                <label class="input-label">Full Name *</label>
                <input type="text" id="authName" class="input-field" required placeholder="Sarah Jenkins">
              </div>
              <div class="input-group">
                <label class="input-label">Phone Number *</label>
                <input type="tel" id="authPhone" class="input-field" required placeholder="+1 555-0199">
              </div>
              <div class="input-group">
                <label class="input-label">Account Role</label>
                <select id="authRole" class="input-field">
                  <option value="user">Regular User (Traveler)</option>
                  <option value="admin">Administrator (Role Flag)</option>
                </select>
              </div>
            ` : ''}

            <div class="input-group">
              <label class="input-label">Email Address *</label>
              <input type="email" id="authEmail" class="input-field" required placeholder="user@travel.com">
            </div>

            <div class="input-group">
              <label class="input-label">Password *</label>
              <input type="password" id="authPassword" class="input-field" required placeholder="••••••••">
            </div>

            <div id="authErrorMsg" class="error-alert" style="margin-bottom: 12px;"></div>

            <button type="submit" class="btn-primary btn-block" style="padding: 13px; font-size: 15px; margin-top: 8px;">
              ${App.state.authMode === 'login' ? 'Log In to Account' : 'Create Free Account'}
            </button>
          </form>
        </div>
      `;
    }
  },

  // ===================================================================
  // EVENT BINDINGS FOR SCREENS
  // ===================================================================
  bindHomeEvents() {
    const searchInput = document.getElementById("homeSearchInput");
    if (searchInput) {
      searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          App.state.searchQuery = searchInput.value.trim();
          App.renderScreen("explore");
        }
      });
    }

    // Category chips
    document.querySelectorAll(".category-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const cat = chip.getAttribute("data-category");
        App.state.selectedCategory = cat;
        App.renderScreen("explore");
      });
    });
  },

  bindExploreEvents() {
    const searchInput = document.getElementById("exploreSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        App.state.searchQuery = e.target.value;
      });
      searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          App.renderScreen("explore");
        }
      });
    }

    const clearBtn = document.getElementById("clearSearchBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        App.state.searchQuery = "";
        App.renderScreen("explore");
      });
    }

    const typeSelect = document.getElementById("filterTypeSelect");
    if (typeSelect) {
      typeSelect.addEventListener("change", (e) => {
        App.state.exploreTypeFilter = e.target.value;
        App.renderScreen("explore");
      });
    }

    const priceSelect = document.getElementById("filterPriceSelect");
    if (priceSelect) {
      priceSelect.addEventListener("change", (e) => {
        App.state.explorePriceFilter = e.target.value;
        App.renderScreen("explore");
      });
    }

    const sortSelect = document.getElementById("sortSelect");
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        App.state.exploreSort = e.target.value;
        App.renderScreen("explore");
      });
    }

    const resetBtn = document.getElementById("resetFiltersBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        App.state.selectedCategory = "All";
        App.state.searchQuery = "";
        App.state.exploreTypeFilter = "All";
        App.state.explorePriceFilter = "all";
        App.state.exploreSort = "recommended";
        App.renderScreen("explore");
      });
    }
  },

  bindDetailEvents() {
    // Tab switching inside detail
    const tabBtns = document.querySelectorAll(".tabs-switch .tab-btn");
    tabBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        tabBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const tab = btn.getAttribute("data-tab");
        document.getElementById("tabPaneOverview").style.display = tab === "overview" ? "block" : "none";
        document.getElementById("tabPaneItinerary").style.display = tab === "itinerary" ? "block" : "none";
        document.getElementById("tabPaneInclusions").style.display = tab === "inclusions" ? "block" : "none";
      });
    });
  },

  toggleFavorite(tripId) {
    this.showToast("Saved to offline wishlist! ❤️");
  },

  bindBookingEvents() {
    const trip = Storage.getTripById(this.state.currentTripId);
    if (!trip) return;

    let persons = 1;
    let addOnsTotal = 0;
    const selectedAddons = [];

    const updateCalculations = () => {
      const baseTotal = trip.price * persons;
      const tax = (baseTotal + addOnsTotal) * 0.08;
      const total = baseTotal + addOnsTotal + tax;

      document.getElementById("stepperVal").textContent = persons;
      document.getElementById("summaryPersonCount").textContent = persons;
      document.getElementById("summaryBasePrice").textContent = `$${baseTotal.toFixed(2)}`;
      document.getElementById("summaryAddonsPrice").textContent = `$${addOnsTotal.toFixed(2)}`;
      document.getElementById("summaryTaxPrice").textContent = `$${tax.toFixed(2)}`;
      document.getElementById("summaryTotalPrice").textContent = `$${total.toFixed(2)}`;
    };

    const minusBtn = document.getElementById("stepperMinus");
    const plusBtn = document.getElementById("stepperPlus");

    if (minusBtn) {
      minusBtn.addEventListener("click", () => {
        if (persons > 1) {
          persons--;
          updateCalculations();
        }
      });
    }

    if (plusBtn) {
      plusBtn.addEventListener("click", () => {
        if (persons < 10) {
          persons++;
          updateCalculations();
        }
      });
    }

    // Addon cards selection
    document.querySelectorAll(".addon-card").forEach(card => {
      const checkbox = card.querySelector("input[type='checkbox']");
      card.addEventListener("click", (e) => {
        if (e.target !== checkbox) {
          checkbox.checked = !checkbox.checked;
        }
        card.classList.toggle("selected", checkbox.checked);

        // recalculate addons
        addOnsTotal = 0;
        selectedAddons.length = 0;
        document.querySelectorAll(".addon-card input[type='checkbox']:checked").forEach(cb => {
          const parent = cb.closest(".addon-card");
          const name = parent.getAttribute("data-addon");
          const price = parseFloat(parent.getAttribute("data-price"));
          addOnsTotal += price;
          selectedAddons.push(`${name} (+$${price})`);
        });

        updateCalculations();
      });
    });
  },

  handleBookingProceed() {
    const trip = Storage.getTripById(this.state.currentTripId);
    const user = Storage.getActiveUser();

    if (!user) {
      this.showToast("Please log in to finalize your booking.");
      this.state.redirectAfterAuth = "booking";
      this.renderScreen("auth");
      return;
    }

    const name = document.getElementById("bookName").value.trim();
    const email = document.getElementById("bookEmail").value.trim();
    const phone = document.getElementById("bookPhone").value.trim();
    const travelDate = document.getElementById("bookDate").value;
    const persons = parseInt(document.getElementById("stepperVal").textContent, 10) || 1;

    // Collect selected addons
    const selectedAddons = [];
    let addOnsTotal = 0;
    document.querySelectorAll(".addon-card input[type='checkbox']:checked").forEach(cb => {
      const parent = cb.closest(".addon-card");
      const aName = parent.getAttribute("data-addon");
      const aPrice = parseFloat(parent.getAttribute("data-price"));
      addOnsTotal += aPrice;
      selectedAddons.push(`${aName} (+$${aPrice})`);
    });

    const basePrice = trip.price * persons;
    const tax = (basePrice + addOnsTotal) * 0.08;
    const total = basePrice + addOnsTotal + tax;

    this.state.pendingBooking = {
      tripId: trip.id,
      tripTitle: trip.title,
      tripLocation: trip.location,
      category: trip.category,
      userId: user.id,
      userName: name,
      userEmail: email,
      userPhone: phone,
      travelDate: travelDate,
      persons: persons,
      basePrice: trip.price,
      addOns: selectedAddons,
      addOnsTotal: addOnsTotal,
      taxAmount: tax,
      totalAmount: total
    };

    this.renderScreen("payment");
  },

  bindPaymentEvents() {
    const booking = this.state.pendingBooking;
    if (!booking) return;

    // Payment method tabs
    const payTabs = document.querySelectorAll(".pay-tab");
    payTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        payTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const method = tab.getAttribute("data-method");
        document.getElementById("cardPaymentView").style.display = method === "card" ? "block" : "none";
        document.getElementById("upiPaymentView").style.display = method === "upi" ? "block" : "none";
        document.getElementById("netbankingPaymentView").style.display = method === "netbanking" ? "block" : "none";
      });
    });

    // Auto-fill exact amount button
    const autoFillBtn = document.getElementById("autoFillAmountBtn");
    if (autoFillBtn) {
      autoFillBtn.addEventListener("click", () => {
        const input = document.getElementById("enteredValidationAmount");
        input.value = booking.totalAmount.toFixed(2);
        const errAlert = document.getElementById("paymentErrorAlert");
        if (errAlert) errAlert.classList.remove("show");
      });
    }

    // Process Payment CTA
    const confirmBtn = document.getElementById("confirmPaymentBtn");
    if (confirmBtn) {
      confirmBtn.addEventListener("click", () => {
        const enteredVal = parseFloat(document.getElementById("enteredValidationAmount").value);
        const requiredVal = parseFloat(booking.totalAmount.toFixed(2));
        const errAlert = document.getElementById("paymentErrorAlert");
        const errMsg = document.getElementById("paymentErrorMessage");

        // CRITICAL CHECK: VALIDATE ENTERED AMOUNT
        if (isNaN(enteredVal) || Math.abs(enteredVal - requiredVal) > 0.01) {
          errAlert.classList.add("show");
          if (isNaN(enteredVal)) {
            errMsg.textContent = `⚠️ Please enter the confirmation amount: $${requiredVal.toFixed(2)}`;
          } else {
            errMsg.textContent = `⚠️ Amount Mismatch! You entered $${enteredVal.toFixed(2)}, but required amount is $${requiredVal.toFixed(2)}. Please correct it to proceed.`;
          }
          return;
        }

        errAlert.classList.remove("show");
        confirmBtn.disabled = true;
        confirmBtn.innerHTML = `⏳ Verifying & Processing...`;

        // Simulate fast offline processing
        setTimeout(() => {
          const activeTab = document.querySelector(".pay-tab.active").getAttribute("data-method");
          let payMethodStr = "Credit Card (Ending in 4242)";
          if (activeTab === "upi") payMethodStr = "UPI (Instant Verified)";
          if (activeTab === "netbanking") payMethodStr = "NetBanking (Verified)";

          booking.paymentMethod = payMethodStr;
          const created = Storage.createBooking(booking);

          App.state.pendingBooking = null;
          App.state.activeBookingId = created.id;
          App.showToast("Payment verified successfully! 🎉");
          App.renderScreen("success");
        }, 600);
      });
    }
  },

  bindSuccessEvents() {
    // Handled via inline attributes
  },

  filterMyBookings(filter) {
    this.state.myBookingsFilter = filter;
    this.renderScreen("my-bookings");
  },

  bindMyBookingsEvents() {
    // Handled
  },

  // Cancel Booking action
  confirmCancelBooking(bookingId) {
    if (confirm(`Are you sure you want to cancel booking #${bookingId}? Full refund will be simulated.`)) {
      const res = Storage.cancelBooking(bookingId);
      if (res.success) {
        this.showToast(`Booking #${bookingId} has been cancelled.`);
        this.renderScreen("my-bookings");
      }
    }
  },

  // Admin Tab Switcher
  switchAdminTab(tabName) {
    this.state.adminTab = tabName;
    this.renderScreen("admin");
  },

  bindAdminEvents() {
    // Handled
  },

  changeBookingStatus(bookingId, newStatus) {
    Storage.updateBookingStatus(bookingId, newStatus);
    this.showToast(`Booking #${bookingId} status changed to ${newStatus}`);
    this.renderScreen("admin");
  },

  confirmDeleteTrip(tripId) {
    const trip = Storage.getTripById(tripId);
    if (!trip) return;
    if (confirm(`Are you sure you want to delete "${trip.title}"?`)) {
      Storage.deleteTrip(tripId);
      this.showToast(`Trip deleted successfully.`);
      this.renderScreen("admin");
    }
  },

  resetSeedData() {
    if (confirm("Reset trips catalog to original seed data?")) {
      Storage.resetTrips();
      this.showToast("Catalog reset to default seed data.");
      this.renderScreen("admin");
    }
  },

  // Modal: Add or Edit Trip
  openTripModal(tripId = null) {
    this.state.editingTripId = tripId;
    const trip = tripId ? Storage.getTripById(tripId) : null;

    const modalHTML = `
      <div id="tripModal" class="modal-overlay open">
        <div class="bottom-sheet">
          <div class="sheet-handle"></div>
          <div class="sheet-header">
            <div class="sheet-title">${trip ? 'Edit Trip / Event' : 'Add New Trip / Event'}</div>
            <button class="icon-btn" onclick="App.closeModal('tripModal')">✕</button>
          </div>

          <form id="tripForm" onsubmit="event.preventDefault(); App.handleSaveTrip();">
            <div class="input-group">
              <label class="input-label">Title / Event Name *</label>
              <input type="text" id="mTripTitle" class="input-field" required value="${trip ? trip.title : ''}" placeholder="e.g. Northern Lights Explorer">
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div class="input-group">
                <label class="input-label">Category *</label>
                <select id="mTripCategory" class="input-field">
                  <option value="Beach" ${trip && trip.category === 'Beach' ? 'selected' : ''}>Beach</option>
                  <option value="Mountain" ${trip && trip.category === 'Mountain' ? 'selected' : ''}>Mountain</option>
                  <option value="Festival" ${trip && trip.category === 'Festival' ? 'selected' : ''}>Festival</option>
                  <option value="Cultural" ${trip && trip.category === 'Cultural' ? 'selected' : ''}>Cultural</option>
                  <option value="Adventure" ${trip && trip.category === 'Adventure' ? 'selected' : ''}>Adventure</option>
                  <option value="City Tour" ${trip && trip.category === 'City Tour' ? 'selected' : ''}>City Tour</option>
                </select>
              </div>
              <div class="input-group">
                <label class="input-label">Experience Type</label>
                <select id="mTripType" class="input-field">
                  <option value="Trip" ${trip && trip.type === 'Trip' ? 'selected' : ''}>Multi-day Trip</option>
                  <option value="Event" ${trip && trip.type === 'Event' ? 'selected' : ''}>Ticketed Event</option>
                </select>
              </div>
            </div>

            <div class="input-group">
              <label class="input-label">Location (City, Country) *</label>
              <input type="text" id="mTripLocation" class="input-field" required value="${trip ? trip.location : ''}" placeholder="Reykjavik, Iceland">
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div class="input-group">
                <label class="input-label">Price ($ USD) *</label>
                <input type="number" step="1" id="mTripPrice" class="input-field" required value="${trip ? trip.price : '399'}" placeholder="399">
              </div>
              <div class="input-group">
                <label class="input-label">Duration *</label>
                <input type="text" id="mTripDuration" class="input-field" required value="${trip ? trip.duration : '4 Days / 3 Nights'}" placeholder="4 Days / 3 Nights">
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div class="input-group">
                <label class="input-label">Rating (1.0 - 5.0)</label>
                <input type="number" step="0.1" min="1" max="5" id="mTripRating" class="input-field" value="${trip ? trip.rating : '4.9'}">
              </div>
              <div class="input-group">
                <label class="input-label">Vector Artwork Style</label>
                <select id="mTripIconType" class="input-field">
                  <option value="beach" ${trip && trip.iconType === 'beach' ? 'selected' : ''}>Beach Sunset</option>
                  <option value="mountain" ${trip && trip.iconType === 'mountain' ? 'selected' : ''}>Snowy Mountains</option>
                  <option value="festival" ${trip && trip.iconType === 'festival' ? 'selected' : ''}>Music Laser Stage</option>
                  <option value="cultural" ${trip && trip.iconType === 'cultural' ? 'selected' : ''}>Japanese Pagoda</option>
                  <option value="adventure" ${trip && trip.iconType === 'adventure' ? 'selected' : ''}>Desert Dunes</option>
                  <option value="city" ${trip && trip.iconType === 'city' ? 'selected' : ''}>Rome Colosseum</option>
                </select>
              </div>
            </div>

            <div class="input-group">
              <label class="input-label">Description *</label>
              <textarea id="mTripDesc" class="input-field" rows="3" required placeholder="Detailed experience description...">${trip ? trip.description : ''}</textarea>
            </div>

            <div class="input-group">
              <label class="input-label">Highlights (One per line)</label>
              <textarea id="mTripHighlights" class="input-field" rows="3" placeholder="Visit glacier cave&#10;Private boat cruise">${trip ? trip.highlights.join('\n') : ''}</textarea>
            </div>

            <div class="input-group">
              <label class="input-label">Inclusions (One per line)</label>
              <textarea id="mTripInclusions" class="input-field" rows="3" placeholder="Luxury Hotel stay&#10;Daily breakfast">${trip ? trip.inclusions.join('\n') : ''}</textarea>
            </div>

            <button type="submit" class="btn-primary btn-block" style="padding: 13px; font-size: 14px; margin-top: 10px;">
              ${trip ? 'Update Experience' : 'Save & Publish Experience'}
            </button>
          </form>
        </div>
      </div>
    `;

    document.getElementById("modalRoot").innerHTML = modalHTML;
  },

  handleSaveTrip() {
    const data = {
      title: document.getElementById("mTripTitle").value.trim(),
      category: document.getElementById("mTripCategory").value,
      type: document.getElementById("mTripType").value,
      location: document.getElementById("mTripLocation").value.trim(),
      price: document.getElementById("mTripPrice").value,
      duration: document.getElementById("mTripDuration").value.trim(),
      rating: document.getElementById("mTripRating").value,
      iconType: document.getElementById("mTripIconType").value,
      description: document.getElementById("mTripDesc").value.trim(),
      highlights: document.getElementById("mTripHighlights").value,
      inclusions: document.getElementById("mTripInclusions").value
    };

    if (this.state.editingTripId) {
      Storage.updateTrip(this.state.editingTripId, data);
      this.showToast("Trip details updated successfully.");
    } else {
      Storage.addTrip(data);
      this.showToast("New trip published to catalog.");
    }

    this.closeModal("tripModal");
    this.renderScreen("admin");
  },

  // Modal: View Full Digital Ticket Pass
  openTicketModal(bookingId) {
    const bookings = Storage.getBookings();
    const b = bookings.find(item => item.id === bookingId);
    if (!b) return;

    const modalHTML = `
      <div id="ticketModal" class="modal-overlay open">
        <div class="bottom-sheet" style="padding-bottom: 24px;">
          <div class="sheet-handle"></div>
          <div class="sheet-header">
            <div class="sheet-title">Boarding Pass</div>
            <button class="icon-btn" onclick="App.closeModal('ticketModal')">✕</button>
          </div>

          <div class="digital-ticket-pass" style="margin: 0 0 16px 0;">
            <div class="ticket-header-strip">
              <div class="airline-logo">✈️ PASSENGER TICKET</div>
              <div class="booking-num">${b.id}</div>
            </div>

            <div class="ticket-content">
              <div class="ticket-title">${b.tripTitle}</div>
              <div class="ticket-loc">${b.tripLocation}</div>

              <div class="ticket-grid">
                <div class="ticket-cell">
                  <div class="lbl">Passenger</div>
                  <div class="val">${b.userName}</div>
                </div>
                <div class="ticket-cell">
                  <div class="lbl">Travel Date</div>
                  <div class="val">${b.travelDate}</div>
                </div>
                <div class="ticket-cell">
                  <div class="lbl">Seats / Pax</div>
                  <div class="val">${b.persons} Person(s)</div>
                </div>
                <div class="ticket-cell">
                  <div class="lbl">Status</div>
                  <div class="val"><span class="status-badge ${b.status.toLowerCase()}">${b.status}</span></div>
                </div>
              </div>

              ${b.addOns && b.addOns.length ? `
                <div style="margin-top: 8px; font-size: 11px; color: var(--md-sys-color-outline);">
                  <strong>Add-ons:</strong> ${b.addOns.join(', ')}
                </div>
              ` : ''}
            </div>

            <div class="ticket-perforation">
              <div class="perforation-line"></div>
            </div>

            <div class="ticket-qr-section">
              <div>
                <div style="font-size: 11px; font-weight: 700; color: var(--md-sys-color-primary);">PAID $${b.totalAmount.toFixed(2)}</div>
                <div style="font-size: 10px; color: var(--md-sys-color-outline);">${b.paymentMethod || 'Card Verified'}</div>
              </div>
              <div class="qr-code-box">
                <svg viewBox="0 0 100 100" style="width: 60px; height: 60px;">
                  <rect width="100" height="100" fill="#fff"/>
                  <rect x="5" y="5" width="26" height="26" fill="#000"/>
                  <rect x="9" y="9" width="18" height="18" fill="#fff"/>
                  <rect x="13" y="13" width="10" height="10" fill="#000"/>
                  <rect x="69" y="5" width="26" height="26" fill="#000"/>
                  <rect x="73" y="9" width="18" height="18" fill="#fff"/>
                  <rect x="77" y="13" width="10" height="10" fill="#000"/>
                  <rect x="5" y="69" width="26" height="26" fill="#000"/>
                  <rect x="9" y="73" width="18" height="18" fill="#fff"/>
                  <rect x="13" y="77" width="10" height="10" fill="#000"/>
                  <rect x="40" y="15" width="8" height="8" fill="#000"/>
                  <rect x="52" y="30" width="8" height="8" fill="#000"/>
                  <rect x="35" y="45" width="12" height="12" fill="#000"/>
                  <rect x="60" y="60" width="8" height="8" fill="#000"/>
                </svg>
              </div>
            </div>
          </div>

          <button class="btn-primary btn-block" onclick="App.showToast('Ticket pass saved offline to device!')">
            Save Pass Image (Offline)
          </button>
        </div>
      </div>
    `;

    document.getElementById("modalRoot").innerHTML = modalHTML;
  },

  closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.remove();
  },

  // Auth Handling
  setAuthMode(mode) {
    this.state.authMode = mode;
    this.renderScreen("auth");
  },

  quickFillAuth(role) {
    const emailInput = document.getElementById("authEmail");
    const passInput = document.getElementById("authPassword");
    if (role === "admin") {
      if (emailInput) emailInput.value = "admin@travel.com";
      if (passInput) passInput.value = "admin";
    } else {
      if (emailInput) emailInput.value = "user@travel.com";
      if (passInput) passInput.value = "user";
    }
  },

  quickLoginAs(role) {
    const user = Storage.switchAccount(role);
    if (user) {
      this.updateAuthBadge();
      this.showToast(`Logged in as ${user.name} (${user.role.toUpperCase()})`);
      if (role === "admin") {
        this.renderScreen("admin");
      } else {
        this.renderScreen("home");
      }
    }
  },

  handleAuthSubmit() {
    const email = document.getElementById("authEmail").value.trim();
    const pass = document.getElementById("authPassword").value;
    const errDiv = document.getElementById("authErrorMsg");

    if (this.state.authMode === "signup") {
      const name = document.getElementById("authName").value.trim();
      const phone = document.getElementById("authPhone").value.trim();
      const role = document.getElementById("authRole").value;

      const res = Storage.register({ name, email, password: pass, phone, role });
      if (!res.success) {
        errDiv.textContent = res.message;
        errDiv.classList.add("show");
        return;
      }
      this.showToast(`Account created! Welcome, ${res.user.name}`);
    } else {
      const res = Storage.login(email, pass);
      if (!res.success) {
        errDiv.textContent = res.message;
        errDiv.classList.add("show");
        return;
      }
      this.showToast(`Welcome back, ${res.user.name}`);
    }

    const redirect = this.state.redirectAfterAuth;
    this.state.redirectAfterAuth = null;
    this.renderScreen(redirect || "home");
  },

  handleLogout() {
    Storage.logout();
    this.showToast("Logged out successfully.");
    this.renderScreen("home");
  },

  // Android Snackbar / Toast Notification
  showToast(message, duration = 3000) {
    const toast = document.getElementById("androidSnackbar");
    const toastText = document.getElementById("snackbarText");
    if (toast && toastText) {
      toastText.textContent = message;
      toast.classList.add("show");
      clearTimeout(this._toastTimeout);
      this._toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
      }, duration);
    }
  }
};

// Ensure global exposure in all execution contexts
if (typeof window !== "undefined") {
  window.App = App;
}
if (typeof globalThis !== "undefined") {
  globalThis.App = App;
}

// Start application when DOM is ready or immediately if already parsed
if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      App.init();
    });
  } else {
    App.init();
  }
}
