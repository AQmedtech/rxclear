/* ==========================================================================
   RxClear Accessibility Engine
   Manages 4 inclusive profiles, font scale, dyslexia reading ruler,
   Web Speech API read-aloud, and WCAG ARIA live announcements.
   ========================================================================== */

window.RxClearA11y = (function () {
  const STORAGE_KEY = "rxclear_a11y_prefs_v1";
  const FONT_SCALES = [100, 115, 130, 150];
  const SPEECH_RATES = [0.8, 1.0, 1.2];

  let state = {
    profile: "standard",
    fontScale: 100,
    rulerOn: false,
    speechRate: 1.0
  };

  let activeSpeakBtn = null;

  function loadPrefs() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && typeof saved === "object") {
        state = Object.assign({}, state, saved);
      }
    } catch (e) {
      // Ignore storage errors in restricted contexts
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function announce(message) {
    const liveEl = document.getElementById("a11y-live-region");
    if (!liveEl) return;
    liveEl.textContent = "";
    window.setTimeout(function () {
      liveEl.textContent = message;
    }, 40);
  }

  function applyState() {
    const root = document.documentElement;
    root.setAttribute("data-profile", state.profile);
    root.setAttribute("data-font-scale", String(state.fontScale));

    // Update profile buttons
    document.querySelectorAll("[data-set-profile]").forEach(function (btn) {
      const isSelected = btn.getAttribute("data-set-profile") === state.profile;
      btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
    });

    // Update ruler
    const ruler = document.getElementById("reading-ruler");
    const rulerBtn = document.getElementById("toggle-ruler-btn");
    if (ruler) {
      ruler.classList.toggle("is-active", state.rulerOn);
    }
    if (rulerBtn) {
      rulerBtn.setAttribute("aria-pressed", state.rulerOn ? "true" : "false");
    }

    // Update font scale display
    const scaleLabel = document.getElementById("font-scale-display");
    if (scaleLabel) {
      scaleLabel.textContent = state.fontScale + "%";
    }

    // Update speech speed button
    const speedBtn = document.getElementById("speech-speed-btn");
    if (speedBtn) {
      speedBtn.textContent = state.speechRate + "x";
      speedBtn.setAttribute("aria-label", "Voice read-aloud speed: " + state.speechRate + " times");
    }
  }

  function setProfile(profile) {
    state.profile = profile;
    // Automatically enable reading ruler for Dyslexia mode (user can still toggle off)
    if (profile === "dyslexia") {
      state.rulerOn = true;
    } else if (profile === "standard") {
      state.rulerOn = false;
    }
    savePrefs();
    applyState();

    const names = {
      standard: "Standard accessible mode",
      "low-vision": "Low-Vision high-contrast large-print mode",
      dyslexia: "Dyslexia-friendly spacing and reading ruler mode",
      adhd: "ADHD Focus one-step-at-a-time mode"
    };
    announce((names[profile] || profile) + " enabled.");
  }

  function stepFontScale(direction) {
    const idx = FONT_SCALES.indexOf(state.fontScale);
    const currentIdx = idx === -1 ? 0 : idx;
    const nextIdx = Math.max(0, Math.min(FONT_SCALES.length - 1, currentIdx + direction));
    state.fontScale = FONT_SCALES[nextIdx];
    savePrefs();
    applyState();
    announce("Text size set to " + state.fontScale + " percent.");
  }

  function toggleRuler() {
    state.rulerOn = !state.rulerOn;
    savePrefs();
    applyState();
    announce(state.rulerOn ? "Reading ruler turned on." : "Reading ruler turned off.");
  }

  function cycleSpeechRate() {
    const idx = SPEECH_RATES.indexOf(state.speechRate);
    const nextIdx = (idx + 1) % SPEECH_RATES.length;
    state.speechRate = SPEECH_RATES[nextIdx];
    savePrefs();
    applyState();
    announce("Voice speed set to " + state.speechRate + "x.");
  }

  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (activeSpeakBtn) {
      activeSpeakBtn.setAttribute("aria-pressed", "false");
      const defaultLabel = activeSpeakBtn.getAttribute("data-default-label") || "Listen";
      activeSpeakBtn.textContent = defaultLabel;
      activeSpeakBtn = null;
    }
  }

  function speakText(text, triggerBtn) {
    if (!("speechSynthesis" in window)) {
      announce("Voice read-aloud is not supported in this browser.");
      return;
    }

    // If clicking the currently speaking button, stop it
    if (triggerBtn && activeSpeakBtn === triggerBtn) {
      stopSpeaking();
      announce("Stopped reading aloud.");
      return;
    }

    stopSpeaking();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = state.speechRate;
    utterance.pitch = 1.0;

    if (triggerBtn) {
      activeSpeakBtn = triggerBtn;
      if (!triggerBtn.getAttribute("data-default-label")) {
        triggerBtn.setAttribute("data-default-label", triggerBtn.textContent.trim());
      }
      triggerBtn.setAttribute("aria-pressed", "true");
      triggerBtn.textContent = "Stop Audio";
    }

    utterance.onend = function () {
      stopSpeaking();
    };
    utterance.onerror = function () {
      stopSpeaking();
    };

    window.speechSynthesis.speak(utterance);
  }

  function init() {
    loadPrefs();
    applyState();

    // Profile buttons
    document.querySelectorAll("[data-set-profile]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setProfile(btn.getAttribute("data-set-profile"));
      });
    });

    // Font scale buttons
    const decBtn = document.getElementById("font-dec-btn");
    const incBtn = document.getElementById("font-inc-btn");
    if (decBtn) decBtn.addEventListener("click", function () { stepFontScale(-1); });
    if (incBtn) incBtn.addEventListener("click", function () { stepFontScale(1); });

    // Ruler toggle & mouse tracking
    const rulerBtn = document.getElementById("toggle-ruler-btn");
    if (rulerBtn) rulerBtn.addEventListener("click", toggleRuler);

    const ruler = document.getElementById("reading-ruler");
    if (ruler) {
      document.addEventListener("mousemove", function (e) {
        if (!state.rulerOn) return;
        ruler.style.top = Math.max(0, e.clientY - 27) + "px";
      });
    }

    // Speech speed button
    const speedBtn = document.getElementById("speech-speed-btn");
    if (speedBtn) speedBtn.addEventListener("click", cycleSpeechRate);

    // Stop speech on page unload
    window.addEventListener("beforeunload", stopSpeaking);
  }

  return {
    init: init,
    announce: announce,
    speakText: speakText,
    stopSpeaking: stopSpeaking
  };
})();
