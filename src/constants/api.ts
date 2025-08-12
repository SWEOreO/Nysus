export const API_CONSTANTS = {
  // Storage buckets
  STORAGE: {
    PROFILE_PHOTOS: "profile-photos",
    EVENT_COVERS: "event-covers",
    PROJECTS: "projects",
    MOODBOARD: "moodboard",
    IMAGES: "images",
  },

  // File limits
  FILE: {
    MAX_SIZE: 5 * 1024 * 1024, // 5MB
    IMAGE: {
      MAX_WIDTH: 1920,
      MAX_HEIGHT: 1080,
    },
  },

  // Allowed file types
  ALLOWED_TYPES: {
    IMAGES: ["image/jpeg", "image/png", "image/gif", "image/webp"],
  },

  // Cache control
  CACHE: {
    DEFAULT: "3600",
  },

  // Cookie settings
  COOKIES: {
    ONBOARDING_STATUS: {
      name: "onboarding_status",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    },
  },
};
