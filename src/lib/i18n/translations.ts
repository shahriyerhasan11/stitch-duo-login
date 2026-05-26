import type { Language } from "../auth/types";

export const translations = {
  brand: { en: "Bangoma", bn: "ব্যাঙ্গমা" },
  welcome: { en: "Welcome Back", bn: "স্বাগতম" },
  subtitle: {
    en: "Sign in to access your library and archives.",
    bn: "আপনার লাইব্রেরি এবং আর্কাইভ অ্যাক্সেস করতে সাইন ইন করুন।",
  },
  emailLabel: { en: "Email or Username", bn: "ইমেল বা ইউজারনেম" },
  passwordLabel: { en: "Password", bn: "পাসওয়ার্ড" },
  forgot: { en: "Forgot?", bn: "ভুলে গেছেন?" },
  login: { en: "Log In", bn: "লগ ইন করুন" },
  loggingIn: { en: "Signing in...", bn: "সাইন ইন হচ্ছে..." },
  newTo: { en: "New to Bangoma?", bn: "ব্যাঙ্গমাতে নতুন?" },
  signUp: { en: "Sign Up", bn: "নিবন্ধন করুন" },
  success: { en: "Success!", bn: "সফল হয়েছে!" },
  successMsg: {
    en: "Welcome back! Your academic workspace is ready.",
    bn: "স্বাগতম! আপনার একাডেমিক ওয়ার্কস্পেস প্রস্তুত।",
  },
  dashboard: { en: "Dashboard", bn: "ড্যাশবোর্ড" },
  courses: { en: "Courses", bn: "কোর্সসমূহ" },
  research: { en: "Research", bn: "গবেষণা" },
  library: { en: "Library", bn: "লাইব্রেরি" },
  logout: { en: "Logout", bn: "লগ আউট" },
} as const;

export type TranslationKey = keyof typeof translations;

export const t = (key: TranslationKey, lang: Language): string =>
  translations[key][lang];
