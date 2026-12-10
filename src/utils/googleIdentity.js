const GOOGLE_GSI_SRC = "https://accounts.google.com/gsi/client";

let scriptPromise = null;
let initializedClientId = null;
let activeCredentialHandler = null;

/**
 * Loads the Google Identity Services script once and resolves when `window.google.accounts.id` is ready.
 */
export const loadGoogleIdentityScript = () => {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Google Identity Services requires a browser environment."));
  }

  if (window.google?.accounts?.id) {
    return Promise.resolve(window.google.accounts.id);
  }

  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise((resolve, reject) => {
    const existingScript = document.querySelector(`script[src="${GOOGLE_GSI_SRC}"]`);
    const script = existingScript || document.createElement("script");

    const cleanupListeners = () => {
      script.removeEventListener("load", handleLoad);
      script.removeEventListener("error", handleError);
    };

    const handleLoad = () => {
      cleanupListeners();
      if (window.google?.accounts?.id) {
        resolve(window.google.accounts.id);
      } else {
        scriptPromise = null;
        reject(new Error("Google Identity Services loaded without accounts API."));
      }
    };

    const handleError = () => {
      cleanupListeners();
      scriptPromise = null;
      reject(new Error("Failed to load Google Identity Services script."));
    };

    script.addEventListener("load", handleLoad);
    script.addEventListener("error", handleError);

    if (!existingScript) {
      script.src = GOOGLE_GSI_SRC;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
  });

  return scriptPromise;
};

/**
 * Registers the active credential callback so GIS only needs to be initialized once per client ID.
 */
export const setGoogleCredentialHandler = (handler) => {
  activeCredentialHandler = handler;
  return () => {
    if (activeCredentialHandler === handler) {
      activeCredentialHandler = null;
    }
  };
};

/**
 * Initializes Google Identity Services for the provided client ID if not already initialized.
 */
export const initializeGoogleIdentity = (clientId) => {
  const gsi = window.google?.accounts?.id;
  if (!gsi || !clientId) {
    return;
  }

  if (initializedClientId !== clientId) {
    gsi.initialize({
      client_id: clientId,
      callback: (response) => {
        activeCredentialHandler?.(response);
      }
    });
    initializedClientId = clientId;
  }
};

/**
 * Renders the official Google Sign-In button inside the target container element.
 */
export const renderGoogleSignInButton = (container, options) => {
  const gsi = window.google?.accounts?.id;
  if (!gsi || !container) {
    return;
  }

  container.innerHTML = "";
  gsi.renderButton(container, options);
};
