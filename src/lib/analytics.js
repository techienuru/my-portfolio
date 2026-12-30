import { getAnalytics, isSupported, logEvent } from "firebase/analytics";
import { initializeApp } from "firebase/app";

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const hasConfig = Object.values(config).every(Boolean);
const app = hasConfig ? initializeApp(config) : null;
let analyticsPromise;

async function getPortfolioAnalytics() {
  if (!app) return null;
  if (!analyticsPromise) {
    analyticsPromise = isSupported()
      .then((supported) => supported ? getAnalytics(app) : null)
      .catch(() => null);
  }
  return analyticsPromise;
}

export async function trackEvent(name, parameters = {}) {
  const analytics = await getPortfolioAnalytics();
  if (analytics) logEvent(analytics, name, parameters);
}

void getPortfolioAnalytics();
