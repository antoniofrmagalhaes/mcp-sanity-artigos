export const COOKIE_CONSENT_KEY = "nv_cookie_consent";
export const COOKIE_CONSENT_EVENT = "cookie-consent-updated";

export type CookieConsentState = "accepted" | "essential";

const VALID_CONSENT_VALUES: readonly CookieConsentState[] = ["accepted", "essential"];

function parseConsentValue(value: string | null): CookieConsentState | null {
  if (!value) {
    return null;
  }

  return VALID_CONSENT_VALUES.includes(value as CookieConsentState)
    ? (value as CookieConsentState)
    : null;
}

function readConsentFromCookie(): CookieConsentState | null {
  if (typeof document === "undefined") {
    return null;
  }

  const cookieEntry = document.cookie
    .split(";")
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith(`${COOKIE_CONSENT_KEY}=`));

  if (!cookieEntry) {
    return null;
  }

  const [, value] = cookieEntry.split("=");
  return parseConsentValue(value ?? null);
}

export function readCookieConsent(): CookieConsentState | null {
  if (typeof window === "undefined") {
    return null;
  }

  const localStorageValue = parseConsentValue(window.localStorage.getItem(COOKIE_CONSENT_KEY));

  if (localStorageValue) {
    return localStorageValue;
  }

  return readConsentFromCookie();
}

export function writeCookieConsent(consent: CookieConsentState) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(COOKIE_CONSENT_KEY, consent);
  document.cookie = `${COOKIE_CONSENT_KEY}=${consent}; Max-Age=31536000; Path=/; SameSite=Lax`;
  window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
}

export function subscribeCookieConsent(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  window.addEventListener(COOKIE_CONSENT_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);

  return () => {
    window.removeEventListener(COOKIE_CONSENT_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}
