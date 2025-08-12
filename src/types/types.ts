import { ReactNode } from "react";
import { Database } from "./supabase";

export type NavigationNames =
  | "Events"
  | "Messages"
  | "Tasks"
  | "Moodboards"
  | "Ticketing"
  | "Team Settings"
  | "Profile"
  | "Pay";

export interface PinType {
  id: string;
  moodboard_id: string;
  url: string;
  width?: number;
  height?: number;
  file_key?: string;
  original_name?: string;
  type?: string;
  created_at?: string;
}

export interface MessageType {
  message: string;
  time: Date | string;
  from?: string;
  to?: string;
}

export type UserPreviewType = {
  name: string;
  nickname?: string;
  email: string;
  color: string;
};

export type UserType = UserPreviewType & {
  id: string;
};

export type CommentType = {
  user: UserType;
  message: string;
  date: Date | string;
};

export type MoodBoardState = {
  boardTitle: string;
  boardDesc: string;
  pins: PinType[];
  comments: CommentType[];
};

export type Media = {
  name?: string;
  src?: string;
};

export type Page = {
  title: string;
  boardDesc: string;
  page: any;
  subPages: Page[];
  id: string;
  comments: CommentType[];
};

export type Project = {
  pages: Page[];
  mediaList: Media[];
  moodBoardsList: MoodBoardState[];
};

export interface UseExpenseType {
  lineItem: string;
  setLineItem: (s: string) => void;
  isExpense: boolean;
  category?: string;
  expense?: number;
  toWhom: string;
  date: string;
  notes: string;
  reset: () => void;

  toggleExpense: () => void;
  setCategory: (s: string) => void;
  setExpense: (num: number) => void;
  setToWhom: (s: string) => void;
  setDate: (s: string) => void;
  setNotes: (s: string) => void;
}

export type EditorUser = {
  clientId: string;
  name: string;
  color: string;
  initials?: string;
};

export interface SectionLinkType {
  title: string;
  url?: string;
  icon?: React.ReactNode;
}

export interface expenseFormState {
  lineItem: string;
  isExpense: boolean;
  category?: string;
  expense: number | undefined; // this is the amount
  toWhom: string;
  date: string;
  notes: string;
  id: string;
}

export type expenseType = expenseFormState & {
  expense: number;
};

export const Priority = {
  NO_PRIORITY: "no_priority",
  URGENT: "urgent",
  HIGH: "high",
  LOW: "low",
  MEDIUM: "medium",
};

export const Status = {
  BACKLOG: "backlog",
  TODO: "todo",
  IN_PROGRESS: "in_progress",
  DONE: "done",
  CANCELED: "canceled",
};

export type Issue = {
  priority: string;
  id: string | undefined;
  title: string;
  description: string;
  status: string;
  createdAt?: Date;
  assignee?: string;
};

export type Label = {
  id: string;
  name: string;
  color: string;
};

export const DEFAULT_LABLES: Array<Label> = [
  { id: "1", name: "Bug", color: "#eb5757" },
  { id: "2", name: "Feature", color: "#bb87fc" },
  { id: "3", name: "Improvement", color: "#4ea7fc" },
];

export type GoogleAuthType = {
  authenticated: boolean;

  emailModifyEnabled: boolean;

  user: {
    email: string;
    email_verified: boolean;
    family_name: string;
    given_name: string;
    hd: string;
    name: string;
    picture: string;
    sub: string;
  };
};

export type Investor = {
  First: string;
  Last: string;
  Firm: string;
  Email: string;
  LinkedIn: string;
  Title: string;
  City: string;
  State: string;
  [key: string]: string; // Allows for additional properties
};

