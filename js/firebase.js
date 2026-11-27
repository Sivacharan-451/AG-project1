// ===================================================================
// FIREBASE BACKEND CONFIGURATION & INITIALIZATION
// Integrated Firebase Authentication, Cloud Firestore, and Firebase Storage
// ===================================================================

const firebaseConfig = {
  apiKey: "AIzaSyDZaezHsTNice1HgKWjog3XDqczp-7-xDQ",
  authDomain: "travelsag-7fb62.firebaseapp.com",
  projectId: "travelsag-7fb62",
  storageBucket: "travelsag-7fb62.firebasestorage.app",
  messagingSenderId: "116435009512",
  appId: "1:116435009512:web:b9d08217bb76ce54856e5d",
  measurementId: "G-JDBL9KL3TH"
};

let firebaseApp = null;
let auth = null;
let db = null;
let storage = null;
let analytics = null;

try {
  if (typeof firebase !== "undefined") {
    firebaseApp = firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
    db = firebase.firestore();
    storage = firebase.storage();
    
    // Enable offline persistence in Firestore where supported
    try {
      db.enablePersistence({ synchronizeTabs: true }).catch((err) => {
        // Multi-tab or unsupported persistence is handled gracefully
        console.warn("Firestore offline persistence notice:", err.code);
      });
    } catch (e) {}

    try {
      if (typeof firebase.analytics === "function") {
        analytics = firebase.analytics();
      }
    } catch (e) {}

    console.log("✓ Firebase initialized successfully for project:", firebaseConfig.projectId);
  } else {
    console.warn("Firebase SDK script not yet loaded in window.");
  }
} catch (error) {
  console.error("Firebase initialization error:", error);
}

// Global exposure
if (typeof window !== "undefined") {
  window.firebaseConfig = firebaseConfig;
  window.firebaseApp = firebaseApp;
  window.firebaseAuth = auth;
  window.firebaseDb = db;
  window.firebaseStorage = storage;
}
if (typeof globalThis !== "undefined") {
  globalThis.firebaseConfig = firebaseConfig;
  globalThis.firebaseApp = firebaseApp;
  globalThis.firebaseAuth = auth;
  globalThis.firebaseDb = db;
  globalThis.firebaseStorage = storage;
}
