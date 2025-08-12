import {
  GoogleAuthType,
  MessageType,
  PinType,
  UserPreviewType,
  UserType,
} from "@/types";
import { deleteCookie, getCookie, setCookie } from "cookies-next";
import crypto from "crypto";
import dayjs from "dayjs";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { info, userInfoKey } from "../constants";

export const makeMetaData = ({
  title,
  description,
  images,
}: {
  title?: string;
  description?: string;
  images?: any;
}): Metadata => ({
  title,
  description,
  openGraph: {
    type: "website",
    title,
    description,
  },
  twitter: {
    title,
    description,
    card: "summary_large_image",
    site: "@site",
    images,
  },
});

export const convertToRGBA = (color = "", opacity = 1) => {
  // Remove all whitespace and make the input lowercase
  color = color.replace(/\s/g, "").toLowerCase();

  if (color.startsWith("#")) {
    // HEX color
    // Convert hex to RGB
    let r = parseInt(color.slice(1, 3), 16);
    let g = parseInt(color.slice(3, 5), 16);
    let b = parseInt(color.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }
  if (color.startsWith("rgb")) {
    // Extract numbers from an RGB(A) string
    const numbers = color.match(/(\d+\.?\d*)/g)?.map(Number) ?? [];

    if (numbers.length === 3) {
      // RGB
      return `rgba(${numbers[0]}, ${numbers[1]}, ${numbers[2]}, ${opacity})`;
    } else if (numbers.length === 4) {
      // RGBA
      // Override the existing alpha with the new opacity
      return `rgba(${numbers[0]}, ${numbers[1]}, ${numbers[2]}, ${opacity})`;
    }
  }
  // it's an issue lets just throw transparent
  return "rgba(0,0,0,0)";
};

export const getInfo: (id: string) => UserPreviewType = (id: string) => {
  return info[id];
};

export const getInitials = (s: string) => {
  const splitWords = s.trim().split(" ");
  if (splitWords.length <= 1) {
    return splitWords[0]?.charAt(0) ?? "";
  }

  return `${splitWords[0]?.charAt(0)}${splitWords[splitWords.length - 1].charAt(
    0,
  )}`;
};

export function formatAMPM(date: Date) {
  return date.toLocaleString("en-US", { hour: "numeric", hour12: true });
}

export const getPreviewMessages = (history: Record<string, MessageType[]>) => {
  const keys = Object.keys(history);

  return keys.map((id) => {
    const currMessageHistory = history[id];
    const contactInfo: UserType = { ...getInfo(id), id };

    const message = currMessageHistory[currMessageHistory.length - 1];
    return { contactInfo, message };
  });
};

export const shortenText = (str: string, len = 50) => {
  if (str.length > len) {
    return str.substring(0, len) + "...";
  } else {
    return str;
  }
};

export const removeIndex = (arr: any[], i: any) =>
  arr.filter((_, index) => index !== i);

export const makePinObj = ({
  width = 0,
  height = 0,
  url = "",
  id,
}: {
  width?: number;
  height?: number;
  url?: string;
  id?: string;
}) => {
  return {
    id: id ?? new Date().toString(),
    moodboard_id: "",
    url,
    height,
    width,
    user: { username: "@thunderpowell" },
  } as PinType;
};

export const isBlobUrl = (s: string) => s.trim().startsWith("blob:");

export const imageToBase64 = (imgElement: any) => {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = imgElement.naturalWidth;
  canvas.height = imgElement.naturalHeight;

  ctx?.drawImage(imgElement, 0, 0);

  const dataURL = canvas.toDataURL("image/png");

  return dataURL;
};

// Debounce function
// ts 3.6x
export const debounce = <T extends Function>(cb: T, wait = 20) => {
  let h: string | number | NodeJS.Timeout | undefined;
  let callable = (...args: any) => {
    clearTimeout(h);
    h = setTimeout(() => cb(...args), wait);
  };
  return <T>(<any>callable);
};

export const formatUrl = (url: string): string => {
  if (!url) return "";
  return url.startsWith("http://") || url.startsWith("https://")
    ? url
    : `https://${url}`;
};

export let usdFormmatter = Intl.NumberFormat("GB", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumSignificantDigits: 3,
});

export const dateFormatter = (date: string) => {
  return dayjs(date)?.format("ddd, MMM D");
};

export function createRange<T>(
  length: number,
  initializer: (index: number) => T,
): T[] {
  return [...new Array(length)].map((_, index) => initializer(index));
}

export const uid = () => {
  // Try crypto.randomUUID() first
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  // Fallback to a simple implementation
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

export function dec2hex(dec: any) {
  return ("0" + dec.toString(16)).substring(-2);
}

export function generateCodeVerifier() {
  var array = new Uint32Array(56 / 2);
  window.crypto.getRandomValues(array);
  return Array.from(array, dec2hex).join("");
}

export const generateRandomBase64String = async (length = 24) =>
  crypto.randomBytes(length).toString("base64");

export const computeCodeChallengeFromVerifier = async (verifier: string) => {
  const hashedValue = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(verifier),
  );
  return Buffer.from(hashedValue).toString("base64url");
};

