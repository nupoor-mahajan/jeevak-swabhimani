import { create } from 'zustand'; // Simplified logic version

export const translations = {
  en: { mission: "Our Mission", impact: "Our Impact", donate: "Donate" },
  mr: { mission: "आमचे ध्येय", impact: "आमचा प्रभाव", donate: "देणगी" }
};

// Simple context-free logic for MVP
export const getTranslation = (lang: 'en' | 'mr') => translations[lang];