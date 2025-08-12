import { MessageType, UserPreviewType } from "@/types";
import { ToastOptions } from "react-toastify";

export const titlePlaceholder = "Title Here";
export const descPlaceholder = "Description Here";
export const isDevEnv = !!process && process.env.NODE_ENV === "development";
export const { clientId, clientSecret, apiUrl, defaultLimit } = {
  clientId: process.env.NEXT_PUBLIC_GOOGLE_ID ?? "",
  clientSecret: process.env.GOOGLE_SECRET ?? "",
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "",
  defaultLimit: 250,
};

const apiLimit = 1000;

export const buttonFontSize = 18;

export const toastSettings: ToastOptions = {
  position: "bottom-right",
  autoClose: 5000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  type: "success",
};

export const redirectUri = `${process.env.NEXT_PUBLIC_SITE_URL}/signin`;

export const trigger = "@";

export const typeFormLink = "/waitlist";
export const demoLink = "/app";

const makeImageSrc = (text = "") => `/images/${text}`;
export const publicImages = {
  logo: makeImageSrc("logo.png"),
  logoDark: makeImageSrc("logo-dark.png"),
  iconWhite: makeImageSrc("nysus icon white.png"),
  iconDark: makeImageSrc("nysus icon dark.png"),
  background: makeImageSrc("premiere.jpeg"),
  squad: makeImageSrc("squad.jpeg"),
  wavy: makeImageSrc("wavy.jpeg"),
  disco: makeImageSrc("disco.jpeg"),
  onboarding: makeImageSrc("onboarding.png"),
  osaka: makeImageSrc("innovation.png"),
};

export const info: Record<string, UserPreviewType> = {
  "1234": {
    name: "Anthony Will",
    nickname: "Tone",
    color: "#FF7222",
    email: "@",
  },
  "1235": {
    name: "Nina Rojo",
    color: "#FF22A7",
    email: "@",
  },
  "1236": {
    name: "Cali Fornia",
    email: "@",

    color: "#434BFA",
  },
  "1237": {
    name: "GucciManeLaFlare",
    email: "@",

    color: "#434BFA",
  },
  "1238": {
    name: "Rolling Loud Miami",
    color: "#434BFA",
    email: "@",
  },
  "1239": {
    name: "Carolyn Takahashi",
    color: "#AB22FF",
    email: "@",
  },
};

export const myId = "1234";

export const initialAllMessages: Record<string, MessageType[]> = {
  "1235": [
    {
      message:
        "Rapidiously actualize interoperable methodologies rather than best-of-breed leadership skills. ",
      time: new Date(1715116459108),
      from: "1235",
    },
    {
      message:
        "Seamessly architect error-free benefits without vertical e-business. Dramatically supply alternative content with intermandated products.",
      time: new Date(1715116459118),
      from: "1235",
    },

    {
      message:
        "Synergistically brand fully tested bandwidth and premier customer service. Seamlessly enhance too.",
      time: new Date(1715116459128),
      from: "1234",
      to: "1235",
    },

    {
      message:
        "lobally engage unique manufactured products vis-a-vis reliable catalysts for change. This could blow up fr fr and I cannot truly wait can you?",
      time: new Date(1715116459129),
      from: "1235",
    },
  ],

  "1236": [
    {
      message:
        "Rapidiously actualize interoperable methodologies rather than best-of-breed leadership skills. ",
      time: new Date(1715116459108),
      from: "1236",
    },
    {
      message:
        "Seamlessly architect error-free benefits without vertical e-business. Dramatically supply alternative content with intermandated products.",
      time: new Date(1715116459118),
      from: "1234",
      to: "1236",
    },

    {
      message:
        "Synergistically brand fully tested bandwidth and premier customer service. Seamlessly enhance too.",
      time: new Date(1715116459128),
      from: "1236",
    },

    {
      message:
        "Globally engage unique manufactured products vis-a-vis reliable catalysts for change. This could blow up fr fr and I cannot truly wait can you?",
      time: new Date(1715116459129),
      to: "1236",
    },
  ],

  "1237": [
    {
      message:
        "Rapidiously actualize interoperable methodologies rather than best-of-breed leadership skills. ",
      time: new Date(1715116459108),
      from: "1237",
    },
    {
      message:
        "Seamlessly architect error-free benefits without vertical e-business. Dramatically supply alternative content with intermandated products.",
      time: new Date(1715116459118),
      to: "1237",
    },

    {
      message:
        "Synergistically brand fully tested bandwidth and premier customer service. Seamlessly enhance too.",
      time: new Date(1715116459128),
      from: "1237",
    },

    {
      message: "BURR BURR BURRR?",
      time: new Date(1715116459129),
      from: "1237",
    },
  ],
  "1238": [],
};

export const initialEditorBlock: any = {
  // Sets attributes on DOM elements in the editor.
  defaultStyles: true,
  domAttributes: {
    // Adds a class to all `blockContainer` elements.
    block: {
      class: "hello-world-block",
    },
  },
  initialContent: [
    {
      type: "paragraph",
      content: "Welcome to this demo!",
    },
    {
      type: "paragraph",
      content: "You can see there's a border around each block",
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          text: "This is because there's a CSS rule using the ",
          styles: {},
        },
        {
          type: "text",
          text: "hello-world-block",
          styles: { code: true },
        },
        {
          type: "text",
          text: " class we added",
          styles: {},
        },
        {
          type: "text",
          text: "",
          styles: {},
        },
        {
          type: "text",
          text: " ",
          styles: {},
        },
        {
          type: "text",
          text: " ",
          styles: {},
        },
        {
          type: "text",
          text: "",
          styles: {},
        },
        {
          type: "text",
          text: "",
          styles: {},
        },
      ],
    },
    {
      type: "paragraph",
    },
  ],
};

export const userInfoKey = "userInfo";
export const accessTokenKey = "access_token";
export const refreshTokenKey = "refresh_token";
export const taskIdKey = "taskId";

export * from "./links";
