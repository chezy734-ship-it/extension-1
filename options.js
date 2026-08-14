"use strict";
(() => {
  // ../../packages/shared/src/constants.ts
  var DEFAULT_PORT = 9797;
  var PORT_RANGE = Object.freeze(
    Array.from({ length: 10 }, (_, i) => DEFAULT_PORT + i)
  );
  var PAIRING_CODE_TTL_MS = 5 * 60 * 1e3;
  var LOCAL_HOSTS = Object.freeze([
    "127.0.0.1",
    "localhost"
  ]);
  var YOUTUBE_ORIGINS = Object.freeze([
    "https://www.youtube.com",
    "https://m.youtube.com"
  ]);

  // ../../packages/shared/src/errors.ts
  var ERRORS = {
    E_UNKNOWN: {
      he: "\u05D0\u05D9\u05E8\u05E2\u05D4 \u05E9\u05D2\u05D9\u05D0\u05D4 \u05DC\u05D0 \u05E6\u05E4\u05D5\u05D9\u05D4.",
      en: "An unexpected error occurred.",
      hintHe: "\u05E0\u05E1\u05D4 \u05E9\u05D5\u05D1, \u05D5\u05D0\u05DD \u05D4\u05D1\u05E2\u05D9\u05D4 \u05D7\u05D5\u05D6\u05E8\u05EA \u05E4\u05EA\u05D7 \u05D0\u05EA \u05DE\u05E1\u05DA \u05D0\u05D1\u05D7\u05D5\u05DF \u05D4\u05E8\u05E9\u05EA."
    },
    E_BAD_REQUEST: {
      he: "\u05D4\u05D1\u05E7\u05E9\u05D4 \u05D0\u05D9\u05E0\u05D4 \u05EA\u05E7\u05D9\u05E0\u05D4.",
      en: "The request was invalid."
    },
    E_UNPAIRED: {
      he: "\u05D4\u05EA\u05D5\u05E1\u05E3 \u05E2\u05D3\u05D9\u05D9\u05DF \u05DC\u05D0 \u05D7\u05D5\u05D1\u05E8 \u05DC\u05EA\u05D5\u05DB\u05E0\u05D4.",
      en: "The extension is not paired with the app yet.",
      hintHe: "\u05E4\u05EA\u05D7 \u05D0\u05EA \u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D4\u05EA\u05D5\u05E1\u05E3 \u05D5\u05D4\u05D6\u05DF \u05D0\u05EA \u05E7\u05D5\u05D3 \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D4\u05DE\u05D5\u05E6\u05D2 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D4."
    },
    E_INVALID_TOKEN: {
      he: "\u05D0\u05E1\u05D9\u05DE\u05D5\u05DF \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D0\u05D9\u05E0\u05D5 \u05EA\u05E7\u05E3.",
      en: "The pairing token is invalid.",
      hintHe: "\u05D1\u05E6\u05E2 \u05D7\u05D9\u05D1\u05D5\u05E8 \u05DE\u05D7\u05D3\u05E9 \u05DE\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D4\u05EA\u05D5\u05E1\u05E3."
    },
    E_FORBIDDEN_ORIGIN: {
      he: "\u05D4\u05D1\u05E7\u05E9\u05D4 \u05D4\u05D2\u05D9\u05E2\u05D4 \u05DE\u05DE\u05E7\u05D5\u05E8 \u05E9\u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05E8\u05E9\u05D4.",
      en: "The request came from a forbidden origin."
    },
    E_INVALID_PAIRING_CODE: {
      he: "\u05E7\u05D5\u05D3 \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05E9\u05D2\u05D5\u05D9.",
      en: "The pairing code is incorrect.",
      hintHe: "\u05D5\u05D3\u05D0 \u05E9\u05D4\u05E7\u05D5\u05D3 \u05EA\u05D5\u05D0\u05DD \u05DC\u05E7\u05D5\u05D3 \u05D4\u05DE\u05D5\u05E6\u05D2 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D4."
    },
    E_PAIRING_EXPIRED: {
      he: "\u05E7\u05D5\u05D3 \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05E4\u05D2 \u05EA\u05D5\u05E7\u05E3.",
      en: "The pairing code has expired.",
      hintHe: "\u05D4\u05E4\u05E7 \u05E7\u05D5\u05D3 \u05D7\u05D3\u05E9 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D4 \u05D5\u05E0\u05E1\u05D4 \u05E9\u05D5\u05D1."
    },
    E_PROTOCOL_INCOMPATIBLE: {
      he: "\u05D2\u05E8\u05E1\u05EA \u05D4\u05EA\u05D5\u05E1\u05E3 \u05D0\u05D9\u05E0\u05D4 \u05EA\u05D5\u05D0\u05DE\u05EA \u05DC\u05D2\u05E8\u05E1\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D4.",
      en: "The extension version is not compatible with the app.",
      hintHe: "\u05E2\u05D3\u05DB\u05DF \u05D0\u05EA \u05D4\u05EA\u05D5\u05E1\u05E3 \u05D0\u05D5 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D4 \u05DC\u05D2\u05E8\u05E1\u05D4 \u05EA\u05D5\u05D0\u05DE\u05EA."
    },
    E_INVALID_URL: {
      he: "\u05D4\u05DB\u05EA\u05D5\u05D1\u05EA \u05D0\u05D9\u05E0\u05D4 \u05EA\u05E7\u05D9\u05E0\u05D4.",
      en: "The URL is invalid."
    },
    E_UNSUPPORTED_SOURCE: {
      he: "\u05D4\u05DE\u05E7\u05D5\u05E8 \u05D0\u05D9\u05E0\u05D5 \u05E0\u05EA\u05DE\u05DA.",
      en: "This source is not supported."
    },
    E_NOT_DIRECT_MEDIA: {
      he: "\u05D4\u05DB\u05EA\u05D5\u05D1\u05EA \u05D0\u05D9\u05E0\u05D4 \u05E7\u05D5\u05D1\u05E5 \u05DE\u05D3\u05D9\u05D4 \u05D9\u05E9\u05D9\u05E8.",
      en: "The URL is not a direct media file.",
      hintHe: "SaveBridge \u05DE\u05D5\u05E8\u05D9\u05D3 \u05E7\u05D9\u05E9\u05D5\u05E8\u05D9 \u05DE\u05D3\u05D9\u05D4 \u05D9\u05E9\u05D9\u05E8\u05D9\u05DD \u05D1\u05DC\u05D1\u05D3 \u05D5\u05D0\u05D9\u05E0\u05D5 \u05DE\u05D7\u05DC\u05E5 \u05D6\u05E8\u05DE\u05D9\u05DD \u05DE\u05D5\u05D2\u05E0\u05D9\u05DD. \u05E8\u05D0\u05D4 \u05D0\u05EA \u05D4\u05EA\u05D9\u05E2\u05D5\u05D3 \u05DC\u05E4\u05E8\u05D8\u05D9\u05DD."
    },
    E_AUTHORIZATION_REQUIRED: {
      he: "\u05E0\u05D3\u05E8\u05E9 \u05D0\u05D9\u05E9\u05D5\u05E8 \u05E9\u05D9\u05DE\u05D5\u05E9 \u05DE\u05D5\u05E8\u05E9\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D5\u05E8\u05D3\u05D4.",
      en: "Authorized-use confirmation is required before downloading."
    },
    E_JOB_NOT_FOUND: {
      he: "\u05D4\u05D4\u05D5\u05E8\u05D3\u05D4 \u05D4\u05DE\u05D1\u05D5\u05E7\u05E9\u05EA \u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D4.",
      en: "The requested download was not found."
    },
    E_CONCURRENCY_LIMIT: {
      he: "\u05D4\u05D2\u05E2\u05EA \u05DC\u05DE\u05E1\u05E4\u05E8 \u05D4\u05DE\u05E8\u05D1\u05D9 \u05E9\u05DC \u05D4\u05D5\u05E8\u05D3\u05D5\u05EA \u05D1\u05DE\u05E7\u05D1\u05D9\u05DC.",
      en: "The maximum number of concurrent downloads was reached.",
      hintHe: "\u05D4\u05D4\u05D5\u05E8\u05D3\u05D4 \u05EA\u05DE\u05EA\u05D9\u05DF \u05D1\u05EA\u05D5\u05E8 \u05E2\u05D3 \u05E9\u05EA\u05EA\u05E4\u05E0\u05D4 \u05D4\u05D5\u05E8\u05D3\u05D4 \u05E4\u05E2\u05D9\u05DC\u05D4."
    },
    E_DOWNLOAD_FAILED: {
      he: "\u05D4\u05D4\u05D5\u05E8\u05D3\u05D4 \u05E0\u05DB\u05E9\u05DC\u05D4.",
      en: "The download failed.",
      hintHe: "\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05DC\u05E8\u05E9\u05EA \u05D5\u05E0\u05E1\u05D4 \u05E9\u05D5\u05D1."
    },
    E_NETWORK: {
      he: "\u05D1\u05E2\u05D9\u05D9\u05EA \u05E8\u05E9\u05EA \u05DE\u05E0\u05E2\u05D4 \u05D0\u05EA \u05D4\u05D4\u05D5\u05E8\u05D3\u05D4.",
      en: "A network problem prevented the download.",
      hintHe: "\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D7\u05D9\u05D1\u05D5\u05E8 \u05D4\u05D0\u05D9\u05E0\u05D8\u05E8\u05E0\u05D8 \u05D5\u05E4\u05EA\u05D7 \u05D0\u05EA \u05DE\u05E1\u05DA \u05D0\u05D1\u05D7\u05D5\u05DF \u05D4\u05E8\u05E9\u05EA."
    },
    E_DNS: {
      he: "\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E4\u05E2\u05E0\u05D7 \u05D0\u05EA \u05DB\u05EA\u05D5\u05D1\u05EA \u05D4\u05E9\u05E8\u05EA (DNS).",
      en: "Could not resolve the server address (DNS).",
      hintHe: "\u05D9\u05D9\u05EA\u05DB\u05DF \u05E9\u05D4\u05E8\u05E9\u05EA \u05D7\u05D5\u05E1\u05DE\u05EA DNS. \u05E8\u05D0\u05D4 \u05D0\u05EA \u05DE\u05D3\u05E8\u05D9\u05DA \u05E4\u05EA\u05E8\u05D5\u05DF \u05EA\u05E7\u05DC\u05D5\u05EA \u05E1\u05D9\u05E0\u05D5\u05DF."
    },
    E_TLS: {
      he: "\u05D0\u05D9\u05E8\u05E2\u05D4 \u05D1\u05E2\u05D9\u05D9\u05EA \u05D0\u05D1\u05D8\u05D7\u05D4 \u05D1\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D4\u05DE\u05D5\u05E6\u05E4\u05DF (TLS).",
      en: "A secure-connection (TLS) problem occurred.",
      hintHe: "\u05D9\u05D9\u05EA\u05DB\u05DF \u05E9\u05DE\u05D5\u05EA\u05E7\u05DF \u05D0\u05D9\u05E9\u05D5\u05E8 \u05D9\u05D9\u05E8\u05D5\u05D8 \u05D1\u05E8\u05E9\u05EA. \u05E8\u05D0\u05D4 \u05D0\u05EA \u05DE\u05D3\u05E8\u05D9\u05DA \u05E4\u05EA\u05E8\u05D5\u05DF \u05EA\u05E7\u05DC\u05D5\u05EA \u05E1\u05D9\u05E0\u05D5\u05DF."
    },
    E_PROXY: {
      he: "\u05D1\u05E2\u05D9\u05D9\u05EA \u05E4\u05E8\u05D5\u05E7\u05E1\u05D9 \u05DE\u05E0\u05E2\u05D4 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8.",
      en: "A proxy problem prevented the connection.",
      hintHe: "\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D4\u05E4\u05E8\u05D5\u05E7\u05E1\u05D9 \u05E9\u05DC \u05D4\u05DE\u05E2\u05E8\u05DB\u05EA \u05D0\u05D5 \u05E9\u05DC \u05D4\u05D0\u05E4\u05DC\u05D9\u05E7\u05E6\u05D9\u05D4."
    },
    E_DISK: {
      he: "\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E9\u05DE\u05D5\u05E8 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5 \u05DC\u05D3\u05D9\u05E1\u05E7.",
      en: "The file could not be saved to disk.",
      hintHe: "\u05D1\u05D3\u05D5\u05E7 \u05E9\u05D9\u05E9 \u05DE\u05E7\u05D5\u05DD \u05E4\u05E0\u05D5\u05D9 \u05D5\u05E9\u05D9\u05E9 \u05D4\u05E8\u05E9\u05D0\u05D5\u05EA \u05DB\u05EA\u05D9\u05D1\u05D4 \u05DC\u05EA\u05D9\u05E7\u05D9\u05D9\u05EA \u05D4\u05D4\u05D5\u05E8\u05D3\u05D5\u05EA."
    },
    E_CANCELLED: {
      he: "\u05D4\u05D4\u05D5\u05E8\u05D3\u05D4 \u05D1\u05D5\u05D8\u05DC\u05D4.",
      en: "The download was cancelled."
    },
    E_FFMPEG_MISSING: {
      he: "\u05E8\u05DB\u05D9\u05D1 \u05E2\u05D9\u05D1\u05D5\u05D3 \u05D4\u05DE\u05D3\u05D9\u05D4 (FFmpeg) \u05D7\u05E1\u05E8.",
      en: "The media-processing component (FFmpeg) is missing.",
      hintHe: "\u05D4\u05EA\u05E7\u05DF \u05D0\u05EA FFmpeg \u05D0\u05D5 \u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05D4\u05EA\u05E7\u05E0\u05D4 \u05D9\u05D3\u05E0\u05D9\u05EA \u05DB\u05E4\u05D9 \u05E9\u05DE\u05EA\u05D5\u05D0\u05E8 \u05D1\u05D0\u05D1\u05D7\u05D5\u05DF."
    },
    E_ENGINE_MISSING: {
      he: "\u05E8\u05DB\u05D9\u05D1 \u05D4\u05D4\u05D5\u05E8\u05D3\u05D4 (yt-dlp) \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05EA\u05E7\u05DF.",
      en: "The download engine (yt-dlp) is not installed.",
      hintHe: '\u05D4\u05E8\u05E5 "npm run setup:bin" \u05D0\u05D5 \u05D4\u05D5\u05E1\u05E3 \u05D0\u05EA yt-dlp \u05DC-PATH. \u05E8\u05D0\u05D4 \u05D0\u05EA \u05DE\u05E1\u05DA \u05D0\u05D1\u05D7\u05D5\u05DF \u05D4\u05E8\u05E9\u05EA.'
    },
    E_SERVER_NOT_RUNNING: {
      he: "\u05D4\u05EA\u05D5\u05E1\u05E3 \u05DE\u05EA\u05E2\u05D5\u05E8\u05E8 \u05DC\u05E8\u05D2\u05E2 - \u05E0\u05E1\u05D4 \u05E9\u05D5\u05D1.",
      en: "The extension is waking up - please try again.",
      hintHe: "\u05D0\u05DD \u05D6\u05D4 \u05E0\u05DE\u05E9\u05DA, \u05E8\u05E2\u05E0\u05DF \u05D0\u05EA \u05D4\u05D3\u05E3 \u05D5\u05E0\u05E1\u05D4 \u05E9\u05D5\u05D1."
    },
    E_SERVER_UNREACHABLE: {
      he: "\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05D4\u05D2\u05D9\u05E2 \u05DC\u05E9\u05E8\u05EA \u05D4\u05D4\u05D5\u05E8\u05D3\u05D5\u05EA \u05DB\u05E8\u05D2\u05E2.",
      en: "Could not reach the download server right now.",
      hintHe: "\u05D9\u05D9\u05EA\u05DB\u05DF \u05E9\u05D4\u05E9\u05E8\u05EA \u05E2\u05DE\u05D5\u05E1 \u05DC\u05E8\u05D2\u05E2 \u05D0\u05D5 \u05E9\u05D9\u05E9 \u05EA\u05E7\u05DC\u05EA \u05E8\u05E9\u05EA \u05D6\u05DE\u05E0\u05D9\u05EA - \u05E0\u05E1\u05D4 \u05E9\u05D5\u05D1 \u05D1\u05E2\u05D5\u05D3 \u05DB\u05DE\u05D4 \u05E9\u05E0\u05D9\u05D5\u05EA. \u05D0\u05DD \u05D6\u05D4 \u05E0\u05DE\u05E9\u05DA, \u05D5\u05D3\u05D0 \u05E9\u05D4\u05DB\u05EA\u05D5\u05D1\u05EA extsync.com \u05DE\u05D0\u05D5\u05E9\u05E8\u05EA \u05D1\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D4\u05E1\u05D9\u05E0\u05D5\u05DF (\u05D0\u05DD \u05D9\u05E9 \u05DC\u05DA \u05E1\u05D9\u05E0\u05D5\u05DF \u05DB\u05DE\u05D5 \u05E0\u05D8\u05E4\u05E8\u05D9)."
    },
    E_UPDATE_FAILED: {
      he: "\u05D1\u05D3\u05D9\u05E7\u05EA \u05D4\u05E2\u05D3\u05DB\u05D5\u05E0\u05D9\u05DD \u05E0\u05DB\u05E9\u05DC\u05D4.",
      en: "Checking for updates failed.",
      hintHe: "\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05DC\u05E9\u05E8\u05EA \u05D4\u05E2\u05D3\u05DB\u05D5\u05E0\u05D9\u05DD \u05D1\u05DE\u05E1\u05DA \u05D0\u05D1\u05D7\u05D5\u05DF \u05D4\u05E8\u05E9\u05EA."
    }
  };
  function makeError(code, detail) {
    const def = ERRORS[code] ?? ERRORS.E_UNKNOWN;
    const error = {
      code,
      message: def.he,
      messageEn: def.en
    };
    if (def.hintHe) error.hint = def.hintHe;
    if (detail) error.detail = sanitizeDetail(detail);
    return error;
  }
  function sanitizeDetail(detail) {
    return detail.replace(/(X-SaveBridge-Token['":\s]*)[A-Za-z0-9_-]+/gi, "$1***").replace(/([?&](?:token|key|secret|auth)=)[^&\s]+/gi, "$1***").replace(/[A-Za-z]:\\Users\\[^\\\s]+/g, "%USERPROFILE%").replace(/\/home\/[^/\s]+/g, "~").slice(0, 500);
  }

  // ../../packages/shared/src/types.ts
  var PRESET_ORDER = [
    "video_best",
    "video_1080",
    "video_720",
    "video_480",
    "audio_only",
    "low_phone"
  ];
  var PRESETS = {
    video_best: { format: "video", quality: "best" },
    video_1080: { format: "video", quality: "1080" },
    video_720: { format: "video", quality: "720" },
    video_480: { format: "video", quality: "480" },
    audio_only: { format: "audio", quality: "audio_best" },
    low_phone: { format: "low_phone", quality: "480" }
  };
  var DEFAULT_BUTTON_TEXT = "\u05D4\u05D5\u05E8\u05D3\u05D4";

  // ../../packages/shared/src/format.ts
  var CONTROL_CHARS = new RegExp("[\0-]", "g");

  // src/shared/messaging.ts
  async function send(message) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        return await chrome.runtime.sendMessage(message);
      } catch {
        if (attempt === 0) await new Promise((r) => setTimeout(r, 250));
      }
    }
    return { ok: false, error: makeError("E_SERVER_NOT_RUNNING") };
  }

  // src/shared/storage.ts
  // Feature detection: outside a Chrome extension (e.g. a plain browser tab
  // or this preview) the chrome.* APIs are absent. Guard them so the page
  // still initializes and responds to interaction instead of crashing.
  var HAS_CHROME_RUNTIME = typeof chrome !== "undefined" && !!(chrome.runtime && chrome.runtime.getManifest);
  var HAS_CHROME_STORAGE = typeof chrome !== "undefined" && !!(chrome.storage && chrome.storage.local);
  var KEY = "savebridge";
  function readFallbackState() {
    try {
      const raw = localStorage.getItem(KEY);
      return { [KEY]: raw ? JSON.parse(raw) : {} };
    } catch {
      return { [KEY]: {} };
    }
  }
  function writeFallbackState(next) {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable (e.g. private mode) — changes just won't persist */
    }
  }
  var DEFAULT_STATE = {
    buttonText: DEFAULT_BUTTON_TEXT,
    debug: false,
    defaultOption: "video_best",
    showNotifications: true,
    encryptDownloads: false
  };
  var LEGACY_BUTTON_TEXT = "\u05DC\u05D4\u05D5\u05E8\u05D9\u05D3";
  async function getState() {
    const stored = HAS_CHROME_STORAGE ? await chrome.storage.local.get(KEY) : readFallbackState();
    const state = { ...DEFAULT_STATE, ...(stored[KEY] || {}) };
    if (state.buttonText === LEGACY_BUTTON_TEXT) state.buttonText = DEFAULT_BUTTON_TEXT;
    return state;
  }
  async function setState(patch) {
    const current = await getState();
    const next = { ...current, ...patch };
    if (HAS_CHROME_STORAGE) {
      await chrome.storage.local.set({ [KEY]: next });
    } else {
      writeFallbackState(next);
    }
    return next;
  }
  async function resetState() {
    if (HAS_CHROME_STORAGE) {
      await chrome.storage.local.set({ [KEY]: DEFAULT_STATE });
    } else {
      writeFallbackState(DEFAULT_STATE);
    }
    return DEFAULT_STATE;
  }

  // src/shared/i18n.ts
  var he = {
    "button.aria": "\u05D4\u05D5\u05E8\u05D3 \u05D1\u05D0\u05DE\u05E6\u05E2\u05D5\u05EA SaveBridge",
    "button.tooltip": "\u05D4\u05D5\u05E8\u05D3\u05D4",
    "preset.video_best": "\u05D5\u05D9\u05D3\u05D0\u05D5 \u2014 \u05D0\u05D9\u05DB\u05D5\u05EA \u05DE\u05D9\u05D8\u05D1\u05D9\u05EA",
    "preset.video_1080": "\u05D5\u05D9\u05D3\u05D0\u05D5 \u2014 1080p",
    "preset.video_720": "\u05D5\u05D9\u05D3\u05D0\u05D5 \u2014 720p",
    "preset.video_480": "\u05D5\u05D9\u05D3\u05D0\u05D5 \u2014 480p",
    "preset.audio_only": "\u05D0\u05D5\u05D3\u05D9\u05D5 \u05D1\u05DC\u05D1\u05D3",
    "preset.low_phone": "3GP",
    "menu.settings": "\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA",
    "menu.checkConnection": "\u05D1\u05D3\u05D5\u05E7 \u05D7\u05D9\u05D1\u05D5\u05E8 \u05DC\u05E9\u05E8\u05EA",
    "menu.hebrewAudio": "\u05D5\u05D9\u05D3\u05D0\u05D5 \u2014 \u05D0\u05D5\u05D3\u05D9\u05D5 \u05E2\u05D1\u05E8\u05D9\u05EA",
    "menu.hebrewSubs": "\u05D5\u05D9\u05D3\u05D0\u05D5 \u2014 \u05DB\u05EA\u05D5\u05D1\u05D9\u05D5\u05EA \u05E2\u05D1\u05E8\u05D9\u05EA",
    "menu.hebrewAudioSubs": "\u05D5\u05D9\u05D3\u05D0\u05D5 \u2014 \u05D0\u05D5\u05D3\u05D9\u05D5 + \u05DB\u05EA\u05D5\u05D1\u05D9\u05D5\u05EA \u05E2\u05D1\u05E8\u05D9\u05EA",
    "card.item": "\u05E4\u05E8\u05D9\u05D8",
    "card.downloading": "\u05DE\u05D5\u05E8\u05D9\u05D3\u2026",
    "card.preparing": "\u05DE\u05EA\u05DB\u05D5\u05E0\u05DF\u2026",
    "card.processing": "\u05DE\u05E2\u05D1\u05D3\u2026",
    "card.completed": "\u05D4\u05D4\u05D5\u05E8\u05D3\u05D4 \u05D4\u05E1\u05EA\u05D9\u05D9\u05DE\u05D4",
    "card.failed": "\u05D4\u05D4\u05D5\u05E8\u05D3\u05D4 \u05E0\u05DB\u05E9\u05DC\u05D4",
    "card.cancelled": "\u05D4\u05D4\u05D5\u05E8\u05D3\u05D4 \u05D1\u05D5\u05D8\u05DC\u05D4",
    "card.queued": "\u05D1\u05EA\u05D5\u05E8",
    "card.openFolder": "\u05E4\u05EA\u05D7 \u05EA\u05D9\u05E7\u05D9\u05D9\u05D4",
    "card.stop": "\u05E2\u05E6\u05D5\u05E8",
    "card.details": "\u05E4\u05E8\u05D8\u05D9\u05DD",
    "card.retry": "\u05E0\u05E1\u05D4 \u05E9\u05D5\u05D1",
    "card.close": "\u05E1\u05D2\u05D5\u05E8",
    "conn.notRunningTitle": "\u05D4\u05E9\u05E8\u05EA \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05D2\u05D3\u05E8 \u05D0\u05D5 \u05D0\u05D9\u05E0\u05D5 \u05D6\u05DE\u05D9\u05DF",
    "conn.notRunningBody": "\u05E4\u05EA\u05D7 \u05D0\u05EA \u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D4\u05EA\u05D5\u05E1\u05E3 \u05D5\u05D4\u05D6\u05DF \u05D0\u05EA \u05DB\u05EA\u05D5\u05D1\u05EA \u05D4\u05E9\u05E8\u05EA \u05D5\u05D4\u05D8\u05D5\u05E7\u05DF.",
    "conn.unpairedTitle": "\u05D4\u05D8\u05D5\u05E7\u05DF \u05E9\u05DC \u05D4\u05E9\u05E8\u05EA \u05E9\u05D2\u05D5\u05D9",
    "conn.unpairedBody": "\u05E4\u05EA\u05D7 \u05D0\u05EA \u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D4\u05EA\u05D5\u05E1\u05E3 \u05D5\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D8\u05D5\u05E7\u05DF \u05E9\u05D4\u05D6\u05E0\u05EA.",
    "conn.incompatibleTitle": "\u05D2\u05E8\u05E1\u05D4 \u05DC\u05D0 \u05EA\u05D5\u05D0\u05DE\u05EA",
    "conn.incompatibleBody": "\u05D2\u05E8\u05E1\u05EA \u05D4\u05EA\u05D5\u05E1\u05E3 \u05D0\u05D9\u05E0\u05D4 \u05EA\u05D5\u05D0\u05DE\u05EA \u05DC\u05D2\u05E8\u05E1\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D4. \u05E2\u05D3\u05DB\u05DF \u05D0\u05EA \u05D0\u05D7\u05D3 \u05DE\u05D4\u05DD.",
    "conn.recheck": "\u05D1\u05D3\u05D5\u05E7 \u05E9\u05D5\u05D1",
    "conn.installHelp": "\u05D4\u05D5\u05E8\u05D0\u05D5\u05EA \u05D4\u05EA\u05E7\u05E0\u05D4",
    "conn.openOptions": "\u05E4\u05EA\u05D7 \u05D4\u05D2\u05D3\u05E8\u05D5\u05EA",
    "toast.started": "\u05D4\u05D4\u05D5\u05E8\u05D3\u05D4 \u05D4\u05EA\u05D7\u05D9\u05DC\u05D4",
    "toast.connected": "\u05DE\u05D7\u05D5\u05D1\u05E8 \u05DC\u05EA\u05D5\u05DB\u05E0\u05D4",
    "toast.notRunning": "\u05D4\u05EA\u05D5\u05DB\u05E0\u05D4 \u05D0\u05D9\u05E0\u05D4 \u05E4\u05E2\u05D9\u05DC\u05D4",
    "options.title": "\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA SaveBridge",
    "options.subtitle": "\u05D4\u05E2\u05D3\u05E4\u05D5\u05EA \u05DB\u05E4\u05EA\u05D5\u05E8 \u05D4\u05D4\u05D5\u05E8\u05D3\u05D4.",
    "options.connectionTitle": "\u05D7\u05D9\u05D1\u05D5\u05E8 \u05DC\u05E9\u05E8\u05EA",
    "options.connected": "\u05DE\u05D7\u05D5\u05D1\u05E8",
    "options.extVersion": "\u05D2\u05E8\u05E1\u05D4",
    "options.running": "\u05D4\u05E9\u05E8\u05EA \u05DE\u05D2\u05D9\u05D1 \u05D0\u05DA \u05D4\u05D8\u05D5\u05E7\u05DF \u05E9\u05D2\u05D5\u05D9",
    "options.notRunning": "\u05D4\u05E9\u05E8\u05EA \u05D0\u05D9\u05E0\u05D5 \u05D6\u05DE\u05D9\u05DF",
    "options.port": "\u05E4\u05D5\u05E8\u05D8",
    "options.version": "\u05D2\u05E8\u05E1\u05EA yt-dlp",
    "options.recheck": "\u05D1\u05D3\u05D5\u05E7 \u05D7\u05D9\u05D1\u05D5\u05E8",
    "options.pairTitle": "\u05D7\u05D1\u05E8 \u05DC\u05EA\u05D5\u05DB\u05E0\u05D4",
    "options.pairHint": "\u05D4\u05D6\u05DF \u05D0\u05EA \u05E7\u05D5\u05D3 \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D1\u05DF 6 \u05D4\u05E1\u05E4\u05E8\u05D5\u05EA \u05D4\u05DE\u05D5\u05E6\u05D2 \u05D1\u05DE\u05E1\u05DA \u05D4\u05D1\u05D9\u05EA \u05E9\u05DC SaveBridge.",
    "options.pairPlaceholder": "\u05E7\u05D5\u05D3 \u05D7\u05D9\u05D1\u05D5\u05E8",
    "options.pairButton": "\u05D7\u05D1\u05E8",
    "options.repair": "\u05D7\u05D1\u05E8 \u05DE\u05D7\u05D3\u05E9",
    "options.pairSuccess": "\u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D1\u05D5\u05E6\u05E2 \u05D1\u05D4\u05E6\u05DC\u05D7\u05D4",
    "options.pairFail": "\u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05E0\u05DB\u05E9\u05DC",
    "options.prefsTitle": "\u05D4\u05E2\u05D3\u05E4\u05D5\u05EA",
    "options.buttonText": "\u05D8\u05E7\u05E1\u05D8 \u05D4\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D1-YouTube",
    "options.defaultOption": "\u05D0\u05E4\u05E9\u05E8\u05D5\u05EA \u05D4\u05D5\u05E8\u05D3\u05D4 \u05D1\u05E8\u05D9\u05E8\u05EA \u05DE\u05D7\u05D3\u05DC",
    "options.encrypt": "\u05DE\u05E6\u05D1 \u05E1\u05D9\u05E0\u05D5\u05E0\u05D9 \u05D0\u05D9\u05E0\u05D8\u05E8\u05E0\u05D8",
    "options.debug": "\u05DE\u05E6\u05D1 \u05E0\u05D9\u05E4\u05D5\u05D9 \u05E9\u05D2\u05D9\u05D0\u05D5\u05EA (debug)",
    "options.advancedTitle": "\u05DE\u05EA\u05E7\u05D3\u05DD",
    "options.openApp": "\u05E4\u05EA\u05D7 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D4",
    "options.openAppHint": "\u05D0\u05DD \u05D4\u05EA\u05D5\u05DB\u05E0\u05D4 \u05DE\u05D5\u05EA\u05E7\u05E0\u05EA, \u05E0\u05D9\u05EA\u05DF \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05D5\u05EA\u05D4 \u05DE\u05EA\u05E4\u05E8\u05D9\u05D8 \u05D4\u05D4\u05EA\u05D7\u05DC\u05D4 \u05E9\u05DC Windows.",
    "options.diagnostics": "\u05E4\u05EA\u05D7 \u05D0\u05D1\u05D7\u05D5\u05DF",
    "options.reset": "\u05D0\u05E4\u05E1 \u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05EA\u05D5\u05E1\u05E3",
    "options.resetHint": "\u05D4\u05E4\u05E2\u05D5\u05DC\u05D4 \u05EA\u05E0\u05EA\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05EA\u05D7\u05D6\u05D9\u05E8 \u05D1\u05E8\u05D9\u05E8\u05D5\u05EA \u05DE\u05D7\u05D3\u05DC.",
    "options.saved": "\u05E0\u05E9\u05DE\u05E8",
    "options.installTitle": "\u05D4\u05EA\u05E7\u05E0\u05D4",
    "options.installBody": "\u05D4\u05D5\u05E8\u05D3 \u05D5\u05D4\u05EA\u05E7\u05DF \u05D0\u05EA \u05D0\u05E4\u05DC\u05D9\u05E7\u05E6\u05D9\u05D9\u05EA SaveBridge \u05DC\u05DE\u05D7\u05E9\u05D1, \u05E4\u05EA\u05D7 \u05D0\u05D5\u05EA\u05D4, \u05D5\u05DC\u05D0\u05D7\u05E8 \u05DE\u05DB\u05DF \u05D4\u05D6\u05DF \u05DB\u05D0\u05DF \u05D0\u05EA \u05E7\u05D5\u05D3 \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8. \u05E8\u05D0\u05D4 \u05D0\u05EA \u05E7\u05D5\u05D1\u05E5 \u05D4\u05D4\u05D5\u05E8\u05D0\u05D5\u05EA INSTALL.md \u05D1\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8.",
    "options.serverUrl": "\u05DB\u05EA\u05D5\u05D1\u05EA \u05D4\u05E9\u05E8\u05EA",
    "options.serverToken": "\u05D8\u05D5\u05E7\u05DF (\u05E1\u05D9\u05E1\u05DE\u05D4)",
    "options.save": "\u05E9\u05DE\u05D5\u05E8 \u05D5\u05D7\u05D1\u05E8",
    "options.serverHelpTitle": "\u05D0\u05D9\u05DA \u05D6\u05D4 \u05E2\u05D5\u05D1\u05D3?",
    "options.serverHelpBody": "\u05D4\u05EA\u05D5\u05E1\u05E3 \u05DE\u05D5\u05E8\u05D9\u05D3 \u05E1\u05E8\u05D8\u05D5\u05E0\u05D9 YouTube \u05D3\u05E8\u05DA \u05E9\u05E8\u05EA SaveBridge. \u05E8\u05E7 \u05D5\u05D3\u05D0 \u05E9\u05D0\u05EA\u05D4 \u05DE\u05D7\u05D5\u05D1\u05E8 \u05DC-YouTube \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF \u2014 \u05D4\u05EA\u05D5\u05E1\u05E3 \u05DE\u05E9\u05EA\u05DE\u05E9 \u05D1\u05D6\u05D4\u05D5\u05EA \u05E9\u05DC\u05DA \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA.",
    "options.manualTitle": "\u05D4\u05D5\u05E8\u05D3\u05D4 \u05DE\u05DB\u05EA\u05D5\u05D1\u05EA (\u05E7\u05D9\u05E9\u05D5\u05E8)",
    "options.manualPlaceholder": "\u05D4\u05D3\u05D1\u05E7 \u05DB\u05EA\u05D5\u05D1\u05EA \u05D0\u05D9\u05E0\u05D8\u05E8\u05E0\u05D8 \u05DB\u05D0\u05DF...",
    "options.manualDownloadBtn": "\u05D4\u05D5\u05E8\u05D3 \u05E2\u05DB\u05E9\u05D9\u05D5",
    "options.manualStatusStarting": "\u05DE\u05EA\u05D7\u05D9\u05DC...",
    "options.manualStatusDownloading": "\u05DE\u05D5\u05E8\u05D9\u05D3... {pct}%",
    "options.manualStatusCompleted": "\u05D4\u05D4\u05D5\u05E8\u05D3\u05D4 \u05D4\u05E1\u05EA\u05D9\u05D9\u05DE\u05D4",
    "options.manualStatusFailed": "\u05D4\u05D4\u05D5\u05E8\u05D3\u05D4 \u05E0\u05DB\u05E9\u05DC\u05D4",
    "options.manualUrlEmpty": "\u05E0\u05D0 \u05DC\u05D4\u05D6\u05D9\u05DF \u05DB\u05EA\u05D5\u05D1\u05EA"
  };
  var en = {
    "button.aria": "Download with SaveBridge",
    "button.tooltip": "Download",
    "preset.video_best": "Video \u2014 best quality",
    "preset.video_1080": "Video \u2014 1080p",
    "preset.video_720": "Video \u2014 720p",
    "preset.video_480": "Video \u2014 480p",
    "preset.audio_only": "Audio only",
    "preset.low_phone": "3GP",
    "menu.settings": "Settings",
    "menu.checkConnection": "Check server connection",
    "menu.hebrewAudio": "Video \u2014 Hebrew audio",
    "menu.hebrewSubs": "Video \u2014 Hebrew subtitles",
    "menu.hebrewAudioSubs": "Video \u2014 Hebrew audio + subtitles",
    "card.item": "Item",
    "card.downloading": "Downloading\u2026",
    "card.preparing": "Preparing\u2026",
    "card.processing": "Processing\u2026",
    "card.completed": "Download complete",
    "card.failed": "Download failed",
    "card.cancelled": "Download cancelled",
    "card.queued": "Queued",
    "card.openFolder": "Open folder",
    "card.stop": "Stop",
    "card.details": "Details",
    "card.retry": "Retry",
    "card.close": "Close",
    "conn.notRunningTitle": "Server is not configured or unreachable",
    "conn.notRunningBody": "Open the extension options and enter your server URL and token.",
    "conn.unpairedTitle": "The server token is wrong",
    "conn.unpairedBody": "Open the extension options and check the token.",
    "conn.incompatibleTitle": "Incompatible version",
    "conn.incompatibleBody": "The extension version does not match the app. Update one of them.",
    "conn.recheck": "Check again",
    "conn.installHelp": "Install instructions",
    "conn.openOptions": "Open options",
    "toast.started": "Download started",
    "toast.connected": "Connected to the app",
    "toast.notRunning": "The app is not running",
    "options.title": "SaveBridge settings",
    "options.subtitle": "Download button preferences.",
    "options.connectionTitle": "Server connection",
    "options.connected": "Connected",
    "options.extVersion": "Version",
    "options.running": "Server reachable but the token is wrong",
    "options.notRunning": "Server is unreachable",
    "options.port": "Port",
    "options.version": "yt-dlp version",
    "options.recheck": "Check connection",
    "options.pairTitle": "Connect to the app",
    "options.pairHint": "Connection is automatic. If it does not connect, make sure the app is running.",
    "options.pairPlaceholder": "Connection code",
    "options.pairButton": "Connect",
    "options.repair": "Reconnect",
    "options.pairSuccess": "Connected successfully",
    "options.pairFail": "Connection failed",
    "options.prefsTitle": "Preferences",
    "options.buttonText": "Button text on YouTube",
    "options.defaultOption": "Default download option",
    "options.encrypt": "Internet filtering mode",
    "options.debug": "Debug mode",
    "options.advancedTitle": "Advanced",
    "options.openApp": "Open the app",
    "options.openAppHint": "If the app is installed, open it from the Windows Start menu.",
    "options.diagnostics": "Open diagnostics",
    "options.reset": "Reset extension settings",
    "options.resetHint": "This disconnects and restores defaults.",
    "options.saved": "Saved",
    "options.installTitle": "Installation",
    "options.installBody": "Download and install the SaveBridge desktop app, open it, and it connects automatically. See INSTALL.md in the project.",
    "options.serverUrl": "Server URL",
    "options.serverToken": "Token (password)",
    "options.save": "Save & connect",
    "options.serverHelpTitle": "How it works",
    "options.serverHelpBody": "SaveBridge downloads YouTube videos via its server. Just make sure you're signed into YouTube in this browser \u2014 the extension uses your session automatically.",
    "options.manualTitle": "Download from URL",
    "options.manualPlaceholder": "Paste URL here...",
    "options.manualDownloadBtn": "Download now",
    "options.manualStatusStarting": "Starting...",
    "options.manualStatusDownloading": "Downloading... {pct}%",
    "options.manualStatusCompleted": "Download completed",
    "options.manualStatusFailed": "Download failed",
    "options.manualUrlEmpty": "Please enter a URL"
  };
  var dict = { he, en };
  var currentLang = "he";
  function setLang(lang) {
    currentLang = lang;
  }
  function t(key, vars) {
    let str = dict[currentLang]?.[key] ?? he[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) str = str.split(`{${k}}`).join(String(v));
    return str;
  }

  // src/options/options.ts
  var useEnglish = navigator.language.toLowerCase().startsWith("en");
  setLang(useEnglish ? "en" : "he");
  document.documentElement.lang = useEnglish ? "en" : "he";
  document.documentElement.dir = useEnglish ? "ltr" : "rtl";
  var $ = (id) => document.getElementById(id);
  var setText = (id, key) => {
    const el = $(id);
    if (el) el.textContent = t(key);
  };
  function applyStaticText() {
    $("subtitle").textContent = t("options.subtitle");
    $("version").textContent = HAS_CHROME_RUNTIME
      ? `${t("options.extVersion")} ${chrome.runtime.getManifest().version}`
      : `${t("options.extVersion")} \u2014`;
    setText("connectionTitle", "options.connectionTitle");
    setText("recheck", "options.recheck");
    setText("prefsTitle", "options.prefsTitle");
    setText("buttonTextLabel", "options.buttonText");
    setText("defaultOptionLabel", "options.defaultOption");
    setText("encryptLabel", "options.encrypt");
    setText("debugLabel", "options.debug");
    setText("advancedTitle", "options.advancedTitle");
    setText("reset", "options.reset");
    setText("installTitle", "options.serverHelpTitle");
    setText("installBody", "options.serverHelpBody");
    setText("manualTitle", "options.manualTitle");
    setText("manualDownloadBtn", "options.manualDownloadBtn");
    const manualUrl = $("manualUrl");
    if (manualUrl) manualUrl.placeholder = t("options.manualPlaceholder");
    const select = $("defaultOption");
    select.replaceChildren();
    for (const id of PRESET_ORDER) {
      const opt = document.createElement("option");
      opt.value = id;
      opt.textContent = t(`preset.${id}`);
      select.append(opt);
    }
  }
  async function refreshConnection() {
    const conn = await send({ type: "CHECK_CONNECTION" });
    const dot = $("conn-dot");
    const text = $("conn-text");
    dot.className = "dot";
    if (conn.state === "paired") {
      dot.classList.add("is-ok");
      text.textContent = t("options.connected");
    } else if (conn.state === "running-unpaired") {
      dot.classList.add("is-warn");
      text.textContent = t("options.running");
    } else {
      dot.classList.add("is-fail");
      text.textContent = t("options.notRunning");
    }
  }
  async function loadPrefs() {
    const state = await getState();
    $("buttonText").value = state.buttonText;
    $("debug").checked = state.debug;
    $("encrypt").checked = state.encryptDownloads;
    $("defaultOption").value = state.defaultOption;
  }
  var toastTimer = null;
  function toast(message) {
    const el = $("toast");
    el.textContent = message;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.hidden = true, 1600);
  }
  function wireEvents() {
    $("recheck").addEventListener("click", () => void refreshConnection());
    $("buttonText").addEventListener("change", async (e) => {
      const value = e.target.value.trim() || DEFAULT_BUTTON_TEXT;
      await setState({ buttonText: value });
      toast(t("options.saved"));
    });
    $("debug").addEventListener("change", async (e) => {
      await setState({ debug: e.target.checked });
      toast(t("options.saved"));
    });
    $("encrypt").addEventListener("change", async (e) => {
      await setState({ encryptDownloads: e.target.checked });
      toast(t("options.saved"));
    });
    $("defaultOption").addEventListener("change", async (e) => {
      await setState({ defaultOption: e.target.value });
      toast(t("options.saved"));
    });
    $("reset").addEventListener("click", async () => {
      await resetState();
      await reload();
      toast(t("options.saved"));
    });
    const manualBtn = $("manualDownloadBtn");
    if (manualBtn) {
      manualBtn.addEventListener("click", startManualDownload);
    }
    const manualUrlField = $("manualUrl");
    if (manualUrlField) {
      manualUrlField.addEventListener("keypress", (e) => {
        if (e.key === "Enter") startManualDownload();
      });
    }
  }
  async function reload() {
    await loadPrefs();
    await refreshConnection();
  }
  function appendLog(msg) {
    const logEl = $("manualLog");
    if (!logEl) return;
    logEl.style.display = "block";
    const time = new Date().toLocaleTimeString();
    logEl.textContent += `[${time}] ${msg}\n`;
    logEl.scrollTop = logEl.scrollHeight;
  }
  function clearLog() {
    const logEl = $("manualLog");
    if (!logEl) return;
    logEl.style.display = "none";
    logEl.textContent = "";
  }
  let manualPollTimer = null;
  async function startManualDownload() {
    const urlInput = $("manualUrl");
    const statusEl = $("manualStatus");
    const btn = $("manualDownloadBtn");
    if (!urlInput || !statusEl || !btn) return;
    const url = urlInput.value.trim();
    if (!url) {
      statusEl.textContent = t("options.manualUrlEmpty");
      statusEl.style.color = "red";
      return;
    }
    clearLog();
    const state = await getState();
    const isEncryptionEnabled = state.encryptDownloads;
    appendLog(`[INFO] Sending download request for URL: ${url}`);
    appendLog(`[INFO] End-to-End Encryption Mode: ${isEncryptionEnabled ? "ENABLED" : "DISABLED"}`);
    btn.disabled = true;
    statusEl.textContent = t("options.manualStatusStarting");
    statusEl.className = "msg muted";
    const formatId = state.defaultOption || "video_best";
    const preset = PRESETS[formatId] || PRESETS.video_best;
    const res = await send({
      type: "START_DOWNLOAD",
      payload: {
        url: url,
        title: "",
        format: preset.format,
        quality: preset.quality
      }
    });
    if (!res.ok) {
      statusEl.textContent = t("options.manualStatusFailed");
      statusEl.className = "msg is-fail";
      appendLog(`[ERROR] START_DOWNLOAD Failed!`);
      appendLog(`[ERROR Details] ${JSON.stringify(res.error, null, 2)}`);
      btn.disabled = false;
      return;
    }
    appendLog(`[SUCCESS] Job created on server! Job ID: ${res.jobId}`);
    if (manualPollTimer) clearInterval(manualPollTimer);
    manualPollTimer = setInterval(async () => {
      const pollRes = await send({ type: "POLL_JOB", jobId: res.jobId });
      if (!pollRes.ok) {
        clearInterval(manualPollTimer);
        statusEl.textContent = t("options.manualStatusFailed");
        statusEl.className = "msg is-fail";
        appendLog(`[ERROR] Polling failed!`);
        appendLog(`[ERROR Details] ${JSON.stringify(pollRes.error, null, 2)}`);
        btn.disabled = false;
        return;
      }
      const job = pollRes.job;
      appendLog(`[POLL] Status: ${job.status} | Percent: ${job.percent || 0}%`);
      if (job.status === "completed") {
        clearInterval(manualPollTimer);
        statusEl.textContent = t("options.manualStatusCompleted");
        statusEl.className = "msg is-ok";
        appendLog(`[SUCCESS] Download Completed ${isEncryptionEnabled ? "and Encrypted " : ""}successfully!`);
        btn.disabled = false;
        urlInput.value = "";
      } else if (job.status === "failed" || job.status === "cancelled") {
        clearInterval(manualPollTimer);
        statusEl.textContent = t("options.manualStatusFailed");
        statusEl.className = "msg is-fail";
        appendLog(`[SERVER ERROR] The download failed on the server!`);
        appendLog(`[SERVER ERROR Details] ${JSON.stringify(job.error, null, 2)}`);
        btn.disabled = false;
      } else {
        statusEl.textContent = t("options.manualStatusDownloading", { pct: Math.round(job.percent || 0) });
        statusEl.className = "msg muted";
      }
    }, 1500);
  }
  applyStaticText();
  wireEvents();
  void reload();
})();
//# sourceMappingURL=options.js.map
