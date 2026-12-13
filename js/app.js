/* ==========================================================================
   RxClear Main Application Controller
   Connects clinical cases, custom on-device parser, cognitive load slider,
   daily medication tracker, red-flag triage, and Teach-Back comprehension quiz.
   ========================================================================== */

(function () {
  const CHECKS_STORAGE_KEY = "rxclear_med_checks_v1";
  const TAB_IDS = ["summary", "schedule", "redflags", "teachback"];

  const SLOTS = [
    { key: "morning", label: "Morning", time: "7:00 – 9:00 AM", icon: "☀️" },
    { key: "afternoon", label: "Afternoon", time: "12:00 – 2:00 PM", icon: "🌤️" },
    { key: "evening", label: "Evening", time: "6:00 – 8:00 PM", icon: "🌆" },
    { key: "bedtime", label: "Bedtime", time: "9:30 – 11:00 PM", icon: "🌙" },
    { key: "as-needed", label: "As Needed (PRN)", time: "Only for symptoms", icon: "⚡" }
  ];

  let activeCase = window.RXCLEAR_CASES[0];
  let activeTab = "summary";
  let readingLevel = 2; // 1 = Original Clinical, 2 = Plain Language, 3 = Ultra-Simple
  let medChecks = {};
  let quizAnswers = {};

  function loadMedChecks() {
    try {
      medChecks = JSON.parse(localStorage.getItem(CHECKS_STORAGE_KEY) || "{}");
    } catch (e) {
      medChecks = {};
    }
  }

  function saveMedChecks() {
    try {
      localStorage.setItem(CHECKS_STORAGE_KEY, JSON.stringify(medChecks));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getMedSvg(form) {
    if (form === "inhaler") {
      return (
        '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<path d="M9 3h6v9l3 2v5H8v-5l1-2V3z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M10 7h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
        "</svg>"
      );
    }
    return (
      '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-35 12 12)" stroke="currentColor" stroke-width="2"/>' +
      '<line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" stroke-width="2"/>' +
      "</svg>"
    );
  }

  /* ------------------------------------------------------------------------
     Render Case Picker Cards
     ------------------------------------------------------------------------ */
  function renderCasePicker() {
    const grid = document.getElementById("case-grid");
    if (!grid) return;

    let html = "";
    window.RXCLEAR_CASES.forEach(function (c) {
      const isSelected = activeCase.id === c.id;
      html +=
        '<button type="button" class="case-card" data-case-id="' +
        escapeHtml(c.id) +
        '" aria-pressed="' +
        (isSelected ? "true" : "false") +
        '">' +
        '<span class="case-tag">' +
        escapeHtml(c.specialty) +
        "</span>" +
        '<span class="case-name">' +
        escapeHtml(c.title) +
        "</span>" +
        '<span class="case-meta">' +
        escapeHtml(c.subtitle) +
        "</span>" +
        "</button>";
    });

    const isCustom = activeCase.id === "custom-note";
    html +=
      '<button type="button" class="case-card" data-case-id="custom-toggle" aria-pressed="' +
      (isCustom ? "true" : "false") +
      '">' +
      '<span class="case-tag">Custom Note</span>' +
      '<span class="case-name">Paste Your Own Prescription</span>' +
      '<span class="case-meta">Decode any discharge note privately in-browser</span>' +
      "</button>";

    grid.innerHTML = html;

    grid.querySelectorAll("[data-case-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-case-id");
        const customPanel = document.getElementById("custom-input-panel");

        if (id === "custom-toggle") {
          if (customPanel) {
            customPanel.hidden = false;
            const textarea = document.getElementById("custom-note-input");
            if (textarea) textarea.focus();
          }
          return;
        }

        if (customPanel) customPanel.hidden = true;
        const found = window.RXCLEAR_CASES.find(function (item) {
          return item.id === id;
        });
        if (found) {
          selectCase(found);
        }
      });
    });
  }

  function selectCase(caseObj) {
    window.RxClearA11y.stopSpeaking();
    activeCase = caseObj;
    quizAnswers = {};
    renderCasePicker();
    renderWorkspace();
    window.RxClearA11y.announce("Loaded care plan: " + caseObj.title);
  }

  /* ------------------------------------------------------------------------
     Tab Navigation (With Full WAI-ARIA Arrow-Key Support)
     ------------------------------------------------------------------------ */
  function setActiveTab(tabId) {
    window.RxClearA11y.stopSpeaking();
    activeTab = tabId;

    document.querySelectorAll(".tab-btn").forEach(function (btn) {
      const selected = btn.getAttribute("data-tab") === tabId;
      btn.setAttribute("aria-selected", selected ? "true" : "false");
      btn.setAttribute("tabindex", selected ? "0" : "-1");
    });

    document.querySelectorAll(".tab-panel").forEach(function (panel) {
      const match = panel.getAttribute("data-panel") === tabId;
      panel.hidden = !match;
    });

    // Update ADHD step indicator
    const stepNum = TAB_IDS.indexOf(tabId) + 1;
    const stepLabel = document.getElementById("adhd-step-label");
    if (stepLabel) {
      stepLabel.textContent = "Focus Step " + stepNum + " of " + TAB_IDS.length;
    }
    const prevBtn = document.getElementById("adhd-prev-btn");
    const nextBtn = document.getElementById("adhd-next-btn");
    if (prevBtn) prevBtn.disabled = stepNum === 1;
    if (nextBtn) nextBtn.disabled = stepNum === TAB_IDS.length;
  }

  /* ------------------------------------------------------------------------
     Render Active Workspace
     ------------------------------------------------------------------------ */
  function renderWorkspace() {
    // Header & Print Header
    const titleEl = document.getElementById("workspace-case-title");
    const subEl = document.getElementById("workspace-case-subtitle");
    const printTitle = document.getElementById("print-card-title");
    const printDate = document.getElementById("print-card-date");

    if (titleEl) titleEl.textContent = activeCase.title;
    if (subEl) subEl.textContent = activeCase.patientSummary;
    if (printTitle) printTitle.textContent = "RxClear Accessible Care Card — " + activeCase.title;
    if (printDate) {
      printDate.textContent =
        "Generated privately on " + new Date().toLocaleDateString() + " • Keep near your medicines";
    }

    renderSummaryPanel();
    renderSchedulePanel();
    renderRedFlagsPanel();
    renderTeachBackPanel();
  }

  /* ------------------------------------------------------------------------
     Panel 1: Plain-Language Summary + Cognitive Load Slider + Jargon Chips
     ------------------------------------------------------------------------ */
  function renderSummaryPanel() {
    const levelLabel = document.getElementById("reading-level-label");
    const contentBox = document.getElementById("summary-dynamic-content");
    const jargonGrid = document.getElementById("jargon-grid");
    const jargonCount = document.getElementById("jargon-count");

    const labels = {
      1: "Level 1: Original Clinical Note",
      2: "Level 2: Plain Language (Recommended)",
      3: "Level 3: Ultra-Simple Step-by-Step"
    };
    if (levelLabel) levelLabel.textContent = labels[readingLevel];

    if (contentBox) {
      if (readingLevel === 1) {
        contentBox.innerHTML =
          '<div class="clinical-raw-note">' + escapeHtml(activeCase.originalNote) + "</div>";
      } else {
        const list = readingLevel === 2 ? activeCase.plainLanguage : activeCase.ultraSimple;
        contentBox.innerHTML =
          '<ol class="plain-steps-list">' +
          list
            .map(function (item) {
              return "<li>" + escapeHtml(item) + "</li>";
            })
            .join("") +
          "</ol>";
      }
    }

    // Jargon Decoder
    const detected = window.RxClearParser.extractJargon(activeCase.originalNote);
    if (jargonCount) {
      jargonCount.textContent = detected.length + " medical terms decoded";
    }
    if (jargonGrid) {
      if (detected.length === 0) {
        jargonGrid.innerHTML =
          '<p class="section-hint">No dense medical abbreviations detected in this note.</p>';
      } else {
        jargonGrid.innerHTML = detected
          .map(function (item) {
            return (
              '<div class="jargon-chip">' +
              '<span class="jargon-term">' +
              escapeHtml(item.term) +
              "</span>" +
              '<p class="jargon-meaning">' +
              escapeHtml(item.meaning) +
              "</p>" +
              "</div>"
            );
          })
          .join("");
      }
    }
  }

  /* ------------------------------------------------------------------------
     Panel 2: Visual Daily Medication Schedule
     ------------------------------------------------------------------------ */
  function renderSchedulePanel() {
    const grid = document.getElementById("timeline-grid");
    if (!grid) return;

    const scheduledMeds = activeCase.medications.filter(function (m) {
      return m.slot !== "as-needed";
    });
    const takenCount = scheduledMeds.filter(function (m) {
      return Boolean(medChecks[activeCase.id + ":" + m.id]);
    }).length;

    const pct = scheduledMeds.length > 0 ? Math.round((takenCount / scheduledMeds.length) * 100) : 0;
    const progressText = document.getElementById("med-progress-text");
    const progressFill = document.getElementById("med-progress-fill");
    if (progressText) {
      progressText.textContent =
        scheduledMeds.length > 0
          ? takenCount + " of " + scheduledMeds.length + " scheduled doses checked off today (" + pct + "%)"
          : "Review your medicine cards below";
    }
    if (progressFill) {
      progressFill.style.width = pct + "%";
    }

    // Show only slots that have meds (plus Morning & Evening always visible for clear structure)
    const visibleSlots = SLOTS.filter(function (slot) {
      const count = activeCase.medications.filter(function (m) {
        return m.slot === slot.key;
      }).length;
      return count > 0 || slot.key === "morning" || slot.key === "evening";
    });

    grid.innerHTML = visibleSlots
      .map(function (slot) {
        const meds = activeCase.medications.filter(function (m) {
          return m.slot === slot.key;
        });

        const cardsHtml =
          meds.length === 0
            ? '<p class="empty-slot-msg">No medicines scheduled for this time.</p>'
            : meds
                .map(function (med) {
                  const checkKey = activeCase.id + ":" + med.id;
                  const isTaken = Boolean(medChecks[checkKey]);
                  const speakPayload =
                    med.name + ", " + med.dose + ". " + med.purpose + ". Important rule: " + med.rule;

                  return (
                    '<article class="med-card ' +
                    (isTaken ? "is-taken" : "") +
                    '">' +
                    '<div class="med-card-top">' +
                    "<div>" +
                    '<h4 class="med-name">' +
                    escapeHtml(med.name) +
                    "</h4>" +
                    '<div class="med-dose">' +
                    escapeHtml(med.dose) +
                    "</div>" +
                    "</div>" +
                    '<span style="color: var(--brand-primary);" aria-hidden="true">' +
                    getMedSvg(med.form) +
                    "</span>" +
                    "</div>" +
                    '<p class="med-purpose">' +
                    escapeHtml(med.purpose) +
                    "</p>" +
                    '<div class="med-rule-badge">★ ' +
                    escapeHtml(med.rule) +
                    "</div>" +
                    (med.missedDose
                      ? '<details class="missed-dose-details no-print">' +
                        "<summary>What if I miss a dose?</summary>" +
                        "<p>" +
                        escapeHtml(med.missedDose) +
                        "</p>" +
                        "</details>"
                      : "") +
                    '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
                    '<label class="med-check-label" style="border-top:none;padding-top:4px;margin-top:0;">' +
                    '<input type="checkbox" data-med-check="' +
                    escapeHtml(checkKey) +
                    '" ' +
                    (isTaken ? "checked" : "") +
                    " />" +
                    "<span>" +
                    (isTaken ? "Taken today" : "Mark as taken") +
                    "</span>" +
                    "</label>" +
                    '<button type="button" class="speak-btn" data-speak-text="' +
                    escapeHtml(speakPayload) +
                    '">🔊 Listen</button>' +
                    "</div>" +
                    "</article>"
                  );
                })
                .join("");

        return (
          '<section class="slot-column" aria-label="' +
          escapeHtml(slot.label) +
          ' medications">' +
          '<div class="slot-header">' +
          '<h3 class="slot-title"><span aria-hidden="true">' +
          slot.icon +
          "</span> " +
          escapeHtml(slot.label) +
          "</h3>" +
          '<span class="slot-time">' +
          escapeHtml(slot.time) +
          "</span>" +
          "</div>" +
          cardsHtml +
          "</section>"
        );
      })
      .join("");

    // Bind checkboxes
    grid.querySelectorAll("[data-med-check]").forEach(function (input) {
      input.addEventListener("change", function () {
        const key = input.getAttribute("data-med-check");
        medChecks[key] = input.checked;
        saveMedChecks();
        renderSchedulePanel();
        window.RxClearA11y.announce(input.checked ? "Marked dose as taken." : "Unmarked dose.");
      });
    });

    bindSpeakButtons(grid);
  }

  /* ------------------------------------------------------------------------
     Panel 3: Colorblind-Safe Red Flags & Follow-Up
     ------------------------------------------------------------------------ */
  function renderRedFlagsPanel() {
    const emergencyList = document.getElementById("emergency-flags-list");
    const clinicList = document.getElementById("clinic-flags-list");
    const followUpText = document.getElementById("followup-text");

    if (emergencyList) {
      emergencyList.innerHTML = activeCase.redFlagsEmergency
        .map(function (item) {
          return "<li>" + escapeHtml(item) + "</li>";
        })
        .join("");
    }

    if (clinicList) {
      clinicList.innerHTML = activeCase.redFlagsClinic
        .map(function (item) {
          return "<li>" + escapeHtml(item) + "</li>";
        })
        .join("");
    }

    if (followUpText) {
      followUpText.textContent = activeCase.followUp;
    }
  }

  /* ------------------------------------------------------------------------
     Panel 4: Clinical Teach-Back Comprehension Check
     ------------------------------------------------------------------------ */
  function renderTeachBackPanel() {
    const container = document.getElementById("teachback-list");
    if (!container) return;

    container.innerHTML = activeCase.teachBack
      .map(function (q, qIdx) {
        const chosen = quizAnswers[qIdx];
        const isAnswered = typeof chosen === "number";
        const isRight = chosen === q.correctIndex;

        const optionsHtml = q.options
          .map(function (opt, oIdx) {
            let cls = "quiz-option-btn";
            if (isAnswered) {
              if (oIdx === q.correctIndex) cls += " is-correct";
              else if (oIdx === chosen) cls += " is-wrong";
            }
            return (
              '<button type="button" class="' +
              cls +
              '" data-q="' +
              qIdx +
              '" data-opt="' +
              oIdx +
              '">' +
              escapeHtml(opt) +
              "</button>"
            );
          })
          .join("");

        const feedbackHtml = isAnswered
          ? '<div class="quiz-feedback ' +
            (isRight ? "is-correct" : "is-wrong") +
            '" role="status">' +
            (isRight ? "✓ " : "↻ Let's double-check: ") +
            escapeHtml(q.explanation) +
            "</div>"
          : "";

        return (
          '<article class="quiz-card">' +
          '<div class="quiz-question-row">' +
          '<h4 class="quiz-question">Question ' +
          (qIdx + 1) +
          ": " +
          escapeHtml(q.question) +
          "</h4>" +
          '<button type="button" class="speak-btn" data-speak-text="' +
          escapeHtml(q.question + ". Options: " + q.options.join(". Or, ")) +
          '">🔊 Listen</button>' +
          "</div>" +
          '<div class="quiz-options">' +
          optionsHtml +
          "</div>" +
          feedbackHtml +
          "</article>"
        );
      })
      .join("");

    container.querySelectorAll(".quiz-option-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const qIdx = Number(btn.getAttribute("data-q"));
        const oIdx = Number(btn.getAttribute("data-opt"));
        quizAnswers[qIdx] = oIdx;
        renderTeachBackPanel();

        const q = activeCase.teachBack[qIdx];
        const correct = oIdx === q.correctIndex;
        window.RxClearA11y.announce((correct ? "Correct. " : "Review needed. ") + q.explanation);
      });
    });

    bindSpeakButtons(container);
  }

  function bindSpeakButtons(rootEl) {
    (rootEl || document).querySelectorAll("[data-speak-text]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.RxClearA11y.speakText(btn.getAttribute("data-speak-text"), btn);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Initialize Application
     ------------------------------------------------------------------------ */
  function init() {
    loadMedChecks();
    window.RxClearA11y.init();

    // Tabs + Arrow key accessibility
    const tabBtns = Array.from(document.querySelectorAll(".tab-btn"));
    tabBtns.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        setActiveTab(btn.getAttribute("data-tab"));
      });
      btn.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          const next = tabBtns[(idx + 1) % tabBtns.length];
          next.focus();
          setActiveTab(next.getAttribute("data-tab"));
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = tabBtns[(idx - 1 + tabBtns.length) % tabBtns.length];
          prev.focus();
          setActiveTab(prev.getAttribute("data-tab"));
        }
      });
    });

    // ADHD Focus Stepper buttons
    const adhdPrev = document.getElementById("adhd-prev-btn");
    const adhdNext = document.getElementById("adhd-next-btn");
    if (adhdPrev) {
      adhdPrev.addEventListener("click", function () {
        const idx = TAB_IDS.indexOf(activeTab);
        if (idx > 0) setActiveTab(TAB_IDS[idx - 1]);
      });
    }
    if (adhdNext) {
      adhdNext.addEventListener("click", function () {
        const idx = TAB_IDS.indexOf(activeTab);
        if (idx < TAB_IDS.length - 1) setActiveTab(TAB_IDS[idx + 1]);
      });
    }

    // Cognitive Load Slider
    const slider = document.getElementById("reading-level-slider");
    if (slider) {
      slider.addEventListener("input", function () {
        readingLevel = Number(slider.value);
        renderSummaryPanel();
        window.RxClearA11y.announce("Reading simplicity set to level " + readingLevel + " of 3.");
      });
    }

    // Read Summary Aloud button
    const speakSummaryBtn = document.getElementById("speak-summary-btn");
    if (speakSummaryBtn) {
      speakSummaryBtn.addEventListener("click", function () {
        const text =
          readingLevel === 1
            ? activeCase.originalNote
            : (readingLevel === 2 ? activeCase.plainLanguage : activeCase.ultraSimple).join(" ");
        window.RxClearA11y.speakText(text, speakSummaryBtn);
      });
    }

    // Read Emergency & Clinic Flags Aloud
    const speakEmergencyBtn = document.getElementById("speak-emergency-btn");
    if (speakEmergencyBtn) {
      speakEmergencyBtn.addEventListener("click", function () {
        window.RxClearA11y.speakText(
          "Go to the Emergency Room right away if you have: " + activeCase.redFlagsEmergency.join(". "),
          speakEmergencyBtn
        );
      });
    }

    const speakClinicBtn = document.getElementById("speak-clinic-btn");
    if (speakClinicBtn) {
      speakClinicBtn.addEventListener("click", function () {
        window.RxClearA11y.speakText(
          "Call your clinic or doctor if you notice: " + activeCase.redFlagsClinic.join(". "),
          speakClinicBtn
        );
      });
    }

    // Reset daily checkboxes
    const resetChecksBtn = document.getElementById("reset-checks-btn");
    if (resetChecksBtn) {
      resetChecksBtn.addEventListener("click", function () {
        activeCase.medications.forEach(function (m) {
          delete medChecks[activeCase.id + ":" + m.id];
        });
        saveMedChecks();
        renderSchedulePanel();
        window.RxClearA11y.announce("Daily medication checkboxes reset.");
      });
    }

    // Print Care Card
    const printBtn = document.getElementById("print-card-btn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    // Toast helper
    let toastTimer = null;
    function showToast(msg) {
      const toast = document.getElementById("toast-banner");
      if (!toast) return;
      toast.textContent = msg;
      toast.hidden = false;
      window.RxClearA11y.announce(msg);
      if (toastTimer) window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(function () {
        toast.hidden = true;
      }, 3400);
    }

    // One-Click Copy for Family Caregiver (WhatsApp / SMS)
    function copyCaregiverPlan() {
      const lines = [
        "RXCLEAR CARE PLAN: " + activeCase.title,
        "--------------------------------",
        "PLAIN SUMMARY:",
        activeCase.ultraSimple
          .map(function (s, i) {
            return i + 1 + ". " + s;
          })
          .join("\n"),
        "",
        "EMERGENCY RED FLAGS (Go to ER Now):",
        activeCase.redFlagsEmergency
          .map(function (r) {
            return "- " + r;
          })
          .join("\n"),
        "",
        "FOLLOW-UP:",
        activeCase.followUp
      ];
      const payload = lines.join("\n");

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(payload)
          .then(function () {
            showToast("Copied care plan — ready to paste into WhatsApp or SMS!");
          })
          .catch(function () {
            fallbackCopy(payload);
          });
      } else {
        fallbackCopy(payload);
      }
    }

    function fallbackCopy(text) {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try {
        document.execCommand("copy");
        showToast("Copied care plan — ready to paste into WhatsApp or SMS!");
      } catch (e) {
        showToast("Could not copy automatically — please use Print Care Card.");
      }
      document.body.removeChild(helper);
    }

    const copyCaregiverBtn = document.getElementById("copy-caregiver-btn");
    if (copyCaregiverBtn) {
      copyCaregiverBtn.addEventListener("click", copyCaregiverPlan);
    }

    // Voice-to-Text Dictation for Custom Note Mode
    const dictateBtn = document.getElementById("dictate-custom-btn");
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;
    let isListening = false;

    if (dictateBtn) {
      dictateBtn.addEventListener("click", function () {
        const textareaEl = document.getElementById("custom-note-input");
        if (!SpeechRec) {
          showToast("Voice dictation is supported in Chrome and Edge browsers.");
          return;
        }
        if (isListening && recognition) {
          recognition.stop();
          return;
        }
        recognition = new SpeechRec();
        recognition.lang = "en-US";
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = function () {
          isListening = true;
          dictateBtn.classList.add("is-listening");
          dictateBtn.setAttribute("aria-pressed", "true");
          dictateBtn.textContent = "⏹️ Stop Dictating";
          showToast("Listening... speak your prescription or discharge note clearly.");
        };

        recognition.onresult = function (event) {
          const transcript = event.results[0][0].transcript;
          if (textareaEl) {
            textareaEl.value = (textareaEl.value ? textareaEl.value.trim() + "\n" : "") + transcript;
            textareaEl.focus();
          }
          showToast("Voice note added! Click Translate to build your care plan.");
        };

        recognition.onerror = function () {
          showToast("Could not hear audio — check microphone permissions and try again.");
        };

        recognition.onend = function () {
          isListening = false;
          dictateBtn.classList.remove("is-listening");
          dictateBtn.setAttribute("aria-pressed", "false");
          dictateBtn.textContent = "🎙️ Dictate Note";
        };

        recognition.start();
      });
    }

    // Keyboard Shortcuts Modal & Global Shortcuts
    const shortcutsModal = document.getElementById("shortcuts-modal");
    const openShortcutsBtn = document.getElementById("open-shortcuts-btn");
    const closeShortcutsBtn = document.getElementById("close-shortcuts-btn");

    function setShortcutsModal(open) {
      if (!shortcutsModal) return;
      shortcutsModal.hidden = !open;
      if (open && closeShortcutsBtn) {
        closeShortcutsBtn.focus();
      } else if (!open && openShortcutsBtn) {
        openShortcutsBtn.focus();
      }
    }

    if (openShortcutsBtn) {
      openShortcutsBtn.addEventListener("click", function () {
        setShortcutsModal(true);
      });
    }
    if (closeShortcutsBtn) {
      closeShortcutsBtn.addEventListener("click", function () {
        setShortcutsModal(false);
      });
    }
    if (shortcutsModal) {
      shortcutsModal.addEventListener("click", function (e) {
        if (e.target === shortcutsModal) setShortcutsModal(false);
      });
    }

    document.addEventListener("keydown", function (e) {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || e.ctrlKey || e.metaKey || e.altKey) {
        return;
      }
      if (e.key === "Escape" && shortcutsModal && !shortcutsModal.hidden) {
        setShortcutsModal(false);
        return;
      }
      if (e.key === "?") {
        e.preventDefault();
        setShortcutsModal(shortcutsModal ? shortcutsModal.hidden : false);
      } else if (e.key === "1") {
        setActiveTab("summary");
      } else if (e.key === "2") {
        setActiveTab("schedule");
      } else if (e.key === "3") {
        setActiveTab("redflags");
      } else if (e.key === "4") {
        setActiveTab("teachback");
      } else if (e.key.toLowerCase() === "c") {
        copyCaregiverPlan();
      } else if (e.key.toLowerCase() === "p") {
        window.print();
      }
    });

    // Custom Prescription Parser Form
    const parseBtn = document.getElementById("parse-custom-btn");
    const sampleFillBtn = document.getElementById("fill-sample-custom-btn");
    const textarea = document.getElementById("custom-note-input");

    if (sampleFillBtn && textarea) {
      sampleFillBtn.addEventListener("click", function () {
        textarea.value =
          "DISCHARGE RX — DX: Community-Acquired Pneumonia & HTN.\n" +
          "1. Azithromycin 500mg PO QD PC x5d. Complete full course.\n" +
          "2. Amlodipine 5mg PO QAM for BP control. Monitor for ankle edema or dizziness.\n" +
          "3. Acetaminophen 500mg PO q6h PRN fever or chest soreness.\n" +
          "PLAN: Return to ED STAT for worsening SOB, chest pain, or high fever. RTC f/u in 7 days.";
        textarea.focus();
      });
    }

    if (parseBtn && textarea) {
      parseBtn.addEventListener("click", function () {
        const raw = textarea.value.trim();
        if (!raw) {
          window.RxClearA11y.announce("Please paste a prescription or discharge note first.");
          textarea.focus();
          return;
        }
        const parsed = window.RxClearParser.parseCustomNote(raw);
        selectCase(parsed);
        setActiveTab("summary");
      });
    }

    // Initial render
    renderCasePicker();
    renderWorkspace();
    setActiveTab("summary");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
