export type Author = {
  name: string;
  tag: string | null;
  admin: boolean;
  color: string;
};

export type Outlet = {
  name: string;
  domain: string;
  color: string;
  icon: string;
};

export type Commenter = { name: string; color: string };

export type CommentItem = { name: string; color: string; text: string };

export type CommunityPost = {
  kind: "community";
  id: string;
  author: Author;
  caption: string;
  isFresh: boolean;
  media: { color: string; icon: string } | null;
  likes: number;
  comments: number;
  views: number;
  timeLabel: string;
  commentPreview: CommentItem[];
  totalComments: number;
};

export type NewsPost = {
  kind: "news";
  id: string;
  outlet: Outlet;
  headline: string;
  blurb: string;
  isBreaking: boolean;
  likes: number;
  comments: number;
  views: number;
  timeLabel: string;
  commentPreview: CommentItem[];
  totalComments: number;
};

export type FeedItem = CommunityPost | NewsPost;

export type Subject = {
  key: string;
  name: string;
  icon: string;
  color: string;
  tint: string;
};

export type RawQuestion = {
  id: number;
  subject: string;
  text: string;
  options: string[];
  correct: number;
  explanation: string;
  timeSpent: number;
};

export type AnswerMap = Record<number, number | null>;

export type SubjectStat = {
  right: number;
  wrong: number;
  unanswered: number;
  marks: number;
  time: number;
  total: number;
};

export type ResultPayload = {
  participants: number;
  userPosition: number;
  totalMarks: number;
  totalRight: number;
  totalWrong: number;
  totalUnanswered: number;
  subjectStats: Record<string, SubjectStat>;
  timeStats: { correct: number; wrong: number; unanswered: number };
};
