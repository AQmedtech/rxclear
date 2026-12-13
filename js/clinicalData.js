/* ==========================================================================
   RxClear Clinical Data & Medical Jargon Dictionary
   Curated with 500L clinical medicine accuracy for accessible patient care
   ========================================================================== */

window.RXCLEAR_GLOSSARY = {
  "PO": "By mouth (swallow with water)",
  "BID": "Twice a day (about every 12 hours)",
  "TID": "Three times a day (about every 8 hours)",
  "QID": "Four times a day (about every 6 hours)",
  "QD": "Once every day",
  "OD": "Once daily (or right eye — always confirm with your pharmacist)",
  "QHS": "Every night at bedtime",
  "QAM": "Every morning",
  "PRN": "As needed (only when you have the symptom)",
  "AC": "Before meals",
  "PC": "After or with meals",
  "STAT": "Immediately / right away",
  "NPO": "Nothing by mouth (no food or drink)",
  "INH": "Inhale through the mouth using an inhaler",
  "SL": "Under the tongue (let it dissolve)",
  "SC": "Injection just under the skin",
  "SQ": "Injection just under the skin",
  "IM": "Injection into a muscle",
  "IV": "Directly into a vein",
  "TOP": "Apply to the outside of the skin",
  "GTT": "Drops (for eyes or ears)",
  "TAB": "Tablet (pill)",
  "CAP": "Capsule",
  "SOB": "Shortness of breath (trouble breathing)",
  "DOE": "Shortness of breath during physical activity",
  "HTN": "High blood pressure",
  "DM2": "Type 2 diabetes (high blood sugar)",
  "T2DM": "Type 2 diabetes (high blood sugar)",
  "HF": "Heart failure (the heart pumps less strongly than usual)",
  "HFrEF": "Heart failure with reduced pumping strength",
  "CHF": "Congestive heart failure (fluid buildup from a weaker heart pump)",
  "BP": "Blood pressure",
  "HR": "Heart rate (pulse)",
  "RR": "Breathing rate",
  "SpO2": "Oxygen level in the blood",
  "BG": "Blood sugar (blood glucose)",
  "HbA1c": "3-month average blood sugar test",
  "OTC": "Over-the-counter (bought without a prescription)",
  "NSAID": "Anti-inflammatory pain reliever (such as ibuprofen or naproxen)",
  "x7d": "Take for 7 full days",
  "x5d": "Take for 5 full days",
  "x10d": "Take for 10 full days",
  "q4-6h": "Every 4 to 6 hours",
  "q6h": "Every 6 hours",
  "q8h": "Every 8 hours",
  "q12h": "Every 12 hours",
  "f/u": "Follow-up clinic appointment",
  "RTC": "Return to clinic",
  "ED": "Emergency Department (ER)",
  "ER": "Emergency Room",
  "orthostatic hypotension": "A sudden drop in blood pressure when standing up too fast, causing dizziness",
  "hypoglycemia": "Dangerously low blood sugar (shaking, sweating, confusion, or dizziness)",
  "edema": "Swelling caused by extra fluid trapped in your legs, ankles, or belly",
  "diuretic": "A water pill that helps your body remove extra fluid through urine",
  "bronchodilator": "A fast-acting rescue inhaler that opens tight airways",
  "corticosteroid": "An anti-inflammatory medicine that calms swelling inside the airways",
  "prophylaxis": "Preventive treatment taken to stop a problem before it starts",
  "titrate": "Slowly adjust the dose over time as guided by your doctor",
  "erythema": "Redness of the skin (can be a sign of irritation or infection)",
  "purulent": "Thick yellow or green pus draining from a wound",
  "febrile": "Having a fever (temperature 38°C / 100.4°F or higher)",
  "analgesic": "Pain-relieving medicine",
  "antipyretic": "Fever-reducing medicine",
  "dyspnea": "Difficulty breathing or feeling out of breath",
  "syncope": "Fainting or briefly passing out",
  "palpitations": "Feeling your heart racing, pounding, or skipping beats",
  "hyperkalemia": "Too much potassium in the blood",
  "renal": "Related to the kidneys",
  "hepatic": "Related to the liver",
  "incision": "Surgical cut on the skin",
  "dehiscence": "When a healing surgical cut starts to open up"
};

