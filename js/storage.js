// ===================================================================
// FIREBASE DATA PERSISTENCE LAYER (FIRESTORE, AUTH, STORAGE)
// Fully replaces localStorage with real Firebase backend services
// ===================================================================

const Storage = {
  // In-memory cache synced in real-time with Firestore
  cache: {
    activeUser: null,
    trips: [],
    bookings: [],
    users: [],
    initialized: false,
    seeding: false
  },

  // Auth State Listener callbacks
  _authListeners: [],

  // Initialize Firebase listeners and Firestore collections
  async init() {
    if (this.cache.initialized) return;

    try {
      if (typeof auth !== "undefined" && auth) {
        // Real Firebase Auth state change listener
        auth.onAuthStateChanged(async (firebaseUser) => {
          if (firebaseUser) {
            await this._fetchUserProfile(firebaseUser.uid, firebaseUser.email);
          } else {
            this.cache.activeUser = null;
          }
          this._notifyAuthListeners(this.cache.activeUser);
          if (typeof App !== "undefined" && App.updateAuthBadge) {
            App.updateAuthBadge();
          }
        });
      }

      if (typeof db !== "undefined" && db) {
        // 1. Real-time Firestore sync for Trips
        db.collection("trips").onSnapshot(async (snapshot) => {
          if (snapshot.empty && !this.cache.seeding) {
            console.log("Firestore trips collection is empty. Seeding initial data...");
            await this.seedTripsToFirestore();
          } else {
            const tripsList = [];
            snapshot.forEach((doc) => {
              tripsList.push({ id: doc.id, ...doc.data() });
            });
            this.cache.trips = tripsList;
            if (typeof App !== "undefined" && App.onDataUpdated) {
              App.onDataUpdated("trips");
            }
          }
        }, (err) => {
          console.warn("Firestore trips sync listener notice:", err);
          // Fallback to local seed if offline
          if (this.cache.trips.length === 0 && typeof SEED_DATA !== "undefined") {
            this.cache.trips = SEED_DATA.trips;
          }
        });

        // 2. Real-time Firestore sync for Bookings
        db.collection("bookings").onSnapshot((snapshot) => {
          const bookingsList = [];
          snapshot.forEach((doc) => {
            bookingsList.push({ id: doc.id, ...doc.data() });
          });
          this.cache.bookings = bookingsList;
          if (typeof App !== "undefined" && App.onDataUpdated) {
            App.onDataUpdated("bookings");
          }
        }, (err) => {
          console.warn("Firestore bookings sync notice:", err);
        });

        // 3. Real-time Firestore sync for Users (Admin directory)
        db.collection("users").onSnapshot((snapshot) => {
          const usersList = [];
          snapshot.forEach((doc) => {
            usersList.push({ id: doc.id, ...doc.data() });
          });
          this.cache.users = usersList;
          if (typeof App !== "undefined" && App.onDataUpdated) {
            App.onDataUpdated("users");
          }
        }, (err) => {
          console.warn("Firestore users sync notice:", err);
        });
      }

      this.cache.initialized = true;
      console.log("✓ Storage backend switched to Cloud Firestore & Firebase Auth.");
    } catch (e) {
      console.error("Storage.init error:", e);
    }
  },

  // Register listener for auth state changes
  addAuthListener(cb) {
    if (typeof cb === "function") {
      this._authListeners.push(cb);
    }
  },

  _notifyAuthListeners(user) {
    this._authListeners.forEach((cb) => {
      try { cb(user); } catch (e) {}
    });
  },

  // Fetch or create user document in Firestore `users/{uid}`
  async _fetchUserProfile(uid, email) {
    try {
      if (!db) return null;
      const docRef = db.collection("users").doc(uid);
      const docSnap = await docRef.get();

      if (docSnap.exists) {
        this.cache.activeUser = { uid, id: uid, ...docSnap.data() };
      } else {
        // Document doesn't exist yet, create default profile
        const isPresetAdmin = email && email.toLowerCase() === "admin@travel.com";
        const newProfile = {
          uid: uid,
          id: uid,
          name: isPresetAdmin ? "Alex Vance (Admin)" : (email.split("@")[0] || "Traveler"),
          email: email,
          phone: "+1 555-0100",
          role: isPresetAdmin ? "admin" : "user",
          createdAt: new Date().toISOString()
        };
        await docRef.set(newProfile);
        this.cache.activeUser = newProfile;
      }
      return this.cache.activeUser;
    } catch (e) {
      console.error("Error fetching user profile from Firestore:", e);
      return null;
    }
  },

  // ---------------- FIREBASE AUTHENTICATION ---------------- //
  getActiveUser() {
    return this.cache.activeUser;
  },

  isAdmin() {
    const user = this.getActiveUser();
    return !!(user && user.role === "admin");
  },

  async register({ name, email, password, phone, role = "user" }) {
    if (!auth || !db) {
      return { success: false, message: "Firebase is not connected." };
    }

    const cleanEmail = email.trim().toLowerCase();

    try {
      // 1. Firebase Auth user creation
      const userCredential = await auth.createUserWithEmailAndPassword(cleanEmail, password);
      const uid = userCredential.user.uid;

      // 2. Save user profile document in Firestore `users/{uid}`
      const userProfile = {
        uid: uid,
        id: uid,
        name: name.trim(),
        email: cleanEmail,
        phone: phone ? phone.trim() : "",
        role: role, // 'user' or 'admin'
        createdAt: new Date().toISOString()
      };

      await db.collection("users").doc(uid).set(userProfile);
      this.cache.activeUser = userProfile;

      return { success: true, user: userProfile };
    } catch (error) {
      console.error("Firebase register error:", error);
      let msg = error.message;
      if (error.code === "auth/email-already-in-use") {
        msg = "An account with this email address already exists in Firebase.";
      } else if (error.code === "auth/weak-password") {
        msg = "Password must be at least 6 characters long.";
      } else if (error.code === "auth/invalid-email") {
        msg = "Please enter a valid email address.";
      }
      return { success: false, message: msg };
    }
  },

  async login(email, password) {
    if (!auth || !db) {
      return { success: false, message: "Firebase is not connected." };
    }

    const cleanEmail = email.trim().toLowerCase();

    try {
      // 1. Firebase Auth Sign In
      const userCredential = await auth.signInWithEmailAndPassword(cleanEmail, password);
      const uid = userCredential.user.uid;

      // 2. Fetch user profile from Firestore
      const profile = await this._fetchUserProfile(uid, cleanEmail);
      return { success: true, user: profile };
    } catch (error) {
      console.error("Firebase login error:", error);
      let msg = error.message;
      if (error.code === "auth/user-not-found" || error.code === "auth/wrong-password" || error.code === "auth/invalid-credential") {
        msg = "Invalid email or password.";
      }
      return { success: false, message: msg, code: error.code };
    }
  },

  async logout() {
    if (auth) {
      await auth.signOut();
    }
    this.cache.activeUser = null;
  },

  // Switch account quickly between demo user and admin (with auto-provisioning)
  async switchAccount(targetRole) {
    const isTargetAdmin = targetRole === "admin";
    const targetEmail = isTargetAdmin ? "admin@travel.com" : "user@travel.com";
    const targetPassword = isTargetAdmin ? "admin123" : "user123";

    // Attempt login
    let res = await this.login(targetEmail, targetPassword);
    if (!res.success) {
      // If user doesn't exist yet in Firebase Auth, automatically create it!
      console.log(`Auto-creating ${targetRole} account in Firebase Auth:`, targetEmail);
      res = await this.register({
        name: isTargetAdmin ? "Alex Vance (Admin)" : "Sarah Miller",
        email: targetEmail,
        password: targetPassword,
        phone: isTargetAdmin ? "+1 800-555-0190" : "+1 415-555-2671",
        role: isTargetAdmin ? "admin" : "user"
      });
    }
    return this.cache.activeUser;
  },

  // ---------------- FIRESTORE: TRIPS / EVENTS CRUD ---------------- //
  getTrips() {
    // Returns cached real-time snapshot
    if (this.cache.trips && this.cache.trips.length > 0) {
      return this.cache.trips;
    }
    return typeof SEED_DATA !== "undefined" ? SEED_DATA.trips : [];
  },

  getTripById(id) {
    const trips = this.getTrips();
    return trips.find((t) => t.id === id) || null;
  },

  // Seed trips from data.js into Firestore on first project load
  async seedTripsToFirestore() {
    if (!db || typeof SEED_DATA === "undefined" || this.cache.seeding) return;
    this.cache.seeding = true;
    try {
      console.log("Seeding SEED_DATA.trips into Firestore...");
      const batch = db.batch();
      for (const trip of SEED_DATA.trips) {
        const docRef = db.collection("trips").doc(trip.id);
        batch.set(docRef, {
          ...trip,
          createdAt: new Date().toISOString()
        });
      }
      await batch.commit();
      console.log("✓ Initial trips seeded to Firestore successfully.");
    } catch (e) {
      console.error("Error seeding trips to Firestore:", e);
    } finally {
      this.cache.seeding = false;
    }
  },

  async addTrip(tripData, imageFile = null) {
    if (!db) return null;

    let imageUrl = tripData.imageUrl || "";

    // Upload image to Firebase Storage if provided
    if (imageFile && storage) {
      try {
        const filename = `trips/${Date.now()}_${imageFile.name.replace(/\s+/g, '_')}`;
        const storageRef = storage.ref(filename);
        const uploadSnapshot = await storageRef.put(imageFile);
        imageUrl = await uploadSnapshot.ref.getDownloadURL();
        console.log("✓ Image uploaded to Firebase Storage:", imageUrl);
      } catch (err) {
        console.warn("Firebase Storage image upload failed, proceeding without it:", err);
      }
    }

    const tripId = "trp_" + Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
    const newTrip = {
      id: tripId,
      title: tripData.title,
      category: tripData.category || "Adventure",
      type: tripData.type || "Trip",
      location: tripData.location,
      duration: tripData.duration || "3 Days / 2 Nights",
      price: parseFloat(tripData.price) || 99,
      rating: parseFloat(tripData.rating) || 4.8,
      reviewsCount: parseInt(tripData.reviewsCount, 10) || 12,
      featured: !!tripData.featured,
      popular: !!tripData.popular,
      bannerGradient: tripData.bannerGradient || "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
      themeColor: tripData.themeColor || "#1e3c72",
      iconType: tripData.iconType || "mountain",
      imageUrl: imageUrl,
      description: tripData.description || "Exciting journey with authentic local sights and memorable experiences.",
      highlights: Array.isArray(tripData.highlights) ? tripData.highlights : (tripData.highlights ? tripData.highlights.split("\n").filter(h => h.trim()) : []),
      inclusions: Array.isArray(tripData.inclusions) ? tripData.inclusions : (tripData.inclusions ? tripData.inclusions.split("\n").filter(i => i.trim()) : []),
      itinerary: tripData.itinerary && Array.isArray(tripData.itinerary) ? tripData.itinerary : [
        { day: 1, title: "Day 1: Arrival & Welcome Tour", desc: "Arrival at destination and introductory orientation." },
        { day: 2, title: "Day 2: Full Adventure & Highlights", desc: "Guided exploration of prime locations and activities." },
        { day: 3, title: "Day 3: Sightseeing & Departure", desc: "Local souvenir shopping and scheduled airport departure." }
      ],
      createdAt: new Date().toISOString()
    };

    // Save to Firestore
    await db.collection("trips").doc(tripId).set(newTrip);
    return newTrip;
  },

  async updateTrip(id, updatedFields, imageFile = null) {
    if (!db) return null;

    let imageUrl = updatedFields.imageUrl;

    // Upload new image to Firebase Storage if selected
    if (imageFile && storage) {
      try {
        const filename = `trips/${id}_${Date.now()}_${imageFile.name.replace(/\s+/g, '_')}`;
        const storageRef = storage.ref(filename);
        const uploadSnapshot = await storageRef.put(imageFile);
        imageUrl = await uploadSnapshot.ref.getDownloadURL();
        console.log("✓ Updated image uploaded to Firebase Storage:", imageUrl);
      } catch (err) {
        console.warn("Firebase Storage image upload failed:", err);
      }
    }

    const processed = { ...updatedFields };
    if (imageUrl) processed.imageUrl = imageUrl;
    if (typeof processed.highlights === "string") {
      processed.highlights = processed.highlights.split("\n").map(s => s.trim()).filter(Boolean);
    }
    if (typeof processed.inclusions === "string") {
      processed.inclusions = processed.inclusions.split("\n").map(s => s.trim()).filter(Boolean);
    }
    if (processed.price) processed.price = parseFloat(processed.price);
    if (processed.rating) processed.rating = parseFloat(processed.rating);
    processed.updatedAt = new Date().toISOString();

    await db.collection("trips").doc(id).update(processed);
    return { id, ...processed };
  },

  async deleteTrip(id) {
    if (!db) return false;
    try {
      await db.collection("trips").doc(id).delete();
      return true;
    } catch (e) {
      console.error("Firestore deleteTrip error:", e);
      return false;
    }
  },

  async resetTrips() {
    await this.seedTripsToFirestore();
    return this.getTrips();
  },

  // ---------------- FIRESTORE: BOOKINGS CRUD ---------------- //
  getBookings() {
    return this.cache.bookings || [];
  },

  getUserBookings(userId) {
    const all = this.getBookings();
    if (!userId) return [];
    return all.filter((b) => b.userId === userId);
  },

  async createBooking(bookingData) {
    if (!db) return null;

    const bookingId = "BK-" + Math.floor(100000 + Math.random() * 900000);
    const newBooking = {
      id: bookingId,
      tripId: bookingData.tripId,
      tripTitle: bookingData.tripTitle,
      tripLocation: bookingData.tripLocation,
      category: bookingData.category || "Trip",
      userId: bookingData.userId,
      userName: bookingData.userName,
      userEmail: bookingData.userEmail,
      userPhone: bookingData.userPhone,
      travelDate: bookingData.travelDate,
      persons: parseInt(bookingData.persons, 10) || 1,
      basePrice: parseFloat(bookingData.basePrice) || 0,
      addOns: bookingData.addOns || [],
      addOnsTotal: parseFloat(bookingData.addOnsTotal) || 0,
      taxAmount: parseFloat(bookingData.taxAmount) || 0,
      totalAmount: parseFloat(bookingData.totalAmount) || 0,
      status: "Confirmed",
      paymentMethod: bookingData.paymentMethod || "Card (Ending in 4242)",
      paymentStatus: "Paid",
      bookedAt: new Date().toISOString()
    };

    // Store in Firestore `bookings/{bookingId}`
    await db.collection("bookings").doc(bookingId).set(newBooking);
    return newBooking;
  },

  async cancelBooking(bookingId) {
    if (!db) return { success: false, message: "Database not connected" };
    try {
      const updateData = {
        status: "Cancelled",
        cancelledAt: new Date().toISOString()
      };
      await db.collection("bookings").doc(bookingId).update(updateData);
      return { success: true, booking: { id: bookingId, ...updateData } };
    } catch (e) {
      console.error("Firestore cancelBooking error:", e);
      return { success: false, message: e.message };
    }
  },

  async updateBookingStatus(bookingId, newStatus) {
    if (!db) return { success: false, message: "Database not connected" };
    try {
      const updateData = {
        status: newStatus,
        statusUpdatedAt: new Date().toISOString()
      };
      await db.collection("bookings").doc(bookingId).update(updateData);
      return { success: true, booking: { id: bookingId, ...updateData } };
    } catch (e) {
      console.error("Firestore updateBookingStatus error:", e);
      return { success: false, message: e.message };
    }
  },

  // ---------------- FIRESTORE: USERS & ADMIN STATS ---------------- //
  getUsers() {
    return this.cache.users || [];
  },

  getAdminStats() {
    const trips = this.getTrips();
    const bookings = this.getBookings();
    const users = this.getUsers();

    const confirmedBookings = bookings.filter((b) => b.status === "Confirmed" || b.status === "Completed");
    const totalRevenue = confirmedBookings.reduce((sum, b) => sum + (parseFloat(b.totalAmount) || 0), 0);
    const activeTripsCount = trips.length;
    const usersCount = users.filter((u) => u.role !== "admin").length;

    return {
      totalTrips: activeTripsCount,
      totalBookings: bookings.length,
      confirmedBookings: confirmedBookings.length,
      cancelledBookings: bookings.filter((b) => b.status === "Cancelled").length,
      totalRevenue: totalRevenue.toFixed(2),
      totalUsers: usersCount
    };
  }
};

// Global exposure
if (typeof window !== "undefined") {
  window.Storage = Storage;
}
if (typeof globalThis !== "undefined") {
  globalThis.Storage = Storage;
}

// Auto-initialize when loaded
Storage.init();
