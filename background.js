try{importScripts("extsync-bridge.js");}catch(e){}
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
  var TERMINAL_STATUSES = ["completed", "failed", "cancelled"];
  function isTerminalStatus(status) {
    return TERMINAL_STATUSES.includes(status);
  }
  var DEFAULT_BUTTON_TEXT = "\u05D4\u05D5\u05E8\u05D3\u05D4";

  // ../../packages/shared/src/format.ts
  var CONTROL_CHARS = new RegExp("[\0-]", "g");

  // src/shared/serverApi.ts
  var SERVER_URL = "https://extsync.com/sb-relay";
  var trimBase = (url) => url.replace(/\/+$/, "");
  function authHeaders(token) {
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
  var CLIENT_VERSION = "0.4.4";
  var CLIENT_SECRET = "5120e67f78726675108c3f5fc2630cd808f35fbad04327c6096dbb84b68dd76b";
  async function signHeaders(action) {
    const ts = String(Date.now());
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      enc.encode(CLIENT_SECRET),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const buf = await crypto.subtle.sign("HMAC", key, enc.encode(`${CLIENT_VERSION}
${ts}
${action}`));
    const sig = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    return { "X-SaveBridge-Ver": CLIENT_VERSION, "X-SaveBridge-Ts": ts, "X-SaveBridge-Sig": sig };
  }
  async function ping(base, token, timeoutMs = 8e3) {
    if (!base) return { reachable: false, authorized: false, ytDlp: null, ffmpeg: false };
    try {
      const res = await fetch(`${trimBase(base)}/api/ping`, {
        headers: authHeaders(token),
        signal: AbortSignal.timeout(timeoutMs)
      });
      if (res.status === 401) return { reachable: true, authorized: false, ytDlp: null, ffmpeg: false };
      if (res.status === 418) return { reachable: false, authorized: false, ytDlp: null, ffmpeg: false };
      const json = await res.json().catch(() => null);
      return { reachable: true, authorized: res.ok, ytDlp: json?.ytDlp ?? null, ffmpeg: Boolean(json?.ffmpeg) };
    } catch {
      return { reachable: false, authorized: false, ytDlp: null, ffmpeg: false };
    }
  }
  async function register(base, timeoutMs = 8e3) {
    if (!base) return null;
    try {
      const res = await fetch(`${trimBase(base)}/api/hello`, {
        method: "POST",
        headers: await signHeaders("hello"),
        signal: AbortSignal.timeout(timeoutMs)
      });
      if (!res.ok) return null;
      const json = await res.json().catch(() => null);
      return typeof json?.token === "string" && json.token ? json.token : null;
    } catch {
      return null;
    }
  }
  function rateLimited() {
    return {
      ...makeError("E_DOWNLOAD_FAILED"),
      message: "\u05D9\u05D5\u05EA\u05E8 \u05DE\u05D3\u05D9 \u05D4\u05D5\u05E8\u05D3\u05D5\u05EA \u05D1\u05E8\u05E6\u05E3 \u2014 \u05E0\u05E1\u05D4 \u05E9\u05D5\u05D1 \u05D1\u05E2\u05D5\u05D3 \u05E8\u05D2\u05E2.",
      messageEn: "Too many downloads in a row \u2014 try again in a moment."
    };
  }
  function blocked() {
    return {
      ...makeError("E_DOWNLOAD_FAILED"),
      message: "\u05D4\u05D2\u05D9\u05E9\u05D4 \u05DC\u05E9\u05E8\u05EA \u05E0\u05D7\u05E1\u05DE\u05D4.",
      messageEn: "Access to the server was blocked."
    };
  }
  async function startDownload(base, token, input) {
    try {
      const res = await fetch(`${trimBase(base)}/api/start`, {
        method: "POST",
        headers: { ...authHeaders(token), ...await signHeaders("download"), "Content-Type": "application/json" },
        body: JSON.stringify(input),
        signal: AbortSignal.timeout(2e4)
      });
      if (res.status === 401) return { ok: false, error: makeError("E_UNPAIRED") };
      if (res.status === 403) return { ok: false, error: blocked() };
      if (res.status === 429) return { ok: false, error: rateLimited() };
      if (res.status === 418) return { ok: false, error: makeError("E_SERVER_UNREACHABLE", `HTTP ${res.status}`) };
      const json = await res.json().catch(() => null);
      if (res.ok && json?.jobId) return { ok: true, jobId: json.jobId };
      const serverError = json && typeof json === "object" ? JSON.stringify(json).slice(0, 500) : `HTTP ${res.status}`;
      return { ok: false, error: makeError("E_DOWNLOAD_FAILED", serverError) };
    } catch {
      return { ok: false, error: makeError("E_SERVER_UNREACHABLE") };
    }
  }
  async function getJob(base, token, id) {
    try {
      const res = await fetch(`${trimBase(base)}/api/jobs/${encodeURIComponent(id)}`, {
        headers: authHeaders(token),
        signal: AbortSignal.timeout(8e3)
      });
      if (res.status === 401) return { ok: false, error: makeError("E_UNPAIRED") };
      if (res.status === 403) return { ok: false, error: blocked() };
      if (res.status === 418) return { ok: false, error: makeError("E_SERVER_UNREACHABLE", `HTTP ${res.status}`) };
      const json = await res.json().catch(() => null);
      if (res.ok && json && typeof json.status === "string") return { ok: true, job: json };
      return { ok: false, error: makeError("E_UNKNOWN", `HTTP ${res.status}`) };
    } catch {
      return { ok: false, error: makeError("E_SERVER_UNREACHABLE") };
    }
  }
  async function cancelJob(base, token, id) {
    try {
      const res = await fetch(`${trimBase(base)}/api/jobs/${encodeURIComponent(id)}/cancel`, {
        method: "POST",
        headers: authHeaders(token),
        signal: AbortSignal.timeout(8e3)
      });
      if (res.status === 401) return { ok: false, error: makeError("E_UNPAIRED") };
      if (res.status === 403) return { ok: false, error: blocked() };
      return res.ok ? { ok: true } : { ok: false, error: makeError("E_UNKNOWN", `HTTP ${res.status}`) };
    } catch {
      return { ok: false, error: makeError("E_SERVER_UNREACHABLE") };
    }
  }
  function fileUrl(base, token, id) {
    return `${trimBase(base)}/api/jobs/${encodeURIComponent(id)}/file?token=${encodeURIComponent(token)}`;
  }

  // src/shared/cookies.ts
  var COOKIE_DOMAINS = ["youtube.com", "google.com"];
  async function exportYoutubeCookies() {
    if (!chrome.cookies?.getAll) return null;
    try {
      const groups = await Promise.all(COOKIE_DOMAINS.map((domain) => chrome.cookies.getAll({ domain })));
      const seen = /* @__PURE__ */ new Set();
      const lines = ["# Netscape HTTP Cookie File"];
      for (const c of groups.flat()) {
        const key = `${c.domain}|${c.name}|${c.path}`;
        if (seen.has(key)) continue;
        seen.add(key);
        let domain = c.domain;
        if (!c.hostOnly && !domain.startsWith(".")) domain = `.${domain}`;
        const includeSub = c.hostOnly ? "FALSE" : "TRUE";
        const secure = c.secure ? "TRUE" : "FALSE";
        const expiry = c.expirationDate ? Math.floor(c.expirationDate) : 0;
        const prefix = c.httpOnly ? "#HttpOnly_" : "";
        lines.push(`${prefix}${domain}	${includeSub}	${c.path}	${secure}	${expiry}	${c.name}	${c.value}`);
      }
      return lines.length > 1 ? `${lines.join("\n")}
` : null;
    } catch {
      return null;
    }
  }

  // src/shared/storage.ts
  var KEY = "savebridge";
  var DEFAULT_STATE = {
    buttonText: DEFAULT_BUTTON_TEXT,
    debug: false,
    defaultOption: "video_best",
    showNotifications: true,
    encryptDownloads: false
  };
  var LEGACY_BUTTON_TEXT = "\u05DC\u05D4\u05D5\u05E8\u05D9\u05D3";
  async function getState() {
    const stored = await chrome.storage.local.get(KEY);
    const state = { ...DEFAULT_STATE, ...stored[KEY] };
    if (state.buttonText === LEGACY_BUTTON_TEXT) state.buttonText = DEFAULT_BUTTON_TEXT;
    return state;
  }
  async function setState(patch) {
    const current = await getState();
    const next = { ...current, ...patch };
    await chrome.storage.local.set({ [KEY]: next });
    return next;
  }
  var CLIENT_KEY = "savebridge.client";
  async function getClientToken() {
    const stored = await chrome.storage.local.get(CLIENT_KEY);
    const v = stored[CLIENT_KEY];
    return v?.token ?? null;
  }
  async function setClientToken(token) {
    await chrome.storage.local.set({ [CLIENT_KEY]: { token } });
  }
  async function clearClientToken() {
    await chrome.storage.local.remove(CLIENT_KEY);
  }
  function onStateChange(cb) {
    const listener = (changes, area) => {
      if (area === "local" && changes[KEY]) {
        cb({ ...DEFAULT_STATE, ...changes[KEY].newValue });
      }
    };
    chrome.storage.onChanged.addListener(listener);
    return () => chrome.storage.onChanged.removeListener(listener);
  }

  // src/shared/log.ts
  var debugEnabled = false;
  function setDebug(enabled) {
    debugEnabled = enabled;
  }
  function isDebug() {
    return debugEnabled;
  }
  function log(...args) {
    if (debugEnabled) console.log("%c[SaveBridge]", "color:#4d8bff", ...args);
  }

  // src/shared/crypto.ts
  var RSA_PARAMS = {
    name: "RSA-OAEP",
    modulusLength: 2048,
    publicExponent: new Uint8Array([1, 0, 1]),
    // 65537
    hash: "SHA-256"
  };
  var HARD_MAX_FRAME = 16 * 1024 * 1024;
  function bytesToB64(bytes) {
    let bin = "";
    for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function generateKeyPair() {
    return crypto.subtle.generateKey(RSA_PARAMS, true, ["decrypt"]);
  }
  async function exportPublicKeyB64(pub) {
    const spki = new Uint8Array(await crypto.subtle.exportKey("spki", pub));
    return bytesToB64(spki);
  }
  async function exportPrivateKeyJwk(priv) {
    return crypto.subtle.exportKey("jwk", priv);
  }
  function importPrivateKeyJwk(jwk) {
    return crypto.subtle.importKey("jwk", jwk, { name: "RSA-OAEP", hash: "SHA-256" }, false, ["decrypt"]);
  }

  // src/background/index.ts
  var BASE = SERVER_URL;
  var notified = /* @__PURE__ */ new Set();
  var saved = /* @__PURE__ */ new Set();
  var clientToken = null;
  var tokenInFlight = null;
  async function ensureToken() {
    if (clientToken) return clientToken;
    if (!tokenInFlight) {
      tokenInFlight = (async () => {
        const stored = await getClientToken();
        if (stored) {
          clientToken = stored;
          return stored;
        }
        const fresh = await register(BASE);
        if (fresh) {
          clientToken = fresh;
          await setClientToken(fresh);
          return fresh;
        }
        return "";
      })().finally(() => {
        tokenInFlight = null;
      });
    }
    return tokenInFlight;
  }
  async function reregister() {
    clientToken = null;
    await clearClientToken();
    return ensureToken();
  }
  async function withToken(call) {
    const res = await call(await ensureToken());
    if (!res.ok && res.error?.code === "E_UNPAIRED") {
      return call(await reregister());
    }
    return res;
  }
  var keyCache = /* @__PURE__ */ new Map();
  var skKey = (jobId) => `sbpk:${jobId}`;
  async function storePrivateKey(jobId, priv) {
    keyCache.set(jobId, priv);
    try {
      await chrome.storage.session.set({ [skKey(jobId)]: await exportPrivateKeyJwk(priv) });
    } catch (err) {
      if (isDebug()) log("storePrivateKey failed", err);
    }
  }
  async function getPrivateKey(jobId) {
    const cached = keyCache.get(jobId);
    if (cached) return cached;
    try {
      const stored = await chrome.storage.session.get(skKey(jobId));
      const jwk = stored[skKey(jobId)];
      if (!jwk) return null;
      const key = await importPrivateKeyJwk(jwk);
      keyCache.set(jobId, key);
      return key;
    } catch (err) {
      if (isDebug()) log("getPrivateKey failed", err);
      return null;
    }
  }
  function forgetPrivateKey(jobId) {
    keyCache.delete(jobId);
    void chrome.storage.session.remove(skKey(jobId));
  }
  var creatingOffscreen = null;
  async function ensureOffscreen() {
    if (await chrome.offscreen.hasDocument()) return;
    if (!creatingOffscreen) {
      creatingOffscreen = chrome.offscreen.createDocument({
        url: "offscreen.html",
        reasons: [chrome.offscreen.Reason.BLOBS],
        justification: "Decrypt an encrypted download in memory before saving it."
      }).catch((err) => {
        if (!String(err?.message).includes("single offscreen")) throw err;
      }).finally(() => {
        creatingOffscreen = null;
      });
    }
    await creatingOffscreen;
  }
  async function decryptInOffscreen(job, privateJwk, token) {
    await ensureOffscreen();
    const res = await chrome.runtime.sendMessage({
      target: "offscreen",
      type: "SB_DECRYPT",
      fileUrl: fileUrl(BASE, token, job.id),
      enc: job.enc,
      privateJwk,
      fileName: job.fileName ?? "video"
    });
    if (!res?.ok) throw new Error(res && "error" in res ? res.error : "no response from offscreen");
    return res.blobUrl;
  }
  function revokeBlob(blobUrl) {
    void chrome.runtime.sendMessage({ target: "offscreen", type: "SB_REVOKE", blobUrl }).catch(() => void 0);
  }
  async function initDebug() {
    setDebug((await getState()).debug);
  }
  void initDebug();
  onStateChange((s) => setDebug(s.debug));
  async function ensureConnection() {
    const p = await ping(BASE, await ensureToken());
    if (!p.reachable) return { state: "disconnected", ytDlp: null, serverUrl: BASE };
    return { state: "paired", ytDlp: p.ytDlp, serverUrl: BASE };
  }
  async function buildPrefs() {
    const state = await getState();
    const conn = await ensureConnection();
    return {
      buttonText: state.buttonText,
      debug: state.debug,
      defaultOption: state.defaultOption,
      connection: conn.state
    };
  }
  function toPublicJob(j) {
    const terminal = isTerminalStatus(j.status);
    return {
      id: j.id,
      url: "",
      title: j.title,
      source: "youtube",
      format: j.format,
      quality: j.quality,
      status: j.status,
      percent: j.percent,
      speed: j.speed,
      eta: j.eta,
      bytesDownloaded: 0,
      bytesTotal: null,
      outputPath: null,
      createdAt: Date.now(),
      startedAt: null,
      finishedAt: terminal ? Date.now() : null,
      error: j.error,
      cancellable: j.status === "preparing" || j.status === "downloading",
      playlist: false,
      playlistProgress: null
    };
  }
  async function saveFile(job) {
    if (saved.has(job.id)) return;
    saved.add(job.id);
    try {
      const token = await ensureToken();
      if (job.enc) await saveEncrypted(job, token);
      else await chrome.downloads.download({ url: fileUrl(BASE, token, job.id), filename: outputName(job) });
    } catch (err) {
      saved.delete(job.id);
      if (isDebug()) log("save failed", err);
    }
  }
  async function saveEncrypted(job, token) {
    const privateKey = await getPrivateKey(job.id);
    if (!privateKey) throw new Error("missing private key for encrypted job");
    const privateJwk = await exportPrivateKeyJwk(privateKey);
    const blobUrl = await decryptInOffscreen(job, privateJwk, token);
    try {
      const downloadId = await chrome.downloads.download({ url: blobUrl, filename: outputName(job) });
      whenDownloadSettled(downloadId, () => {
        revokeBlob(blobUrl);
        forgetPrivateKey(job.id);
      });
    } catch (err) {
      revokeBlob(blobUrl);
      throw err;
    }
  }
  function safeDownloadName(name) {
    if (!name) return void 0;
    const cleaned = name.replace(/[\\/]+/g, "_").replace(/^[.\s]+/, "").trim();
    return cleaned || void 0;
  }
  function outputName(job) {
    const clean = safeDownloadName(job.fileName);
    if (clean && /\.[a-z0-9]{2,5}$/i.test(clean)) return clean;
    const ext = job.format === "audio" ? "mp3" : job.format === "low_phone" ? "3gp" : "mp4";
    const base = clean?.replace(/\.[^.]*$/, "") || safeDownloadName(job.title) || "video";
    return `${base}.${ext}`;
  }
  function whenDownloadSettled(downloadId, done) {
    const listener = (delta) => {
      if (delta.id !== downloadId || !delta.state) return;
      if (delta.state.current === "complete" || delta.state.current === "interrupted") {
        chrome.downloads.onChanged.removeListener(listener);
        done();
      }
    };
    chrome.downloads.onChanged.addListener(listener);
  }
  async function handle(msg) {
    switch (msg.type) {
      case "CHECK_CONNECTION":
        return ensureConnection();
      case "GET_PREFS":
        return buildPrefs();
      case "GET_EXT_SETTINGS": {
        const state = await getState();
        return { buttonText: state.buttonText, debug: state.debug };
      }
      case "SET_EXT_SETTINGS": {
        const next = await setState(msg.patch);
        setDebug(next.debug);
        return { buttonText: next.buttonText, debug: next.debug };
      }
      case "START_DOWNLOAD": {
        const cookies = await exportYoutubeCookies() ?? void 0;
        let keyPair = null;
        let pubKey;
        if ((await getState()).encryptDownloads) {
          try {
            keyPair = await generateKeyPair();
            pubKey = await exportPublicKeyB64(keyPair.publicKey);
          } catch (err) {
            if (isDebug()) log("encryption setup failed; refusing to downgrade", err);
            return {
              ok: false,
              error: {
                ...makeError("E_DOWNLOAD_FAILED"),
                message: "\u05D4\u05D2\u05D3\u05E8\u05EA \u05D4\u05D4\u05E6\u05E4\u05E0\u05D4 \u05E0\u05DB\u05E9\u05DC\u05D4 \u2014 \u05D4\u05D4\u05D5\u05E8\u05D3\u05D4 \u05D1\u05D5\u05D8\u05DC\u05D4 \u05DB\u05D3\u05D9 \u05DC\u05D0 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05DC\u05DC\u05D0 \u05D4\u05E6\u05E4\u05E0\u05D4.",
                messageEn: "Encryption setup failed; download cancelled to avoid sending unencrypted."
              }
            };
          }
        }
        const result = await withToken(
          (token) => startDownload(BASE, token, {
            url: msg.payload.url,
            title: msg.payload.title,
            format: msg.payload.format,
            quality: msg.payload.quality,
            cookies,
            pubKey,
            audioLang: msg.payload.audioLang,
            subLang: msg.payload.subLang,
            subData: msg.payload.subData
          })
        );
        if (result.ok && keyPair) await storePrivateKey(result.jobId, keyPair.privateKey);
        return result;
      }
      case "POLL_JOB": {
        const result = await withToken((token) => getJob(BASE, token, msg.jobId));
        if (!result.ok) return result;
        const job = result.job;
        if (job.status === "completed" && job.hasFile) await saveFile(job);
        await maybeNotify(job.id, job.status, job.title, job.error?.message);
        return { ok: true, job: toPublicJob(job) };
      }
      case "CANCEL_JOB":
        return withToken((token) => cancelJob(BASE, token, msg.jobId));
      case "OPEN_DOWNLOADS": {
        try {
          chrome.downloads.showDefaultFolder();
        } catch {
        }
        return { ok: true };
      }
      case "OPEN_OPTIONS":
        await chrome.runtime.openOptionsPage();
        return { ok: true };
      default:
        return { ok: false, error: makeError("E_BAD_REQUEST") };
    }
  }
  async function maybeNotify(jobId, status, title, errorMessage) {
    if (status !== "completed" && status !== "failed") return;
    if (!(await getState()).showNotifications) return;
    const key = `${jobId}:${status}`;
    if (notified.has(key)) return;
    notified.add(key);
    try {
      chrome.notifications.create(key, {
        type: "basic",
        iconUrl: chrome.runtime.getURL("icons/icon-128.png"),
        title: status === "completed" ? "\u05D4\u05D4\u05D5\u05E8\u05D3\u05D4 \u05D4\u05E1\u05EA\u05D9\u05D9\u05DE\u05D4" : "\u05D4\u05D4\u05D5\u05E8\u05D3\u05D4 \u05E0\u05DB\u05E9\u05DC\u05D4",
        message: status === "completed" ? title : errorMessage ?? title
      });
    } catch {
    }
  }
  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message?.target === "offscreen") return false;
    handle(message).then((result) => sendResponse(result)).catch((err) => {
      if (isDebug()) log("handler error", err);
      sendResponse({ ok: false, error: makeError("E_UNKNOWN", String(err)) });
    });
    return true;
  });
  chrome.action.onClicked.addListener(() => {
    void chrome.runtime.openOptionsPage();
  });
  log("background worker ready (server mode)");
})();
//# sourceMappingURL=background.js.map
