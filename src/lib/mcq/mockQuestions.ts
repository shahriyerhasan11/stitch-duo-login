import type { MCQQuestion, Subtopic } from "./types";

export const subtopics: Subtopic[] = [
  { id: "all", en: "All Subtopics", bn: "সকল বিষয়" },
  { id: "literature", en: "Literature Review", bn: "সাহিত্য পর্যালোচনা" },
  { id: "data", en: "Data Integrity", bn: "উপাত্তের সততা" },
  { id: "linguistic", en: "Linguistic Logic", bn: "ভাষাতাত্ত্বিক যুক্তি" },
  { id: "hypothesis", en: "Hypothesis Design", bn: "অনুমান নকশা" },
];

export const mockQuestions: MCQQuestion[] = [
  {
    id: "lit-1",
    subtopic: "literature",
    question: {
      en: "Who wrote the epic poem 'Meghnad Badh Kavya'?",
      bn: "'মেঘনাদ বধ কাব্য' মহাকাব্যটির রচয়িতা কে?",
    },
    options: {
      en: ["Rabindranath Tagore", "Michael Madhusudan Dutt", "Kazi Nazrul Islam", "Bankim Chandra"],
      bn: ["রবীন্দ্রনাথ ঠাকুর", "মাইকেল মধুসূদন দত্ত", "কাজী নজরুল ইসলাম", "বঙ্কিমচন্দ্র"],
    },
    correctIndex: 1,
    explanation: {
      en: "Michael Madhusudan Dutt composed Meghnad Badh Kavya in 1861, pioneering Bengali blank verse.",
      bn: "মাইকেল মধুসূদন দত্ত ১৮৬১ সালে মেঘনাদ বধ কাব্য রচনা করেন, যা বাংলা অমিত্রাক্ষর ছন্দের পথিকৃৎ।",
    },
  },
  {
    id: "lit-2",
    subtopic: "literature",
    question: {
      en: "'Gitanjali' won the Nobel Prize in which year?",
      bn: "'গীতাঞ্জলি' কোন সালে নোবেল পুরস্কার পায়?",
    },
    options: {
      en: ["1911", "1913", "1915", "1920"],
      bn: ["১৯১১", "১৯১৩", "১৯১৫", "১৯২০"],
    },
    correctIndex: 1,
    explanation: {
      en: "Rabindranath Tagore received the Nobel Prize in Literature in 1913 for Gitanjali.",
      bn: "রবীন্দ্রনাথ ঠাকুর ১৯১৩ সালে গীতাঞ্জলির জন্য সাহিত্যে নোবেল পুরস্কার লাভ করেন।",
    },
  },
  {
    id: "data-1",
    subtopic: "data",
    question: {
      en: "Which measure is least affected by extreme values?",
      bn: "কোন পরিমাপটি চরম মান দ্বারা সবচেয়ে কম প্রভাবিত হয়?",
    },
    options: {
      en: ["Mean", "Median", "Range", "Standard deviation"],
      bn: ["গড়", "মধ্যমা", "পরিসর", "মান বিচ্যুতি"],
    },
    correctIndex: 1,
    explanation: {
      en: "The median is a positional measure, so outliers barely move it.",
      bn: "মধ্যমা একটি অবস্থানগত পরিমাপ, তাই চরম মান একে সামান্যই পরিবর্তন করে।",
    },
  },
  {
    id: "data-2",
    subtopic: "data",
    question: {
      en: "A p-value below 0.05 typically indicates:",
      bn: "০.০৫-এর নিচে p-মান সাধারণত নির্দেশ করে:",
    },
    options: {
      en: ["No significance", "Statistical significance", "A measurement error", "Perfect correlation"],
      bn: ["কোনো তাৎপর্য নেই", "পরিসংখ্যানগত তাৎপর্য", "পরিমাপের ত্রুটি", "নিখুঁত সম্পর্ক"],
    },
    correctIndex: 1,
    explanation: {
      en: "p < 0.05 means the observed result is unlikely under the null hypothesis — i.e. statistically significant.",
      bn: "p < ০.০৫ মানে শূন্য অনুমানের অধীনে এই ফলাফল পাওয়ার সম্ভাবনা কম — অর্থাৎ পরিসংখ্যানগতভাবে তাৎপর্যপূর্ণ।",
    },
  },
  {
    id: "ling-1",
    subtopic: "linguistic",
    question: {
      en: "Which of these is a Bangla compound word (সমাস)?",
      bn: "নিচের কোনটি একটি বাংলা সমাসবদ্ধ পদ?",
    },
    options: {
      en: ["Nilakanthamani", "Pustak", "Jal", "Akash"],
      bn: ["নীলকণ্ঠমণি", "পুস্তক", "জল", "আকাশ"],
    },
    correctIndex: 0,
    explanation: {
      en: "Nilakanthamani = Nilakantha + mani, a karmadharaya samasa.",
      bn: "নীলকণ্ঠমণি = নীলকণ্ঠ + মণি, এটি একটি কর্মধারয় সমাস।",
    },
  },
  {
    id: "hyp-1",
    subtopic: "hypothesis",
    question: {
      en: "A null hypothesis (H₀) typically states that:",
      bn: "একটি শূন্য অনুমান (H₀) সাধারণত প্রকাশ করে:",
    },
    options: {
      en: ["There is an effect", "There is no effect or difference", "The result is random", "The sample is biased"],
      bn: ["একটি প্রভাব রয়েছে", "কোনো প্রভাব বা পার্থক্য নেই", "ফলাফল এলোমেলো", "নমুনা পক্ষপাতদুষ্ট"],
    },
    correctIndex: 1,
    explanation: {
      en: "H₀ is the default 'no effect' assumption that an experiment tries to disprove.",
      bn: "H₀ হল 'কোনো প্রভাব নেই' এই ডিফল্ট অনুমান, যা পরীক্ষার মাধ্যমে অগ্রাহ্য করার চেষ্টা করা হয়।",
    },
  },
];
