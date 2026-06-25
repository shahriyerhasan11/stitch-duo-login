import type { Author, CommentItem, Commenter, FeedItem, Outlet } from "@/types";

export const authors: Author[] = [
  { name: "Rafiq Karim", tag: "Tutor", admin: false, color: "#0891B2" },
  { name: "Bangoma Admin", tag: null, admin: true, color: "#1F1B16" },
  { name: "Nadia Ferdous", tag: "Top Scorer", admin: false, color: "#D97757" },
  { name: "Arif Mahmud", tag: null, admin: false, color: "#B58A3F" },
  { name: "Bangoma Admin", tag: null, admin: true, color: "#1F1B16" },
  { name: "Priya Lahiri", tag: "Mentor", admin: false, color: "#6D5BA3" },
];

export const captions: string[] = [
  "Today's <b>Weekly Exam</b> set is live — covers last 4 chapters of Pharmacology.",
  "New flashcard deck added for Bangladesh-India bilateral relations. 40 cards, viva-ready.",
  "Reminder: Dynamic Book auto-updates tonight with this week's corrections.",
  "Quick mnemonic for the VCDR vs VCCR distinction — saved me on mock viva.",
  "Tailored Exam now adjusts difficulty mid-test based on your last 10 answers.",
  "Compiled my notes on maritime boundary cases (ITLOS 2012, PCA 2014). Sharing for free.",
  "Office hours tomorrow 6PM — bring your toughest MCQs from this week.",
  "Platform update: review mode now shows time spent per question.",
];

export const mediaColors = ["#1a2e4a", "#f0f4f8", "#2b1a3d", "#16331f"];
export const mediaIcons = ["ti-dna", "ti-brain", "ti-flask", "ti-book"];

export const outlets: Outlet[] = [
  { name: "The Daily Star", domain: "thedailystar.net", color: "#13315C", icon: "ti-news" },
  { name: "Prothom Alo", domain: "prothomalo.com", color: "#0E7C3F", icon: "ti-news" },
  { name: "BBC Bangla", domain: "bbc.com/bengali", color: "#A8232B", icon: "ti-broadcast" },
  { name: "bdnews24", domain: "bdnews24.com", color: "#1F4E8C", icon: "ti-news" },
  { name: "Reuters", domain: "reuters.com", color: "#FF6A00", icon: "ti-world" },
];

export const newsHeadlines: string[] = [
  "BCS 46th written results expected to be published next month, official says",
  "Govt proposes new amendments to public service recruitment rules",
  "Dhaka-Delhi trade talks resume after months-long pause",
  "Education ministry rolls out updated syllabus for HSC 2027 batch",
  "Bangladesh Bank tightens monetary policy amid inflation concerns",
  "New circular issued on foreign cadre placement process",
];

export const newsBlurbs: string[] = [
  "The commission confirmed the timeline during a press briefing held earlier today, citing progress in the verification stage.",
  "Officials say the changes aim to streamline the examination process for upcoming recruitment cycles.",
  "Both sides expressed cautious optimism after the first round of discussions concluded in the capital.",
  "The revised curriculum will be implemented in phases starting from the next academic session.",
];

export const commenters: Commenter[] = [
  { name: "Mehedi Hasan", color: "#0891B2" },
  { name: "Tasnim Reza", color: "#D97757" },
  { name: "Shovon Das", color: "#B58A3F" },
  { name: "Fariha Noor", color: "#6D5BA3" },
  { name: "Imran Kabir", color: "#4CA968" },
];

export const commentLines: string[] = [
  "This is really helpful, thank you for sharing!",
  "Was waiting for this update all week.",
  "Can someone confirm if this applies to the foreign cadre too?",
  "Saved. Going through this before my next mock test.",
  "Finally some clarity on this, appreciate it.",
  "Following this closely, hope they release more details soon.",
];

const randInt = (a: number, b: number) => Math.floor(Math.random() * (b - a + 1)) + a;

function buildCommentsPreview(): { items: CommentItem[]; total: number } {
  const n = randInt(0, 2);
  if (n === 0) return { items: [], total: 0 };
  const items: CommentItem[] = [];
  for (let i = 0; i < n; i++) {
    const c = commenters[randInt(0, commenters.length - 1)];
    items.push({
      name: c.name,
      color: c.color,
      text: commentLines[randInt(0, commentLines.length - 1)],
    });
  }
  return { items, total: randInt(n, n + 40) };
}

function timeLabel(minutesAgo: number) {
  return minutesAgo < 60 ? `${minutesAgo}m ago` : `${Math.floor(minutesAgo / 60)}h ago`;
}

let postCount = 0;

export function buildBatch(n: number): FeedItem[] {
  const out: FeedItem[] = [];
  for (let i = 0; i < n; i++) {
    postCount++;
    const isNews = Math.random() > 0.5;
    const id = `p-${postCount}-${Math.random().toString(36).slice(2, 7)}`;
    if (isNews) {
      const minutesAgo = postCount <= 4 ? randInt(10, 170) : randInt(10, 900);
      const o = outlets[randInt(0, outlets.length - 1)];
      const isBreaking = minutesAgo <= 180;
      const cp = buildCommentsPreview();
      out.push({
        kind: "news",
        id,
        outlet: o,
        headline: newsHeadlines[randInt(0, newsHeadlines.length - 1)],
        blurb: newsBlurbs[randInt(0, newsBlurbs.length - 1)],
        isBreaking,
        likes: randInt(20, 540),
        comments: randInt(0, 90),
        views: randInt(400, 9800),
        timeLabel: timeLabel(minutesAgo),
        commentPreview: cp.items,
        totalComments: cp.total,
      });
    } else {
      const minutesAgo = postCount <= 4 ? randInt(2, 55) : randInt(2, 720);
      const a = authors[randInt(0, authors.length - 1)];
      const isFresh = a.admin && minutesAgo <= 60;
      const hasMedia = Math.random() > 0.5;
      const mIdx = randInt(0, 3);
      const cp = buildCommentsPreview();
      out.push({
        kind: "community",
        id,
        author: a,
        caption: captions[randInt(0, captions.length - 1)],
        isFresh,
        media: hasMedia ? { color: mediaColors[mIdx], icon: mediaIcons[mIdx] } : null,
        likes: randInt(8, 320),
        comments: randInt(0, 60),
        views: randInt(120, 4800),
        timeLabel: timeLabel(minutesAgo),
        commentPreview: cp.items,
        totalComments: cp.total,
      });
    }
  }
  return out;
}

export function initialsOf(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
