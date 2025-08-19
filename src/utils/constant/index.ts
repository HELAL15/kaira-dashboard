
export const colorPrimary = '#333333'
export const colorSecondary = '#555555'
export const font = 'Almarai';


// LANG
export const LANG = localStorage.getItem("i18nextLng") || "en";

// BASE URL
export const BASE_URL = import.meta.env.VITE_BASE_URL;

// FIREBASE JSON CONFIG
export const FIREBASE_API_KEY=import.meta.env.VITE_FIREBASE_API_KEY
export const FIREBASE_AUTH_DOMAIN=import.meta.env.VITE_FIREBASE_AUTH_DOMAIN
export const FIREBASE_PROJECT_ID= import.meta.env.VITE_FIREBASE_PROJECT_ID
export const FIREBASE_STORAGE_BUCKET= import.meta.env.VITE_FIREBASE_STORAGE_BUCKET
export const FIREBASE_MESSAGING_SENDER_ID=import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID
export const FIREBASE_APP_ID=import.meta.env.VITE_FIREBASE_APP_ID
export const FIREBASE_MEASUREMENT_ID=import.meta.env.VITE_FIREBASE_MEASUREMENT_ID

// FIREBASE VAPID KEY - PUBLIC KEY
export const FIREBASE_NOTIFICATION_VAPID_KEY = import.meta.env.VITE_FIREBASE_NOTIFICATION_VAPID_KEY

