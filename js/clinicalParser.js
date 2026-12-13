/* ==========================================================================
   RxClear On-Device Clinical Sig & Discharge Note Parser
   100% Privacy-First: Runs entirely inside the user's browser (zero API calls)
   ========================================================================== */

window.RxClearParser = (function () {
  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  /**
   * Scans any clinical note and returns all detected medical abbreviations/jargon
   * with plain-language explanations from the clinical glossary.
   */
  function extractJargon(text) {
    const glossary = window.RXCLEAR_GLOSSARY || {};
    const found = [];
    const seen = new Set();

    Object.keys(glossary).forEach(function (term) {
      const pattern = new RegExp("\\b" + escapeRegex(term) + "\\b", term.length <= 4 ? "g" : "gi");
      if (pattern.test(text) && !seen.has(term.toLowerCase())) {
        seen.add(term.toLowerCase());
        found.push({ term: term, meaning: glossary[term] });
      }
    });

    return found;
  }

  /**
   * Translates a single prescription or discharge line into plain English.
   */
  function humanizeLine(line) {
    let out = line.trim();
    const replacements = [
      [/\bPO\b/g, "by mouth"],
      [/\bBID\b/g, "twice a day (morning & evening)"],
      [/\bTID\b/g, "three times a day"],
      [/\bQID\b/g, "four times a day"],
      [/\bQD\b/g, "once a day"],
      [/\bQHS\b/g, "every night at bedtime"],
      [/\bQAM\b/g, "every morning"],
      [/\bPRN\b/g, "as needed for"],
      [/\bPC\b/g, "with food"],
      [/\bAC\b/g, "before meals"],
      [/\bINH\b/g, "inhaled"],
      [/\bSOB\b/g, "shortness of breath"],
      [/\bHTN\b/g, "high blood pressure"],
      [/\bBP\b/g, "blood pressure"],
      [/\bedema\b/gi, "swelling (edema)"],
      [/\bT2DM\b|\bDM2\b/g, "Type 2 diabetes"],
      [/\bCHF\b|\bHFrEF\b/g, "heart failure"],
      [/\bRTC\b/g, "Return to clinic"],
      [/\bf\/u\b/gi, "follow-up"],
      [/\bED\b/g, "Emergency Room"],
      [/\bSTAT\b/g, "immediately"],
      [/\bx(\d+)d\b/gi, "for $1 full days"],
      [/\bq(\d+(?:-\d+)?)h\b/gi, "every $1 hours"]
    ];

    replacements.forEach(function (pair) {
      out = out.replace(pair[0], pair[1]);
    });

    // Clean up any accidental double "for for" after PRN expansion
    out = out.replace(/\bas needed for for\b/gi, "as needed for");
    return out;
  }

  /**
   * Parses a user-pasted custom prescription / discharge note into a full
   * RxClear accessible care plan object.
   */
  function parseCustomNote(rawText) {
    const cleaned = (rawText || "").trim();
    const lines = cleaned
      .split(/\r?\n/)
      .map(function (l) {
        return l.trim();
      })
      .filter(Boolean);

    const medications = [];
    const plainLines = [];
    const ultraSimple = [];
    const emergencyFlags = [];
    const clinicFlags = [];

    const medRegex =
      /^(?:\d+[\.\)]\s*|[-•]\s*)?([A-Za-z][A-Za-z0-9\-\/ ]{2,28}?)\s+(\d+(?:\.\d+)?(?:\s*\/\s*\d+)?\s*(?:mg|mcg|g|mL|units?|puffs?|tabs?|caps?|drops?))/i;

    lines.forEach(function (line, idx) {
      const humanized = humanizeLine(line);
      plainLines.push(humanized);

      // Detect red flag sentences
      if (/\b(ED|ER|emergency|STAT|chest pain|trouble breathing|swelling|faint|syncope|fever|pus|cyanosis|severe)\b/i.test(line)) {
        emergencyFlags.push(humanized);
      } else if (/\b(call clinic|monitor|watch for|cough|dizziness|weight gain|rash|diarrhea)\b/i.test(line)) {
        clinicFlags.push(humanized);
      }

      // Detect medication lines
      const match = line.match(medRegex);
      if (match) {
        const medName = match[1].trim();
        const dose = match[2].trim();
        const upper = line.toUpperCase();
        const isInhaler = /\bINH\b|\bPUFF/i.test(line);
        const form = isInhaler ? "inhaler" : "pill";

        let rule = "Take as directed by your care team";
        if (/\bPC\b|with food|with meal/i.test(line)) {
          rule = "Take WITH food or a meal";
        } else if (/\bAC\b|before meal|empty stomach/i.test(line)) {
          rule = "Take BEFORE eating";
        } else if (/rinse/i.test(line)) {
          rule = "Rinse mouth with water after use";
        } else if (/\bPRN\b|as needed/i.test(line)) {
          rule = "Use ONLY when needed for symptoms";
        }

        const slots = [];
        if (/\bPRN\b|as needed/i.test(line)) {
          slots.push("as-needed");
        } else if (/\bBID\b|twice/i.test(line)) {
          slots.push("morning", "evening");
        } else if (/\bTID\b|three times/i.test(line)) {
          slots.push("morning", "afternoon", "evening");
        } else if (/\bQID\b|four times/i.test(line)) {
          slots.push("morning", "afternoon", "evening", "bedtime");
        } else if (/\bQHS\b|bedtime|night/i.test(line)) {
          slots.push("bedtime");
        } else {
          slots.push("morning");
        }

        slots.forEach(function (slot) {
          medications.push({
            id: "custom-" + idx + "-" + slot,
            name: medName,
            dose: dose,
            form: form,
            slot: slot,
            purpose: humanized,
            rule: rule,
            missedDose:
              slot === "as-needed"
                ? "This medicine is taken only when needed for symptoms — no schedule to catch up on."
                : "Take as soon as you remember unless it is almost time for your next dose. Never double up — ask your pharmacist if unsure."
          });
        });

        ultraSimple.push(
          medName + " (" + dose + "): " + slots.join(" & ").replace("as-needed", "as needed") + " — " + rule + "."
        );
      }
    });

    if (ultraSimple.length === 0) {
      plainLines.slice(0, 5).forEach(function (l) {
        ultraSimple.push(l);
      });
    }

    if (emergencyFlags.length === 0) {
      emergencyFlags.push(
        "Trouble breathing, swelling of the face or throat, chest pain, or fainting",
        "Any sudden, severe worsening of your symptoms"
      );
    }

    if (clinicFlags.length === 0) {
      clinicFlags.push(
        "Side effects that make it hard to keep taking your medicine",
        "Questions about timing, missed doses, or refills"
      );
    }

    // Build dynamic Teach-Back questions from parsed medications
    const firstMed = medications[0];
    const teachBack = [
      {
        question: firstMed
          ? "What is the key safety rule for " + firstMed.name + "?"
          : "Where is your medical note processed in RxClear?",
        options: firstMed
          ? [
              firstMed.rule,
              "Stop taking it as soon as you feel a little better",
              "Double the dose if you miss one"
            ]
          : [
              "100% privately inside your browser (never uploaded)",
              "Posted publicly online",
              "Sent to an external ad server"
            ],
        correctIndex: 0,
        explanation: firstMed
          ? "Correct! Following the specific rule for " + firstMed.name + " keeps it safe and effective."
          : "Correct! Your privacy is always protected."
      },
      {
        question: "What should you do if you have chest pain, throat swelling, or severe trouble breathing?",
        options: [
          "Wait until next week's clinic visit",
          "Go to the Emergency Room or call emergency services right away",
          "Take an extra dose of medicine"
        ],
        correctIndex: 1,
        explanation: "Spot on. Always seek immediate emergency care for severe red-flag symptoms."
      }
    ];

    return {
      id: "custom-note",
      specialty: "Custom Parsed Note",
      title: "Your Translated Discharge & Prescription Plan",
      subtitle:
        medications.length > 0
          ? medications.length + " scheduled dose card(s) extracted privately on your device"
          : "Plain-language breakdown generated privately on your device",
      patientSummary: "Custom medical text decoded into accessible language and a daily schedule.",
      originalNote: cleaned,
      plainLanguage: plainLines.length > 0 ? plainLines : ["No text detected. Paste a prescription or discharge summary above."],
      ultraSimple: ultraSimple,
      medications: medications,
      redFlagsEmergency: emergencyFlags,
      redFlagsClinic: clinicFlags,
      followUp:
        "Keep this translated care card with your medicines and confirm any questions with your doctor or pharmacist at your next follow-up.",
      teachBack: teachBack
    };
  }

  return {
    extractJargon: extractJargon,
    parseCustomNote: parseCustomNote
  };
})();