export const getUserInfoCookie = () => {
  const userInfo = getCookie(userInfoKey);
  let parsed;
  if (!userInfo) {
    return undefined;
  }
  try {
    parsed = JSON.parse(userInfo);
    return parsed;
  } catch (error) {
    return undefined;
  }
};

export const setUserCookie = (user: GoogleAuthType) => {
  setCookie(userInfoKey, JSON.stringify(user));
};

export const deleteUserCookie = () => {
  deleteCookie(userInfoKey);
};

export function replaceTags(
  content: string,
  replacements: { [key: string]: string },
): string {
  return content.replace(/(?<=^|\s)@(\w+)(?=\s|$|[^\w\s])/g, (match, tag) => {
    const lowerCaseTag = tag.toLowerCase();
    if (replacements[lowerCaseTag] !== undefined) {
      return replacements[lowerCaseTag];
    }
    return match;
  });
}

export const safeParseInt = (s?: string) => {
  const check = parseInt(s ?? "");
  if (isNaN(check)) {
    return undefined;
  }
  return check;
};

export const apiFetch = async (url: string, options?: any) => {
  const res = await fetch(url, options);

  if (res.status === 401) {
    redirect("/signin");
  }

  return res;
};

export const safeJsonParse = <T>(str?: string) => {
  try {
    const jsonValue: T = JSON.parse(str ?? "");

    return jsonValue;
  } catch {
    return undefined;
  }
};

export const isDateWithinLastWeek = (date: Date) => {
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

  return date >= oneWeekAgo;
};

export const truncate = (s: string | null | undefined = "", limit = 50) => {
  if (!s) return ""; // Return an empty string if s is null or undefined to prevent runtime error
  if (s.length <= limit) return s;
  return s.substring(0, limit - 3) + "...";
};

const translateMessage = async (text: string, targetLang: string) => {
  const apiKey = process.env.OPEN_AI_SECRET;
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: `Translate the following text to ${targetLang}.`,
        },
        { role: "user", content: text },
      ],
      max_tokens: 60,
    }),
  });
  const data = await response.json();
  return data.choices[0].message.content.trim();
};

export const isValidUrl = (s: string) => {
  var res = s.match(
    /(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/g,
  );
  return res !== null;
};

const imageExtenstions = [
  "ase",
  "art",
  "bmp",
  "blp",
  "cd5",
  "cit",
  "cpt",
  "cr2",
  "cut",
  "dds",
  "dib",
  "djvu",
  "egt",
  "exif",
  "gif",
  "gpl",
  "grf",
  "icns",
  "ico",
  "iff",
  "jng",
  "jpeg",
  "jpg",
  "jfif",
  "jp2",
  "jps",
  "lbm",
  "max",
  "miff",
  "mng",
  "msp",
  "nef",
  "nitf",
  "ota",
  "pbm",
  "pc1",
  "pc2",
  "pc3",
  "pcf",
  "pcx",
  "pdn",
  "pgm",
  "PI1",
  "PI2",
  "PI3",
  "pict",
  "pct",
  "pnm",
  "pns",
  "ppm",
  "psb",
  "psd",
  "pdd",
  "psp",
  "px",
  "pxm",
  "pxr",
  "qfx",
  "raw",
  "rle",
  "sct",
  "sgi",
  "rgb",
  "int",
  "bw",
  "tga",
  "tiff",
  "tif",
  "vtf",
  "xbm",
  "xcf",
  "xpm",
  "3dv",
  "amf",
  "ai",
  "awg",
  "cgm",
  "cdr",
  "cmx",
  "dxf",
  "e2d",
  "egt",
  "eps",
  "fs",
  "gbr",
  "odg",
  "svg",
  "stl",
  "vrml",
  "x3d",
  "sxd",
  "v2d",
  "vnd",
  "wmf",
  "emf",
  "art",
  "xar",
  "png",
  "webp",
  "jxr",
  "hdp",
  "wdp",
  "cur",
  "ecw",
  "iff",
  "lbm",
  "liff",
  "nrrd",
  "pam",
  "pcx",
  "pgf",
  "sgi",
  "rgb",
  "rgba",
  "bw",
  "int",
  "inta",
  "sid",
  "ras",
  "sun",
  "tga",
  "heic",
  "heif",
];

const extensions = new Set(imageExtenstions);

export const isImage = (s: string) => {
  const ext = s.split(".").pop()?.toLowerCase();
  return ext ? extensions.has(ext) : false;
};

export const baseUrl =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://nysus.app";
