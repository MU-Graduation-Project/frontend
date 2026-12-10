import { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import GoogleIcon from "../../Images/devicon_google.png";
import { useGoogleAuthMutation } from "../../store/authApi";
import { applyAuthCredentials } from "../../store/authSlice";
import {
  initializeGoogleIdentity,
  loadGoogleIdentityScript,
  renderGoogleSignInButton,
  setGoogleCredentialHandler
} from "../../utils/googleIdentity";

const extractErrorMessage = (error) => {
  const apiMessage = error?.data?.message;
  if (Array.isArray(apiMessage)) {
    return apiMessage.join(", ");
  }
  return apiMessage || "Google authentication failed. Please try again.";
};

/**
 * Renders the "Continue with Google" option powered by Google Identity Services
 * and authenticates with the backend via RTK Query.
 */
function GoogleAuthButton({ onSuccess, disabled = false }) {
  const dispatch = useDispatch();
  const [googleAuth, { isLoading }] = useGoogleAuthMutation();
  const wrapperRef = useRef(null);
  const buttonContainerRef = useRef(null);
  const [gsiReady, setGsiReady] = useState(false);
  const [gsiError, setGsiError] = useState(null);

  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim() || "";
  const hasClientId = Boolean(clientId);

  const handleCredentialResponse = useCallback(
    async (credentialResponse) => {
      const credential = credentialResponse?.credential;
      if (!credential) {
        toast.info("Google sign-in was cancelled.");
        return;
      }

      try {
        const response = await googleAuth({ credential }).unwrap();

        if (!applyAuthCredentials(dispatch, response)) {
          toast.error("Invalid Google authentication response.");
          return;
        }

        onSuccess?.(response);
      } catch (error) {
        toast.error(extractErrorMessage(error));
      }
    },
    [dispatch, googleAuth, onSuccess]
  );

  useEffect(() => {
    return setGoogleCredentialHandler(handleCredentialResponse);
  }, [handleCredentialResponse]);

  useEffect(() => {
    if (!hasClientId) {
      return undefined;
    }

    let cancelled = false;
    const container = buttonContainerRef.current;

    loadGoogleIdentityScript()
      .then(() => {
        if (cancelled || !container || !wrapperRef.current) {
          return;
        }

        initializeGoogleIdentity(clientId);
        const containerWidth = wrapperRef.current.clientWidth || 350;
        const buttonWidth = Math.min(Math.max(containerWidth, 200), 400);

        renderGoogleSignInButton(container, {
          type: "standard",
          theme: "outline",
          size: "large",
          text: "continue_with",
          shape: "pill",
          logo_alignment: "center",
          width: buttonWidth
        });

        setGsiError(null);
        setGsiReady(true);
      })
      .catch(() => {
        if (!cancelled) {
          setGsiReady(false);
          setGsiError("Unable to load Google Sign-In. Please try again.");
        }
      });

    return () => {
      cancelled = true;
      if (container) {
        container.innerHTML = "";
      }
    };
  }, [clientId, hasClientId]);

  const handleFallbackClick = () => {
    if (!hasClientId) {
      toast.error("Google sign-in is not configured.");
      return;
    }

    if (gsiError) {
      toast.error(gsiError);
      return;
    }

    toast.info("Google Sign-In is loading. Please try again in a moment.");
  };

  const showGsiButton = hasClientId && gsiReady && !gsiError;

  return (
    <div ref={wrapperRef} className="w-full my-5">
      <div
        ref={buttonContainerRef}
        className={
          showGsiButton
            ? `w-full flex justify-center ${
                isLoading || disabled ? "pointer-events-none opacity-60" : ""
              }`
            : "hidden"
        }
      />

      {!showGsiButton && (
        <button
          type="button"
          onClick={handleFallbackClick}
          disabled={isLoading || disabled}
          className="flex justify-center gap-1 items-center text-[#633E2B] w-full py-2 font-[500] rounded-3xl border-[#633E2B] border-1 cursor-pointer disabled:opacity-60"
        >
          <img src={GoogleIcon} alt="Google icon" className="w-[20px] h-[20px]" />
          {isLoading ? "Signing in with Google..." : "Continue with Google"}
        </button>
      )}

      {showGsiButton && isLoading && (
        <p className="text-center text-xs text-[#7D6B60] mt-2">
          Signing in with Google...
        </p>
      )}
    </div>
  );
}

export default GoogleAuthButton;
