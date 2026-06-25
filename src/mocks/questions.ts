import type { RawQuestion } from "@/types";

type Seed = { s: string; q: string; opts: string[]; c: number; e: string };

const raw: Seed[] = [
  // Bangla Literature
  { s: "bangla", q: "Who is known as the 'Bidrohi Kobi' of Bengali literature?", opts: ["Jasimuddin", "Kazi Nazrul Islam", "Sukanta Bhattacharya", "Jibanananda Das"], c: 1, e: "Kazi Nazrul Islam earned the title 'Bidrohi Kobi' (Rebel Poet) for his fierce, anti-colonial poetry, most famously the poem 'Bidrohi'." },
  { s: "bangla", q: "Which is the first novel written by Bankim Chandra Chattopadhyay?", opts: ["Anandamath", "Durgeshnandini", "Kapalkundala", "Devi Chaudhurani"], c: 1, e: "Durgeshnandini (1865) was Bankim Chandra's debut novel and is widely regarded as the first major Bengali novel." },
  { s: "bangla", q: "'Padma Nadir Majhi' was written by which author?", opts: ["Tarashankar Bandyopadhyay", "Bibhutibhushan Bandyopadhyay", "Manik Bandyopadhyay", "Sharatchandra Chattopadhyay"], c: 2, e: "Manik Bandyopadhyay wrote 'Padma Nadir Majhi', portraying the struggles of fishermen along the Padma river." },
  { s: "bangla", q: "Rabindranath Tagore received the Nobel Prize in Literature for which work?", opts: ["Gora", "Gitanjali", "Shesher Kobita", "Ghare Baire"], c: 1, e: "Tagore won the 1913 Nobel Prize in Literature for 'Gitanjali' (Song Offerings), his collection of devotional poems." },
  { s: "bangla", q: "Who wrote the novel 'Lalsalu'?", opts: ["Syed Waliullah", "Shawkat Osman", "Akhteruzzaman Elias", "Humayun Ahmed"], c: 0, e: "Syed Waliullah's 'Lalsalu' (1948) is a landmark novel examining religious hypocrisy in rural Bengal." },
  { s: "bangla", q: "The poem 'Bidrohi' was first published in which year?", opts: ["1919", "1922", "1925", "1930"], c: 1, e: "'Bidrohi' was first published in the Bijli magazine in January 1922." },
  { s: "bangla", q: "Which Bengali poet is popularly called 'Pollikobi' (poet of the rural)?", opts: ["Jasimuddin", "Sukanta Bhattacharya", "Al Mahmud", "Shamsur Rahman"], c: 0, e: "Jasimuddin is known as 'Pollikobi' for capturing rural Bengali life and folk traditions in his poetry." },
  { s: "bangla", q: "'Anandamath' is a novel by which writer?", opts: ["Rabindranath Tagore", "Bankim Chandra Chattopadhyay", "Sharatchandra Chattopadhyay", "Michael Madhusudan Dutt"], c: 1, e: "'Anandamath' by Bankim Chandra Chattopadhyay (1882) contains the song 'Vande Mataram'." },
  { s: "bangla", q: "Who is credited with the first Bengali translation of the Ramayana?", opts: ["Krittibas Ojha", "Kashiram Das", "Maladhar Basu", "Bharatchandra Ray"], c: 0, e: "Krittibas Ojha's 15th-century Bengali rendition of the Ramayana is considered the earliest major translation." },
  { s: "bangla", q: "'Pather Panchali' was written by which author?", opts: ["Tarashankar Bandyopadhyay", "Manik Bandyopadhyay", "Bibhutibhushan Bandyopadhyay", "Satyajit Ray"], c: 2, e: "Bibhutibhushan Bandyopadhyay wrote 'Pather Panchali' (1929), later adapted into Satyajit Ray's acclaimed film." },
  // English Grammar
  { s: "english", q: "Choose the grammatically correct sentence.", opts: ["She don't like coffee.", "She doesn't likes coffee.", "She doesn't like coffee.", "She not like coffee."], c: 2, e: "With third-person singular subjects, the auxiliary 'doesn't' is used with the base form of the verb: 'doesn't like'." },
  { s: "english", q: "Choose the correct synonym of 'Ubiquitous'.", opts: ["Rare", "Omnipresent", "Hidden", "Temporary"], c: 1, e: "'Ubiquitous' means present, appearing, or found everywhere — synonymous with 'omnipresent'." },
  { s: "english", q: "Identify the part of speech of the underlined word: 'She sang beautifully.'", opts: ["Adjective", "Noun", "Adverb", "Preposition"], c: 2, e: "'Beautifully' modifies the verb 'sang', describing how the action was done — making it an adverb." },
  { s: "english", q: "Choose the correct passive voice of 'He wrote a letter.'", opts: ["A letter writes him.", "A letter was written by him.", "A letter is written by him.", "A letter has written him."], c: 1, e: "Past simple active ('wrote') converts to past simple passive: 'was/were + past participle' → 'A letter was written by him.'" },
  { s: "english", q: "Choose the antonym of 'Benevolent'.", opts: ["Generous", "Kind", "Malevolent", "Charitable"], c: 2, e: "'Benevolent' means well-meaning and kindly; its direct opposite is 'malevolent' (having harmful intent)." },
  { s: "english", q: "Choose the correct preposition: 'He is good ___ mathematics.'", opts: ["in", "at", "on", "with"], c: 1, e: "The idiomatic preposition pairing is 'good at' a subject or skill." },
  { s: "english", q: "Identify the correct plural form of 'Phenomenon'.", opts: ["Phenomenons", "Phenomena", "Phenomenas", "Phenomenoms"], c: 1, e: "'Phenomenon' is a Greek-origin noun whose irregular plural is 'phenomena'." },
  { s: "english", q: "Choose the correctly formed Type 2 conditional sentence.", opts: ["If I am rich, I will travel.", "If I was rich, I will travel.", "If I were rich, I would travel.", "If I will be rich, I would travel."], c: 2, e: "Type 2 conditionals use 'If + past simple (were for all subjects), would + base verb' to describe hypothetical present situations." },
  { s: "english", q: "Identify the figure of speech in: 'The wind whispered through the trees.'", opts: ["Simile", "Metaphor", "Personification", "Hyperbole"], c: 2, e: "Giving the wind a human ability ('whispered') is an example of personification." },
  { s: "english", q: "Choose the correctly spelled word.", opts: ["Recieve", "Receive", "Receeve", "Receve"], c: 1, e: "The correct spelling follows 'i before e except after c' — 'receive' has 'c' before, so 'ei' is used." },
  // Bangladesh Affairs
  { s: "bdaffairs", q: "Bangladesh achieved independence in which year?", opts: ["1969", "1970", "1971", "1972"], c: 2, e: "Bangladesh became independent on 16 December 1971, following the Liberation War." },
  { s: "bdaffairs", q: "Who is regarded as the 'Father of the Nation' of Bangladesh?", opts: ["Tajuddin Ahmad", "Bangabandhu Sheikh Mujibur Rahman", "Ziaur Rahman", "A. K. Fazlul Huq"], c: 1, e: "Bangabandhu Sheikh Mujibur Rahman is officially recognized as the Father of the Nation of Bangladesh." },
  { s: "bdaffairs", q: "Approximately how long did Bangladesh's Liberation War last?", opts: ["3 months", "6 months", "9 months", "12 months"], c: 2, e: "The Liberation War lasted roughly nine months, from 26 March to 16 December 1971." },
  { s: "bdaffairs", q: "Bangladesh's maritime boundary dispute with Myanmar was resolved by which tribunal?", opts: ["ICJ", "ITLOS", "PCA", "UNSC"], c: 1, e: "The International Tribunal for the Law of the Sea (ITLOS) settled the Bangladesh-Myanmar maritime boundary in 2012." },
  { s: "bdaffairs", q: "What is the national flower of Bangladesh?", opts: ["Rose", "Shapla (Water Lily)", "Marigold", "Jasmine"], c: 1, e: "Shapla, the white water lily, is the national flower of Bangladesh and appears on the national emblem." },
  { s: "bdaffairs", q: "In which year was the Constitution of Bangladesh adopted?", opts: ["1971", "1972", "1973", "1975"], c: 1, e: "The Constitution of Bangladesh was adopted on 4 November 1972 and came into effect on 16 December 1972." },
  { s: "bdaffairs", q: "Who designed the national flag of Bangladesh?", opts: ["Kamrul Hassan", "Zainul Abedin", "Quamrul Hassan Manik", "Shilpacharya Zainul"], c: 0, e: "Artist Kamrul Hassan finalized the design of the national flag of Bangladesh in its present form." },
  { s: "bdaffairs", q: "The Sundarbans mangrove forest is shared between Bangladesh and which country?", opts: ["Myanmar", "Nepal", "India", "Bhutan"], c: 2, e: "The Sundarbans spans the delta region shared between Bangladesh and the Indian state of West Bengal." },
  { s: "bdaffairs", q: "Bangladesh's maritime boundary case with India was settled at which forum?", opts: ["ITLOS", "Permanent Court of Arbitration (PCA)", "ICJ", "WTO"], c: 1, e: "The Bangladesh-India maritime boundary arbitration (2014) was resolved by the Permanent Court of Arbitration at The Hague." },
  { s: "bdaffairs", q: "Which institution officially endorsed Bangladesh's graduation from Least Developed Country (LDC) status?", opts: ["World Bank", "IMF", "United Nations", "ASEAN"], c: 2, e: "The United Nations approved Bangladesh's graduation from LDC status following its 2018 and 2021 reviews." },
];

// Deterministic per-question time so re-renders don't shuffle values
export const questions: RawQuestion[] = raw.map((q, i) => ({
  id: i + 1,
  subject: q.s,
  text: q.q,
  options: q.opts,
  correct: q.c,
  explanation: q.e,
  timeSpent: 20 + ((i * 7) % 60),
}));