export type InvestorsData = {
  investors: Investor[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  recipients?: EmaiLog[];
  emailedCount?: number;
  hotCount?: number;
};

export type EmaiLog = {
  bounced_email: string | null;
  created_at: string; // ISO 8601 format
  google_id: string;
  id: number;
  message_id: string;
  recipient_email: string;
  replied: string; // ISO 8601 format
  sent_at: string; // ISO 8601 format
  subject: string;
};

export type EventLink = {
  id: string;
  url: string;
  imgUrl?: string;
  description?: string;
  title?: string;
};

export type EventPreview = {
  id: string;
  title: string;
  description: string;
  date: Date | null;
  budget: string;
  completed?: boolean;
  documents?: EventLink[]; // Array of document URLs or identifiers
  notes?: Note[]; // Array of notes
  files?: string[]; // Array of file URLs or identifiers
  links?: EventLink[];
  expenses: expenseFormState[];
  cover_photo_url?: string | null;
};

export type Note = Database["public"]["Tables"]["event_plan_notes"]["Row"];

export type Elements =
  | "a"
  | "abbr"
  | "address"
  | "area"
  | "article"
  | "aside"
  | "audio"
  | "b"
  | "base"
  | "bdi"
  | "bdo"
  | "big"
  | "blockquote"
  | "body"
  | "br"
  | "button"
  | "canvas"
  | "caption"
  | "cite"
  | "code"
  | "col"
  | "colgroup"
  | "data"
  | "datalist"
  | "dd"
  | "del"
  | "details"
  | "dfn"
  | "dialog"
  | "div"
  | "dl"
  | "dt"
  | "em"
  | "embed"
  | "fieldset"
  | "figcaption"
  | "figure"
  | "footer"
  | "form"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "header"
  | "hgroup"
  | "hr"
  | "html"
  | "i"
  | "iframe"
  | "img"
  | "input"
  | "ins"
  | "kbd"
  | "keygen"
  | "label"
  | "legend"
  | "li"
  | "link"
  | "main"
  | "map"
  | "mark"
  | "menu"
  | "menuitem"
  | "meta"
  | "meter"
  | "nav"
  | "noscript"
  | "object"
  | "ol"
  | "optgroup"
  | "option"
  | "output"
  | "p"
  | "param"
  | "picture"
  | "pre"
  | "progress"
  | "q"
  | "rp"
  | "rt"
  | "ruby"
  | "s"
  | "samp"
  | "script"
  | "section"
  | "select"
  | "small"
  | "source"
  | "span"
  | "strong"
  | "style"
  | "sub"
  | "summary"
  | "sup"
  | "table"
  | "tbody"
  | "td"
  | "textarea"
  | "tfoot"
  | "th"
  | "thead"
  | "time"
  | "tr"
  | "track"
  | "u"
  | "ul"
  | "use"
  | "var"
  | "video"
  | "wbr"
  | "circle"
  | "clipPath"
  | "defs"
  | "ellipse"
  | "foreignObject"
  | "g"
  | "image"
  | "line"
  | "linearGradient"
  | "marker"
  | "mask"
  | "path"
  | "pattern"
  | "polygon"
  | "polyline"
  | "radialGradient"
  | "rect"
  | "stop"
  | "svg"
  | "text"
  | "tspan";

type GeneralLink = {
  title: string;
  link?: string;
  image?: string;
  instagram?: string;
};

export interface EventType {
  title: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  image_url: string;
  ticket_price: string;
  artist_name: string;
  artist_instagram?: string;
  artist_spotify?: string;
  artist_soundcloud?: string;
  artist_youtube?: string;
  stripe_link: string | null;
  url_slug: string;
  line_up?: GeneralLink[];
  sounds?: GeneralLink[];
  venue_location?: string;
  sales_ended?: boolean;
  ticket_sale_notes?: boolean;
  end_date?: string;
  age_warning?: string;
  currency: string;
  is_visible?: boolean;
}

export type Chat = Database["public"]["Tables"]["chats"]["Row"] & {
  users: ChatUser[];
  lastMessage?: string;
};
export type ChatUser = {
  id: string;
  email: string | null;
};
export type Message = Database["public"]["Tables"]["messages"]["Row"];
export type User = Database["public"]["Tables"]["users"]["Row"];

export type PropsWithChildren<P = unknown> = P & { children?: ReactNode };

export type Team = {
  id: string;
  name: string;
  tier?: string;
  member_count?: number;
};

export type TeammatesType = {
  email: any;
  role: any;
  isRegistered: boolean;
  display_name: any;
};

export type Bucket = {
  id: string;
  name: string;
  owner: string;
  created_at: string;
  updated_at: string;
};

export type MediaFile = {
  url: string;
  name: string;
  bucket_id: string;
  owner: string;
  id: string;
  updated_at: string;
  created_at: string;
  last_accessed_at: string;
  metadata: Record<string, any>;
  buckets: Bucket;
};

export type MoodBoardType = {
  id: string;
  title: string;
  description?: string;
  pins: PinType[];
  comments?: CommentType[];
  userId: string;
  teamId?: string;
  isPublic?: boolean;
};

export type EPKType = {
  type: "artist" | "event_producer" | "contractor" | "vendor";
  name: string;
  description: string;
  profileImage: string | null;
  bannerImage: string | null;
  colorHex: string;
  socialLinks: {
    instagram: string;
    twitter: string;
    facebook: string;
    website: string;
    spotify?: string;
    soundcloud?: string;
    youtube?: string;
    appleMusic?: string;
  };
  streamingStats?: {
    youtube: number;
    spotify: number;
    appleMusic: number;
    soundcloud: number;
  };
  pastEvents?: {
    title: string;
    date: string;
    venue: string;
    imageUrl?: string;
  }[];
  services?: {
    name: string;
    description: string;
    rate?: string;
  }[];
  products?: {
    name: string;
    description: string;
    imageUrl?: string;
  }[];
  mediaImages: string[];
  testimonials?: {
    quote: string;
    author: string;
    company?: string;
  }[];
  contactInfo?: {
    email: string;
    phone?: string;
    location?: string;
  };
};