window.RXCLEAR_CASES = [
  {
    id: "dm2-htn",
    specialty: "Internal Medicine",
    title: "Type 2 Diabetes & High Blood Pressure",
    subtitle: "3 daily medicines • Meal timing & dizziness precautions",
    patientSummary: "Discharge plan for newly adjusted blood sugar and blood pressure medicines.",
    originalNote:
      "DISCHARGE SUMMARY — DX: T2DM, Essential HTN.\n" +
      "RX:\n" +
      "1. Metformin 500mg PO BID PC (with breakfast & dinner) for glycemic control.\n" +
      "2. Lisinopril 10mg PO QD QAM for BP control. Monitor for orthostatic hypotension and dry cough.\n" +
      "3. Atorvastatin 20mg PO QHS for cardiovascular prophylaxis.\n" +
      "PLAN: Check fasting BG daily. Watch for signs of hypoglycemia or syncope. RTC f/u in 2 weeks with renal panel & HbA1c.",
    plainLanguage: [
      "You are going home with three daily medicines to keep your blood sugar, blood pressure, and cholesterol in a safe range.",
      "Take Metformin twice a day WITH food (breakfast and dinner) so it does not upset your stomach.",
      "Take Lisinopril once every morning. Stand up slowly from bed or chairs so you do not feel dizzy.",
      "Take Atorvastatin once every night at bedtime to protect your heart and blood vessels.",
      "Check your morning blood sugar before eating and come back to the clinic in 2 weeks for a routine blood test."
    ],
    ultraSimple: [
      "Morning (with breakfast): Take 1 Metformin pill + 1 Lisinopril pill.",
      "Evening (with dinner): Take 1 Metformin pill.",
      "Bedtime: Take 1 Atorvastatin pill.",
      "Stand up slowly so you do not get dizzy.",
      "Come back to the clinic in 2 weeks."
    ],
    medications: [
      {
        id: "metformin-am",
        name: "Metformin",
        dose: "500 mg (1 tablet)",
        form: "pill",
        slot: "morning",
        purpose: "Lowers blood sugar for Type 2 diabetes",
        rule: "Take WITH breakfast to prevent stomach upset",
        missedDose: "Take with your next snack or meal if you remember within a few hours. If it is close to dinner, skip the missed pill — never take two at once."
      },
      {
        id: "lisinopril-am",
        name: "Lisinopril",
        dose: "10 mg (1 tablet)",
        form: "pill",
        slot: "morning",
        purpose: "Lowers blood pressure and protects kidneys",
        rule: "Stand up slowly — may cause mild dizziness at first",
        missedDose: "Take it as soon as you remember today. If it is almost tomorrow morning, skip the missed dose — never double up."
      },
      {
        id: "metformin-pm",
        name: "Metformin",
        dose: "500 mg (1 tablet)",
        form: "pill",
        slot: "evening",
        purpose: "Keeps evening and overnight blood sugar steady",
        rule: "Take WITH dinner",
        missedDose: "If you forget at dinner, take with a small evening snack. If you remember the next morning, skip it and resume normal breakfast dose."
      },
      {
        id: "atorvastatin-bed",
        name: "Atorvastatin",
        dose: "20 mg (1 tablet)",
        form: "pill",
        slot: "bedtime",
        purpose: "Lowers cholesterol to protect your heart",
        rule: "Take every night at bedtime",
        missedDose: "Skip the missed night if more than 12 hours have passed, and take your normal pill the next evening."
      }
    ],
    redFlagsEmergency: [
      "Swelling of your lips, tongue, or throat, or trouble breathing (rare reaction to Lisinopril)",
      "Severe shaking, cold sweats, confusion, or fainting (dangerously low blood sugar)",
      "Chest pain, severe headache, or sudden weakness on one side of your body"
    ],
    redFlagsClinic: [
      "Blood sugar stays above 250 mg/dL (14 mmol/L) for 2 days in a row",
      "A stubborn dry cough that will not go away",
      "Ongoing stomach upset, nausea, or new muscle aches"
    ],
    followUp: "Book your clinic follow-up in 2 weeks. Bring your written blood sugar log and all pill bottles. Your care team will check your kidney function and 3-month blood sugar (HbA1c).",
    teachBack: [
      {
        question: "How should you take your Metformin pills?",
        options: [
          "On an empty stomach first thing before eating",
          "Twice a day WITH breakfast and dinner",
          "Only when I feel shaky or dizzy"
        ],
        correctIndex: 1,
        explanation: "Correct! Taking Metformin with meals prevents stomach upset and keeps your blood sugar steady."
      },
      {
        question: "Which symptom means you should go to the Emergency Room RIGHT AWAY?",
        options: [
          "Mild dry cough after 2 weeks",
          "Swelling of your lips or tongue, or trouble breathing",
          "Forgetting to check blood sugar one morning"
        ],
        correctIndex: 1,
        explanation: "Exactly right. Lip or tongue swelling is an emergency reaction that needs immediate medical care."
      },
      {
        question: "When is the best time to take Atorvastatin?",
        options: [
          "Every night at bedtime",
          "Only when your blood pressure feels high",
          "Three times a day before meals"
        ],
        correctIndex: 0,
        explanation: "Spot on! Your body makes most of its cholesterol at night, so bedtime is ideal."
      }
    ]
  },
  {
    id: "peds-asthma",
    specialty: "Pediatrics",
    title: "Pediatric Asthma Action Plan",
    subtitle: "Controller vs. Rescue inhaler • Prevents ER bounce-backs",
    patientSummary: "Clear daily inhaler routine and emergency breathing plan for a child with asthma.",
    originalNote:
      "DISCHARGE PLAN — DX: Moderate Persistent Asthma Exacerbation (resolved).\n" +
      "RX:\n" +
      "1. Fluticasone HFA 110mcg (corticosteroid) 1 puff INH BID via spacer. Rinse mouth & spit PC use.\n" +
      "2. Albuterol (Salbutamol) HFA 90mcg (bronchodilator) 2 puffs INH q4-6h PRN SOB, wheezing, or cough.\n" +
      "PLAN: Continue daily controller even when asymptomatic. Avoid smoke triggers. RTC f/u with Pediatrics in 1 week. Return to ED STAT if retractions, cyanosis, or no relief after rescue inhaler.",
    plainLanguage: [
      "Your child has TWO different inhalers with two very different jobs — never mix them up.",
      "Fluticasone is the DAILY PROTECT inhaler. Give 1 puff every morning and every night using the spacer, even when your child feels completely fine. Always rinse their mouth with water afterward.",
      "Albuterol (Salbutamol) is the FAST RESCUE inhaler. Use 2 puffs ONLY when your child is coughing, wheezing, or having trouble breathing.",
      "Keep your child away from cigarette smoke, dust, and strong sprays. Visit the pediatric clinic in 1 week."
    ],
    ultraSimple: [
      "Every Morning: 1 puff Fluticasone (Daily Protect) + rinse mouth.",
      "Every Evening: 1 puff Fluticasone (Daily Protect) + rinse mouth.",
      "Only if coughing or wheezing: 2 puffs Albuterol (Fast Rescue).",
      "Never stop the Daily Protect inhaler just because breathing feels good.",
      "Go to Emergency right away if rescue puffs do not help within 15 minutes."
    ],
    medications: [
      {
        id: "fluticasone-am",
        name: "Fluticasone (Daily Protect)",
        dose: "110 mcg — 1 puff with spacer",
        form: "inhaler",
        slot: "morning",
        purpose: "Calms hidden airway swelling every day",
        rule: "Rinse mouth with water & spit after puff",
        missedDose: "Give the missed puff as soon as you remember unless it is nearly time for the evening puff. Never give a double dose."
      },
      {
        id: "fluticasone-pm",
        name: "Fluticasone (Daily Protect)",
        dose: "110 mcg — 1 puff with spacer",
        form: "inhaler",
        slot: "evening",
        purpose: "Protects airways overnight so child sleeps well",
        rule: "Rinse mouth with water & spit after puff",
        missedDose: "If forgotten at bedtime, skip it and resume the normal morning puff the next day."
      },
      {
        id: "albuterol-prn",
        name: "Albuterol / Salbutamol (Fast Rescue)",
        dose: "2 puffs with spacer (as needed)",
        form: "inhaler",
        slot: "as-needed",
        purpose: "Opens tight airways fast during wheezing or cough",
        rule: "Wait 1 minute between puffs • Max every 4–6 hours",
        missedDose: "This inhaler is ONLY for symptoms (wheezing, cough, tight chest). You do not need to take it if breathing is calm."
      }
    ],
    redFlagsEmergency: [
      "Skin pulling in around the ribs or neck while breathing",
      "Lips or fingernails turning bluish, gray, or pale",
      "Cannot speak in full sentences, or rescue inhaler does NOT help within 15 minutes"
    ],
    redFlagsClinic: [
      "Needing the Fast Rescue inhaler more than twice a week",
      "Waking up at night coughing or wheezing",
      "White patches inside the mouth (from not rinsing after Fluticasone)"
    ],
    followUp: "See the pediatric clinic in 1 week. Bring BOTH inhalers and the spacer so the nurse can check inhaler technique with you.",
    teachBack: [
      {
        question: "Should your child still take Fluticasone (Daily Protect) on days when they feel 100% fine?",
        options: [
          "No, only use it during an asthma attack",
          "Yes — take it every morning and evening to keep airways calm",
          "Only on cold or dusty days"
        ],
        correctIndex: 1,
        explanation: "Yes! Fluticasone prevents attacks before they start, so it must be taken every single day."
      },
      {
        question: "What should your child do right after taking a Fluticasone puff?",
        options: [
          "Rinse their mouth with water and spit it out",
          "Run around to open their lungs",
          "Skip dinner"
        ],
        correctIndex: 0,
        explanation: "Great job! Rinsing and spitting prevents mouth irritation and thrush."
      },
      {
        question: "Which inhaler is used for sudden wheezing or trouble breathing?",
        options: [
          "Fluticasone (Daily Protect)",
          "Albuterol / Salbutamol (Fast Rescue)",
          "Neither — wait until morning"
        ],
        correctIndex: 1,
        explanation: "Correct! Albuterol acts within minutes to open tight airways."
      }
    ]
  },
  {
    id: "postop-appy",
    specialty: "General Surgery",
    title: "Post-Op Appendectomy Recovery",
    subtitle: "Antibiotic course • Safe pain relief & wound care",
    patientSummary: "Safe home recovery instructions after laparoscopic appendix removal.",
    originalNote:
      "SURGICAL DISCHARGE — S/P Laparoscopic Appendectomy.\n" +
      "RX:\n" +
      "1. Amoxicillin-Clavulanate 875/125mg PO BID PC x7d. Complete full course.\n" +
      "2. Acetaminophen 500mg PO q6h PRN pain (antipyretic/analgesic). Max 3g/24h.\n" +
      "3. Ibuprofen 400mg PO q6h PRN pain PC (NSAID).\n" +
      "WOUND: Keep incisions clean & dry x48h. No heavy lifting >5kg x2 weeks. Monitor for febrile illness, spreading erythema, purulent drainage, or wound dehiscence. Surgical f/u in 10 days.",
    plainLanguage: [
      "You are recovering from keyhole (laparoscopic) appendix surgery. Mild soreness and shoulder ache from surgery gas are normal for a few days.",
      "Take your antibiotic (Amoxicillin-Clavulanate) twice a day with food for the FULL 7 days — do not stop early even if you feel great.",
      "For pain, you may take Acetaminophen or Ibuprofen as needed, spaced every 6 hours. Always take Ibuprofen with food.",
      "Keep your small belly cuts clean and dry for 48 hours. Do not lift anything heavier than a gallon of milk (5 kg / 10 lbs) for 2 weeks."
    ],
    ultraSimple: [
      "Morning & Evening (with food): Take 1 Antibiotic pill for all 7 days.",
      "If sore: Take Acetaminophen or Ibuprofen (with food) every 6 hours as needed.",
      "Keep belly bandages dry for 2 days. Shower gently after 48 hours — no soaking in tubs.",
      "Do NOT lift heavy bags or children for 2 weeks.",
      "Come back to the Surgery Clinic in 10 days."
    ],
    medications: [
      {
        id: "amox-am",
        name: "Amoxicillin-Clavulanate",
        dose: "875/125 mg (1 tablet)",
        form: "pill",
        slot: "morning",
        purpose: "Clears infection after appendix surgery (7-day course)",
        rule: "Take WITH breakfast • Finish all 7 days",
        missedDose: "Take as soon as you remember with a snack, then space the next dose by at least 6–8 hours. Finish every pill in the bottle."
      },
      {
        id: "amox-pm",
        name: "Amoxicillin-Clavulanate",
        dose: "875/125 mg (1 tablet)",
        form: "pill",
        slot: "evening",
        purpose: "Continues fighting infection overnight",
        rule: "Take WITH dinner • Do not stop early",
        missedDose: "Take as soon as you remember with food. If it is nearly morning, skip and continue until all pills are finished."
      },
      {
        id: "acetaminophen-prn",
        name: "Acetaminophen (Paracetamol)",
        dose: "500 mg (1 tablet) every 6 hours",
        form: "pill",
        slot: "as-needed",
        purpose: "Relieves surgical soreness and mild fever",
        rule: "Only if needed • Never take more than 6 tablets in 24 hours",
        missedDose: "Only take if you have pain or fever. No schedule to catch up on."
      },
      {
        id: "ibuprofen-prn",
        name: "Ibuprofen",
        dose: "400 mg (1 tablet) every 6 hours",
        form: "pill",
        slot: "as-needed",
        purpose: "Reduces pain and swelling around incisions",
        rule: "Always take WITH food or milk",
        missedDose: "Only take if you have pain. Space doses at least 6 hours apart and never double up."
      }
    ],
    redFlagsEmergency: [
      "Fever of 38°C (100.4°F) or higher with chills",
      "Severe, worsening belly pain, repeated vomiting, or inability to keep fluids down",
      "Surgical cut opening up, bleeding heavily, or draining thick yellow/green pus"
    ],
    redFlagsClinic: [
      "Spreading redness or warmth around a belly incision",
      "No bowel movement after 3 days at home",
      "New rash or severe diarrhea while taking the antibiotic"
    ],
    followUp: "Return to the Surgery Clinic in 10 days for a quick wound check. Gentle short walks around your home help prevent blood clots and speed up healing.",
    teachBack: [
      {
        question: "If you feel completely better on Day 4, what should you do with your antibiotic?",
        options: [
          "Stop taking it and save the rest for later",
          "Keep taking it twice a day until all 7 days are finished",
          "Take double the dose to finish faster"
        ],
        correctIndex: 1,
        explanation: "Correct! Stopping antibiotics early lets leftover bacteria come back stronger."
      },
      {
        question: "Which wound sign means you need urgent medical care?",
        options: [
          "Mild itching as the skin heals",
          "Fever above 38°C (100.4°F) or thick yellow/green pus draining",
          "Small bruise near the bandage"
        ],
        correctIndex: 1,
        explanation: "Exactly right. Fever and pus are key signs of a post-op infection."
      },
      {
        question: "What is safe to lift during your first 2 weeks at home?",
        options: [
          "Light items under 5 kg (10 lbs), like a cup or light bag",
          "Heavy grocery crates or gym weights",
          "Moving furniture"
        ],
        correctIndex: 0,
        explanation: "Yes! Avoiding heavy lifting protects your healing abdominal muscles."
      }
    ]
  },
  {
    id: "hf-discharge",
    specialty: "Cardiology",
    title: "Heart Failure Daily Care Plan",
    subtitle: "Morning water pill • Daily weight & fluid watch",
    patientSummary: "Elderly-friendly heart failure discharge plan focused on preventing fluid buildup.",
    originalNote:
      "DISCHARGE SUMMARY — DX: HFrEF (CHF exacerbation, euvolemic at discharge).\n" +
      "RX:\n" +
      "1. Furosemide 40mg PO QD QAM (loop diuretic) — take in morning to avoid nocturia.\n" +
      "2. Carvedilol 6.25mg PO BID PC — monitor HR and BP; hold and call clinic if HR < 55.\n" +
      "PLAN: Strict daily morning weight after voiding. Low-sodium diet (<2g/day). Watch for DOE, lower extremity edema, or weight gain >2kg in 48h. Cardiology f/u in 7 days.",
    plainLanguage: [
      "Your heart is pumping more comfortably now. Your main job at home is keeping extra water from building back up in your lungs and legs.",
      "Take Furosemide (your water pill) EVERY MORNING so you do not have to wake up all night to use the bathroom.",
      "Take Carvedilol twice a day WITH breakfast and dinner to help your heart beat calmly and strongly.",
      "Weigh yourself every single morning right after using the bathroom and before breakfast. Write the number down.",
      "Keep salt low (avoid canned soups, salty snacks, and adding table salt)."
    ],
    ultraSimple: [
      "Every Morning (before breakfast): Use bathroom, then step on the scale and write down your weight.",
      "Morning (with breakfast): Take 1 Furosemide (water pill) + 1 Carvedilol.",
      "Evening (with dinner): Take 1 Carvedilol.",
      "Skip salty foods so your body does not hold extra water.",
      "Call your clinic right away if your weight jumps up by 2 kg (4 lbs) in 2 days."
    ],
    medications: [
      {
        id: "furosemide-am",
        name: "Furosemide (Water Pill)",
        dose: "40 mg (1 tablet)",
        form: "pill",
        slot: "morning",
        purpose: "Removes extra fluid from your lungs and legs",
        rule: "Take in the MORNING so you sleep through the night",
        missedDose: "If you remember before 4:00 PM, take it today. If it is evening, skip it so it does not keep you awake all night, and resume tomorrow morning."
      },
      {
        id: "carvedilol-am",
        name: "Carvedilol",
        dose: "6.25 mg (1 tablet)",
        form: "pill",
        slot: "morning",
        purpose: "Helps your heart beat calmly and protects heart muscle",
        rule: "Take WITH breakfast • Stand up slowly",
        missedDose: "Take with food if remembered within a few hours. If close to dinner, skip the missed pill — never double up, as this can drop your pulse too low."
      },
      {
        id: "carvedilol-pm",
        name: "Carvedilol",
        dose: "6.25 mg (1 tablet)",
        form: "pill",
        slot: "evening",
        purpose: "Keeps your heart rate steady overnight",
        rule: "Take WITH dinner",
        missedDose: "If forgotten until the next morning, skip the missed pill and take your normal breakfast dose. Never take two together."
      }
    ],
    redFlagsEmergency: [
      "Severe shortness of breath at rest, or needing extra pillows just to breathe while lying down",
      "Chest pain, tightness, or feeling like you might faint",
      "Coughing up pink or frothy mucus"
    ],
    redFlagsClinic: [
      "Weight goes up by 2 kg (4 lbs) in 2 days, or 2.5 kg (5 lbs) in 1 week",
      "New or worsening swelling in your ankles, feet, or belly",
      "Feeling unusually dizzy or noticing a very slow pulse (under 55 beats/min)"
    ],
    followUp: "Cardiology clinic visit in 7 days. Bring your daily morning weight log — it is the single fastest way for your doctor to adjust your water pill before symptoms start.",
    teachBack: [
      {
        question: "Why should you take Furosemide (your water pill) in the morning?",
        options: [
          "So it does not keep you awake going to the bathroom all night",
          "Because it only works before noon",
          "Because it causes sleepiness"
        ],
        correctIndex: 0,
        explanation: "Exactly! Taking it in the morning protects your sleep while keeping fluid levels safe."
      },
      {
        question: "What sudden weight change means you should call your clinic right away?",
        options: [
          "Gaining 0.2 kg after a big meal",
          "Gaining 2 kg (4 lbs) or more in 2 days",
          "Staying the same weight all week"
        ],
        correctIndex: 1,
        explanation: "Correct! Rapid weight gain is an early sign of hidden fluid buildup — catching it early avoids hospital stays."
      },
      {
        question: "How should you take Carvedilol?",
        options: [
          "Twice a day WITH breakfast and dinner",
          "Only when your ankles look swollen",
          "Once a week at bedtime"
        ],
        correctIndex: 0,
        explanation: "Spot on! Taking Carvedilol with meals helps your body absorb it smoothly and reduces dizziness."
      }
    ]
  }
];
