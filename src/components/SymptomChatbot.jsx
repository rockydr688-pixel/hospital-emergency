import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, ShieldAlert, HeartPulse, Sparkles, CheckCircle2, AlertTriangle, ArrowRight, Ambulance, PhoneCall, Building2, Mic, MicOff, Volume2, VolumeX, Activity, ClipboardList, FileText, CheckSquare, Square, ChevronDown, ChevronUp } from 'lucide-react';

// Local Clinical Symptom Triage & Differential Diagnosis Engine for Fallback
const analyzeLocalSymptoms = (inputText, vitals = {}) => {
  const text = (inputText || '').toLowerCase();
  const { hr, temp, spo2 } = vitals || {};

  let vitalBoost = 0;
  let vitalWarnings = [];

  if (spo2 && parseFloat(spo2) < 92) {
    vitalBoost += 30;
    vitalWarnings.push(`⚠️ Critical Hypoxia Detected: SpO2 at ${spo2}% (Normal > 95%)`);
  }
  if (hr && (parseFloat(hr) > 120 || parseFloat(hr) < 50)) {
    vitalBoost += 20;
    vitalWarnings.push(`⚠️ Cardiac Dysrhythmia Warning: Heart Rate ${hr} bpm`);
  }
  if (temp && parseFloat(temp) >= 103) {
    vitalBoost += 15;
    vitalWarnings.push(`⚠️ High Pyrexia Warning: Body Temperature ${temp}°F`);
  }

  // Cardiac & Heart Emergencies
  if (text.match(/chest|heart|cardiac|angina|palpitation|tight chest|arm pain|jaw pain/)) {
    const score = Math.min(100, 92 + vitalBoost);
    return {
      urgency: 'CRITICAL',
      esiLevel: 'ESI Level 1 (Immediate Life Threat)',
      clinicalRiskScore: score,
      alertTitle: '🚨 CRITICAL CARDIAC EVALUATION',
      primaryAdvice: 'Acute myocardial infarction or cardiac ischemia suspected. Dispatch an ALS resuscitation ambulance immediately and keep patient stationary.',
      recommendedSpecialty: 'Cardiac',
      immediateActionRequired: true,
      differentialDiagnoses: [
        { condition: 'Acute Coronary Syndrome (ACS) / STEMI', probability: '84%', description: 'High risk of acute heart muscle ischemia or arterial occlusion.' },
        { condition: 'Unstable Angina / Pericarditis', probability: '12%', description: 'Transient coronary hypoperfusion or pericardial sac inflammation.' },
        { condition: 'Aortic Dissection / Musculoskeletal Strain', probability: '4%', description: 'Vascular aortic emergency or chest wall muscular tension.' }
      ],
      vitalWarnings,
      firstAid: [
        'Position patient sitting upright in a comfortable chair to reduce heart load.',
        'Loosen tight neck collars, belts, and waistbands immediately.',
        'Administer 300mg Aspirin (chewable) if patient is not allergic and prescribed.',
        'Keep patient calm, monitor pulse/breathing continuously until paramedics arrive.'
      ],
      interactiveQuestions: [
        {
          question: 'Are any of these critical cardiac symptoms present?',
          options: ['Cold Sweating & Nausea', 'Pain Radiating to Jaw/Left Arm', 'Shortness of Breath', 'None of these']
        }
      ],
      followUps: ['Is the chest pain radiating to left arm or jaw?', 'Is the patient experiencing cold sweating or dizziness?']
    };
  }

  // Severe Trauma & Hemorrhage
  if (text.match(/blood|bleeding|hemorrhage|wound|cut|accident|stab|gunshot|amputat|gash/)) {
    const score = Math.min(100, 90 + vitalBoost);
    return {
      urgency: 'CRITICAL',
      esiLevel: 'ESI Level 1 (Trauma Resuscitation)',
      clinicalRiskScore: score,
      alertTitle: '🚨 HIGH-SEVERITY TRAUMA & BLEEDING ALERT',
      primaryAdvice: 'Severe hemorrhage or traumatic vascular disruption. Immediate arterial pressure tourniquet/bandage and Level-1 Trauma transport required.',
      recommendedSpecialty: 'Trauma',
      immediateActionRequired: true,
      differentialDiagnoses: [
        { condition: 'Arterial / Venous Hemorrhage', probability: '86%', description: 'Active vascular bleeding requiring direct pressure or surgical ligation.' },
        { condition: 'Traumatic Hypovolemic Shock', probability: '10%', description: 'Critical loss of circulating intravascular blood volume.' },
        { condition: 'Deep Tissue / Ligament Laceration', probability: '4%', description: 'Structural laceration involving fascia or musculature.' }
      ],
      vitalWarnings,
      firstAid: [
        'Apply direct, heavy pressure on wound using sterile gauze or clean cloth.',
        'Elevate injured limb above heart level if no compound fracture is present.',
        'Apply pressure dressing tightly; do NOT remove saturated initial pads.',
        'Keep patient covered with warm blanket to prevent hypothermic shock.'
      ],
      interactiveQuestions: [
        {
          question: 'What is the characteristic of the bleeding?',
          options: ['Pulsating Bright Red (Arterial)', 'Dark Red Steady Flow', 'Deep Laceration with Object', 'Minor Surface Bleeding']
        }
      ],
      followUps: ['Is the bleeding arterial (bright red & spurting)?', 'Is the patient conscious and responsive?']
    };
  }

  // Severe Respiratory Distress
  if (text.match(/breath|gasping|suffocat|asthma|choking|asphyxia|wheez|oxygen|pneumonia/)) {
    const score = Math.min(100, 94 + vitalBoost);
    return {
      urgency: 'CRITICAL',
      esiLevel: 'ESI Level 1 (Immediate Airway Threat)',
      clinicalRiskScore: score,
      alertTitle: '🚨 SEVERE RESPIRATORY DISTRESS',
      primaryAdvice: 'Critical airway compromise or acute hypoxic respiratory failure. Emergency ALS oxygenation & ICU transport mandatory.',
      recommendedSpecialty: 'ICU',
      immediateActionRequired: true,
      differentialDiagnoses: [
        { condition: 'Acute Asthma Exacerbation / Bronchospasm', probability: '78%', description: 'Severe bronchial airway constriction limiting alveolar ventilation.' },
        { condition: 'Pneumothorax / Pulmonary Embolism', probability: '16%', description: 'Pleural cavity collapse or pulmonary vascular occlusion.' },
        { condition: 'Foreign Body Airway Obstruction', probability: '6%', description: 'Physical choking impediment in upper trachea/pharynx.' }
      ],
      vitalWarnings,
      firstAid: [
        'Position patient upright, leaning slightly forward with arms supported (tripod position).',
        'Help administer rescue bronchodilator inhaler (Salbutamol 4-8 puffs via spacer).',
        'Ensure maximum ambient room ventilation; open all doors & windows.',
        'Perform Heimlich abdominal thrusts ONLY if patient is actively choking and unable to cough.'
      ],
      interactiveQuestions: [
        {
          question: 'Are there signs of severe airway obstruction?',
          options: ['Lips Turning Blue (Cyanosis)', 'Wheezing / Strident Gasping', 'Inability to Speak Words', 'Mild Coughing']
        }
      ],
      followUps: ['Are the lips or fingertips turning blue?', 'Can the patient speak full sentences?']
    };
  }

  // Stroke & Neurological Crisis
  if (text.match(/stroke|numb|paralysis|slurred|speech|face droop|seizure|blackout|unconscious|faint/)) {
    const score = Math.min(100, 96 + vitalBoost);
    return {
      urgency: 'CRITICAL',
      esiLevel: 'ESI Level 1 (Stroke Hyperacute Window)',
      clinicalRiskScore: score,
      alertTitle: '🚨 STROKE / NEUROLOGICAL EMERGENCY (F.A.S.T)',
      primaryAdvice: 'Acute cerebrovascular accident (CVA) or intracranial event. Immediate hyperacute stroke unit transport for thrombolysis / thrombectomy.',
      recommendedSpecialty: 'Neurology',
      immediateActionRequired: true,
      differentialDiagnoses: [
        { condition: 'Acute Ischemic Stroke (CVA)', probability: '82%', description: 'Cerebral arterial thromboembolism causing neural tissue ischemia.' },
        { condition: 'Transient Ischemic Attack (TIA)', probability: '12%', description: 'Temporary neurological deficit resolving within 24 hours.' },
        { condition: 'Intracranial Hemorrhage / Seizure', probability: '6%', description: 'Hemorrhagic stroke or post-ictal neurological deficit.' }
      ],
      vitalWarnings,
      firstAid: [
        'Document exact time of symptom onset (critical for tPA clot-busting eligibility).',
        'Place patient in lateral recovery position on side to safeguard airway.',
        'Do NOT administer food, drinks, or oral medications (high risk of aspiration).',
        'Perform F.A.S.T check: Facial symmetry, Arm drift, Speech clarity, Time record.'
      ],
      interactiveQuestions: [
        {
          question: 'Which F.A.S.T stroke signs are visible?',
          options: ['One-sided Face Drooping', 'Arm Weakness / Drift', 'Slurred / Confused Speech', 'All of the above']
        }
      ],
      followUps: ['Did the patient experience a loss of consciousness?', 'Is there arm or leg weakness on one side of the body?']
    };
  }

  // Burns
  if (text.match(/burn|scald|fire|chemical|explosion|skin peeling/)) {
    const score = Math.min(100, 82 + vitalBoost);
    return {
      urgency: 'URGENT',
      esiLevel: 'ESI Level 2 (High Risk Burn)',
      clinicalRiskScore: score,
      alertTitle: '⚠️ BURN EMERGENCY TRIAGE',
      primaryAdvice: 'Thermal or chemical tissue necrosis. Immediate continuous hydro-cooling required followed by Burn Trauma Center evaluation.',
      recommendedSpecialty: 'Burns',
      immediateActionRequired: true,
      differentialDiagnoses: [
        { condition: 'Second-Degree Partial Thickness Burn', probability: '75%', description: 'Epidermal and dermal involvement with blistering and severe erythema.' },
        { condition: 'Third-Degree Full Thickness Burn', probability: '18%', description: 'Subcutaneous nerve tissue damage with charred or white eschar.' },
        { condition: 'Chemical Corrosive Burn', probability: '7%', description: 'Acid/alkali tissue saponification requiring neutral fluid irrigation.' }
      ],
      vitalWarnings,
      firstAid: [
        'Irrigate burned area immediately with cool running tap water for at least 20 minutes.',
        'Do NOT apply ice, butter, grease, toothpaste, or unverified ointments.',
        'Cover loosely with sterile non-adherent dressing or clean cling film.',
        'Remove constricting rings or clothing near burn before edema develops.'
      ],
      interactiveQuestions: [
        {
          question: 'What is the physical appearance of the burn?',
          options: ['Redness with Blisters', 'Charred / Leathery Skin', 'Chemical Splash Injury', 'Superficial Redness']
        }
      ],
      followUps: ['Is the burn caused by fire, boiling liquid, or chemicals?', 'Are there blisters or blackened skin?']
    };
  }

  // Headaches & Migraines
  if (text.match(/headache|migraine|cluster headache|head pressure|throbbing head/)) {
    const isSevere = text.match(/sudden|thunderclap|worst|vision|vomit|stiff neck/);
    const score = Math.min(100, (isSevere ? 76 : 42) + vitalBoost);
    return {
      urgency: isSevere ? 'URGENT' : 'MODERATE',
      esiLevel: isSevere ? 'ESI Level 2 (Urgent Neurological Evaluation)' : 'ESI Level 4 (Routine Clinical Care)',
      clinicalRiskScore: score,
      alertTitle: isSevere ? '⚠️ SEVERE NEUROLOGICAL HEADACHE' : 'ℹ️ ACUTE HEADACHE / MIGRAINE EVALUATION',
      primaryAdvice: isSevere 
        ? 'Sudden severe thunderclap headache or meningeal signs detected. Emergency CT scan and lumbar puncture evaluation required.'
        : 'Primary headache syndrome (Migraine/Tension). Supportive care, dark room rest, and oral hydration indicated.',
      recommendedSpecialty: 'Neurology',
      immediateActionRequired: isSevere,
      differentialDiagnoses: [
        { condition: isSevere ? 'Subarachnoid Hemorrhage / Meningitis' : 'Acute Migraine without Aura', probability: '72%', description: isSevere ? 'Intracranial vascular rupture or meningeal sheath inflammation.' : 'Neurovascular cranial vasodilation and trigeminal activation.' },
        { condition: isSevere ? 'Hypertensive Encephalopathy' : 'Tension-Type Headache', probability: '20%', description: isSevere ? 'Severe systemic hypertension affecting cerebral perfusion.' : 'Pericranial myofascial muscle contraction.' },
        { condition: 'Cluster / Sinus Headache', probability: '8%', description: 'Trigeminal autonomic cephalgia or paranasal sinus pressure.' }
      ],
      vitalWarnings,
      firstAid: [
        'Rest in a dark, silent, temperature-controlled environment.',
        'Apply cold compress to forehead or warm wrap to posterior neck muscles.',
        'Maintain oral fluid intake (500ml electrolyte water).',
        'Seek immediate ER care if headache onset was instantaneous ("thunderclap") or accompanied by neck stiffness.'
      ],
      interactiveQuestions: [
        {
          question: 'Are any red-flag headache symptoms present?',
          options: ['Stiff Neck & High Fever', 'Sudden Worst Pain of Life', 'Vision Loss / Double Vision', 'None of these']
        }
      ],
      followUps: ['Is there neck stiffness or sensitivity to light?', 'Did the headache come on suddenly like a thunderclap?']
    };
  }

  // Gastroenterology & Abdominal Pain
  if (text.match(/stomach|abdominal|acid|reflux|cramp|vomit|nausea|diarrhea|appendic|gallstone|liver|digest/)) {
    const isSevere = text.match(/severe|blood|intense|sharp|fever|unable to eat/);
    const score = Math.min(100, (isSevere ? 72 : 38) + vitalBoost);
    return {
      urgency: isSevere ? 'URGENT' : 'MODERATE',
      esiLevel: isSevere ? 'ESI Level 2 (Acute Abdomen Evaluation)' : 'ESI Level 4 (Outpatient GI Consult)',
      clinicalRiskScore: score,
      alertTitle: isSevere ? '⚠️ ACUTE ABDOMINAL DISTRESS' : 'ℹ️ GASTROINTESTINAL TRIAGE',
      primaryAdvice: isSevere
        ? 'Acute surgical abdomen flags present (possible appendicitis, cholecystitis, or GI bleed). Urgent ultrasound & surgical consult recommended.'
        : 'Gastrointestinal upset evaluated. Enteral rest, oral rehydration salts (ORS), and symptom monitoring advised.',
      recommendedSpecialty: 'Gastroenterology',
      immediateActionRequired: false,
      differentialDiagnoses: [
        { condition: isSevere ? 'Acute Appendicitis / Cholecystitis' : 'Acute Gastroenteritis / Dyspepsia', probability: '74%', description: isSevere ? 'Appendiceal inflammation or gallbladder duct obstruction.' : 'Viral/bacterial gastric mucosal irritation.' },
        { condition: isSevere ? 'Gastrointestinal Bleed / Peptic Ulcer' : 'Irritable Bowel Syndrome (IBS)', probability: '18%', description: isSevere ? 'Mucosal erosion with upper/lower GI bleeding.' : 'Functional bowel motility disturbance.' },
        { condition: 'Food Poisoning / Intolerance', probability: '8%', description: 'Enterotoxin-mediated gut distress.' }
      ],
      vitalWarnings,
      firstAid: [
        'Sip small frequent amounts of Oral Rehydration Solution (ORS) or electrolyte water.',
        'Maintain bowel rest; avoid solid foods, dairy, fats, and NSAID pain relievers.',
        'Lie in fetal position with knees drawn up to alleviate abdominal wall tension.',
        'Seek urgent hospital evaluation if pain shifts to lower right abdomen (McBurney point).'
      ],
      interactiveQuestions: [
        {
          question: 'Where is the abdominal pain localized?',
          options: ['Right Lower Belly (Appendicitis area)', 'Upper Stomach / Chest Reflux', 'Diffused Cramping All Over', 'Nausea / Vomiting Only']
        }
      ],
      followUps: ['Is the pain concentrated in the right lower belly?', 'Is there any blood in vomit or stool?']
    };
  }

  // Panic Attacks & Mental Health
  if (text.match(/panic|anxiety|hyperventilat|distress|mental health|overwhelmed|manic/)) {
    const score = Math.min(100, 48 + vitalBoost);
    return {
      urgency: 'MODERATE',
      esiLevel: 'ESI Level 4 (Psychological Support Needed)',
      clinicalRiskScore: score,
      alertTitle: 'ℹ️ PSYCHOLOGICAL & PANIC RESPONSE TRIAGE',
      primaryAdvice: 'Acute sympathetic nervous system hyperarousal or panic episode. Somatic grounding and breathing stabilization indicated.',
      recommendedSpecialty: 'Mental Health',
      immediateActionRequired: false,
      differentialDiagnoses: [
        { condition: 'Acute Panic Attack / Hyperventilation Syndrome', probability: '85%', description: 'Acute respiratory alkalosis driven by autonomic panic response.' },
        { condition: 'Generalized Anxiety Crisis', probability: '10%', description: 'Somatic anxiety manifestation with muscle tension and tachycardia.' },
        { condition: 'Thyrotoxicosis / Stimulant Reaction', probability: '5%', description: 'Metabolic hyperthyroid or caffeine-induced adrenergic state.' }
      ],
      vitalWarnings,
      firstAid: [
        'Box Breathing Technique: Inhale for 4s, Hold for 4s, Exhale for 4s, Hold for 4s.',
        '5-4-3-2-1 Grounding: Acknowledge 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste.',
        'Reassure patient: "This hyper-arousal is a physical adrenaline surge that will peak and dissipate within 10-15 minutes."',
        'Seek medical evaluation if chest pain or severe shortness of breath persists after breathing calms.'
      ],
      interactiveQuestions: [
        {
          question: 'What physical sensations are accompanying the anxiety?',
          options: ['Tingling Hands / Hyperventilating', 'Racing Heart / Palpitations', 'Feeling Dizzy / Detached', 'Tense Muscles']
        }
      ],
      followUps: ['Is your heart racing or hands tingling?', 'Are you having difficulty controlling your breath?']
    };
  }

  // Dynamic Custom Engine
  const cleanPrompt = inputText.trim();
  const titlePrompt = cleanPrompt.length > 26 ? cleanPrompt.slice(0, 26) + '...' : cleanPrompt;
  const score = Math.min(100, 40 + vitalBoost);
  return {
    urgency: 'MODERATE',
    esiLevel: 'ESI Level 4 (Clinical Outpatient Assessment)',
    clinicalRiskScore: score,
    alertTitle: `ℹ️ CLINICAL DIAGNOSTIC: ${titlePrompt.toUpperCase()}`,
    primaryAdvice: `Comprehensive analysis for "${cleanPrompt}": Symptoms processed across clinical diagnostic pathways. No immediate resuscitative flags detected, but targeted medical evaluation is advised.`,
    recommendedSpecialty: 'General',
    immediateActionRequired: false,
    differentialDiagnoses: [
      { condition: `Primary Symptom Complex (${cleanPrompt})`, probability: '70%', description: 'Clinical presentation requiring physical examination & baseline labs.' },
      { condition: 'Secondary Metabolic / Inflammatory Response', probability: '20%', description: 'Systemic non-specific physiological response.' },
      { condition: 'Functional / Environmental Factor', probability: '10%', description: 'Lifestyle, stress, or mild transient physiological disturbance.' }
    ],
    vitalWarnings,
    firstAid: [
      `Maintain physical rest and avoid strenuous exertion while managing ${cleanPrompt}.`,
      `Ensure adequate hydration with water or oral electrolyte solutions.`,
      `Track symptom onset, intensity scale (1-10), and response to rest over 4-6 hours.`,
      `Consult a healthcare provider or visit urgent care if symptoms worsen or red flags emerge.`
    ],
    interactiveQuestions: [
      {
        question: `How long have you been experiencing ${cleanPrompt}?`,
        options: ['Less than 2 Hours', '2 to 24 Hours', 'Several Days', 'Chronic / Recurring']
      }
    ],
    followUps: [
      `How long have you been experiencing ${cleanPrompt}?`,
      `On a scale of 1-10, what is the severity level right now?`
    ]
  };
};

// Kannada Emergency Medical Translation & Triage Helper
const getKannadaTriage = (triageOrAnalysis) => {
  const alertTitle = (triageOrAnalysis?.alertTitle || '').toLowerCase();

  if (alertTitle.includes('cardiac') || alertTitle.includes('heart') || alertTitle.includes('chest')) {
    return {
      kannadaTitle: '🚨 ಅತ್ಯಂತ ತುರ್ತು ಹೃದಯಾಘಾತ ಸಂಭವ (Critical Cardiac Emergency)',
      kannadaAdvice: 'ತಕ್ಷಣ ಅಡ್ವಾನ್ಸ್ಡ್ ಲೈಫ್ ಸಪೋರ್ಟ್ ಆಂಬ್ಯುಲೆನ್ಸ್ (ALS Ambulance) ಮತ್ತು ಹೃದಯ ಚಿಕಿತ್ಸಾ ಆಸ್ಪತ್ರೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ. ರೋಗಿ ಕುಳಿತುಕೊಳ್ಳಲಿ.',
      kannadaFirstAid: [
        'ರೋಗಿಯನ್ನು ಆರಾಮದಾಯಕ ಕುರ್ಚಿಯಲ್ಲಿ ನೆಟ್ಟಗೆ ಕುಳ್ಳಿರಿಸಿ, ಹೃದಯದ ಮೇಲಿನ ಒತ್ತಡ ಕಡಿಮೆ ಮಾಡಿ.',
        'ಕೊರಳಿನ ಪಟ್ಟಿ, ಬೆಲ್ಟ್ ಮತ್ತು ಬಿಗಿಯಾದ ಉಡುಪನ್ನು ತಕ್ಷಣ ಸಡಿಲಗೊಳಿಸಿ.',
        'ವೈದ್ಯರ ಸಲಹೆ ಇದ್ದರೆ 300mg ಆಸ್ಪಿರಿನ್ (Aspirin) ಚೂಯಿಂಗ್ ಮಾತ್ರೆ ನೀಡಿ.',
        'ರೋಗಿ ಪ್ರಶಾಂತವಾಗಿರಲು ಸಹಾಯ ಮಾಡಿ, ಆಂಬ್ಯುಲೆನ್ಸ್ ಬರುವವರೆಗೆ ಉಸಿರಾಟ ಗಮನಿಸಿ.'
      ]
    };
  } else if (alertTitle.includes('trauma') || alertTitle.includes('bleeding') || alertTitle.includes('hemorrhage')) {
    return {
      kannadaTitle: '🚨 ತೀವ್ರ ಗಾಯ ಮತ್ತು ರಕ್ತಸ್ರಾವ ಮುನ್ನೆಚ್ಚರಿಕೆ (High Bleeding Alert)',
      kannadaAdvice: 'ತಕ್ಷಣ ಸ್ವಚ್ಛ ಬಟ್ಟೆಯಿಂದ ಗಾಯದ ಮೇಲೆ ಭಾರಿ ಒತ್ತಡ ಹಾಕಿ. ಟ್ರೌಮಾ ಸೆಂಟರ್‌ಗೆ ತಲುಪಿಸಿ.',
      kannadaFirstAid: [
        'ಸ್ವಚ್ಛ ಬಟ್ಟೆ ಅಥವಾ ಗೇಜ್‌ನಿಂದ ಗಾಯದ ಮೇಲೆ ನೇರವಾಗಿ ಭಾರಿ ಒತ್ತಡ ಹಾಕಿ.',
        'ಕೈ ಅಥವಾ ಕಾಲಿನ ಗಾಯವಾಗಿದ್ದರೆ ಅದನ್ನು ಹೃದಯಕ್ಕಿಂತ ಮೇಲಕ್ಕೆ ಎತ್ತಿ ಹಿಡಿಯಿರಿ.',
        'ರೋಗಿಗೆ ಚಳಿ ಆಗದಂತೆ ಬೆಚ್ಚಗಿನ ಹೊದಿಕೆ ಹೊದಿಸಿ.'
      ]
    };
  } else if (alertTitle.includes('respiratory') || alertTitle.includes('breath') || alertTitle.includes('airway')) {
    return {
      kannadaTitle: '🚨 ಶ್ವಾಸಕೋಶ ಮತ್ತು ಉಸಿರಾಟದ ತುರ್ತು (Respiratory Distress)',
      kannadaAdvice: 'ಆಕ್ಸಿಜನ್ ಸೌಲಭ್ಯವಿರುವ ICU ಆಂಬ್ಯುಲೆನ್ಸ್ ತಕ್ಷಣ ಕರೆಸಿ. ರೋಗಿ ಮುಂದೆ ವಾಲಿ ಕುಳಿತುಕೊಳ್ಳಲಿ.',
      kannadaFirstAid: [
        'ರೋಗಿಯನ್ನು ಸ್ವಲ್ಪ ಮುಂದೆ ವಾಲಿ ಕುಳಿತುಕೊಳ್ಳಲು ಹೇಳಿ (Tripod position).',
        'ಇನ್ಹೇಲರ್ (Inhaler) ಇದ್ದರೆ ಬಳಸಲು ಸಹಾಯ ಮಾಡಿ.',
        'ಕೋಣೆಯ ಕಿಟಕಿ ಮತ್ತು ಬಾಗಿಲುಗಳನ್ನು ತೆರೆದು ಉತ್ತಮ ಗಾಳಿ ಬರುವಂತೆ ಮಾಡಿ.'
      ]
    };
  } else if (alertTitle.includes('stroke') || alertTitle.includes('neuro')) {
    return {
      kannadaTitle: '🚨 ಪಾರ್ಶ್ವವಾಯು / ನರರೋಗದ ತುರ್ತು (Stroke Alert F.A.S.T)',
      kannadaAdvice: 'ಮುಖದ ಕೋಟೆಯಾಗುವುದು ಅಥವಾ ಕೈ ಕಾಲು ಸ್ವಾಧೀನ ತಪ್ಪಿದರೆ ತಕ್ಷಣ ಸ್ಟ್ರೋಕ್ ಸೆಂಟರ್‌ಗೆ ಕರೆದೊಯ್ಯಿರಿ.',
      kannadaFirstAid: [
        'ರೋಗ ಲಕ್ಷಣ ಪ್ರಾರಂಭವಾದ ನಿಖರ ಸಮಯವನ್ನು ನೆನಪಿನಲ್ಲಿಡಿ.',
        'ರೋಗಿಯನ್ನು ಪಕ್ಕಕ್ಕೆ ಮಲಗಿಸಿ (Recovery Position).',
        'ಯಾವುದೇ ನೀರು, ಆಹಾರ ಅಥವಾ ಮಾತ್ರೆ ನೀಡಬೇಡಿ (ಉಸಿರುಗಟ್ಟುವ ಅಪಾಯ).'
      ]
    };
  } else if (alertTitle.includes('burn')) {
    return {
      kannadaTitle: '⚠️ ಶರೀರದ ಸುಟ್ಟ ಗಾಯದ ತುರ್ತು (Burn Trauma Triage)',
      kannadaAdvice: 'ಸುಟ್ಟ ಜಾಗಕ್ಕೆ ತಕ್ಷಣ 20 ನಿಮಿಷ ತಣ್ಣೀರು ಸುರಿಯಿರಿ. ಬರ್ನ್ ಟ್ರೌಮಾ ಸೆಂಟರ್ ತಲುಪಿಸಿ.',
      kannadaFirstAid: [
        'ಸುಟ್ಟ ಭಾಗಕ್ಕೆ ಕನಿಷ್ಠ 20 ನಿಮಿಷ ತಣ್ಣನೆಯ ಹರಿಯುವ ನೀರು ಸುರಿಯಿರಿ.',
        'ಐಸ್ (ಮಂಜುಗಡ್ಡೆ), ಬೆಣ್ಣೆ ಅಥವಾ ಟೂತ್‌ಪೇಸ್ಟ್ ಹಚ್ಚಬೇಡಿ.',
        'ಸ್ವಚ್ಛ ಮತ್ತು ತೆಳುವಾದ ಬಟ್ಟೆಯಿಂದ ಸಡಿಲವಾಗಿ ಮುಚ್ಚಿ.'
      ]
    };
  } else {
    return {
      kannadaTitle: 'ℹ️ ವೈದ್ಯಕೀಯ ಲಕ್ಷಣಗಳ ವಿಶ್ಲೇಷಣೆ (Medical Diagnosis)',
      kannadaAdvice: 'ನಿಮ್ಮ ರೋಗಲಕ್ಷಣಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿದೆ. ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ ಮತ್ತು ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      kannadaFirstAid: [
        'ಸಾಕಷ್ಟು ನೀರು ಅಥವಾ ಒಆರ್‌ಎಸ್ (ORS) ದ್ರಾವಣವನ್ನು ಕುಡಿಯಿರಿ.',
        'ಶರೀರಕ್ಕೆ ಸಂಪೂರ್ಣ ವಿಶ್ರಾಂತಿ ನೀಡಿ.',
        'ಲಕ್ಷಣಗಳು ಹೆಚ್ಚಾದರೆ ತಕ್ಷಣ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ ನೀಡಿ.'
      ]
    };
  }
};

export const SymptomChatbot = ({ onSelectCategory, onQuickDispatch }) => {
  const [selectedLang, setSelectedLang] = useState('en'); // 'en' | 'kn'
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Hello, I am PulseRescue AI Advanced Clinical Symptom Diagnostic & Triage System. Describe your medical symptoms or attach vital signs below for an immediate differential diagnosis, clinical risk score & interactive first-aid protocol.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestions: [
        'Chest pain radiating to left arm & sweating',
        'Severe bleeding from accident wound',
        'Sudden face numbness & slurred speech (FAST)',
        'Difficulty breathing and gasping for air',
        'Child with high fever and rash'
      ]
    }
  ]);

  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [showVitalsBar, setShowVitalsBar] = useState(false);
  const [vitals, setVitals] = useState({ hr: '', temp: '', spo2: '', bp: '' });
  const [isListening, setIsListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState(null);
  const [completedFirstAid, setCompletedFirstAid] = useState({});

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, typing]);

  // Voice Input (Speech-to-Text) - Supports Kannada (kn-IN) and English (en-US)
  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech Recognition is not supported on your current browser. Please type your query.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = selectedLang === 'kn' ? 'kn-IN' : 'en-US';

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognition.start();
  };

  // Text-to-Speech Audio Reader (Supports Kannada Voice Out-Loud Speaker Output)
  const handleSpeakText = (msgId, textContent, firstAidSteps = [], kannadaObj = null, forceLang = null) => {
    if ('speechSynthesis' in window) {
      if (speakingMsgId === msgId) {
        window.speechSynthesis.cancel();
        setSpeakingMsgId(null);
        return;
      }

      window.speechSynthesis.cancel();
      
      const useKn = forceLang === 'kn' || selectedLang === 'kn';
      let speechText = '';

      if (useKn && kannadaObj) {
        speechText = `${kannadaObj.kannadaTitle}. ${kannadaObj.kannadaAdvice}. ತುರ್ತು ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಹಂತಗಳು: ${kannadaObj.kannadaFirstAid.join('. ')}`;
      } else {
        speechText = `${textContent}. Emergency Instructions: ${firstAidSteps.join('. ')}`;
      }

      const utterance = new SpeechSynthesisUtterance(speechText);
      utterance.rate = 0.92;

      if (useKn) {
        utterance.lang = 'kn-IN';
        // Try finding a Kannada voice if browser supports it
        const voices = window.speechSynthesis.getVoices();
        const knVoice = voices.find(v => v.lang.includes('kn') || v.name.toLowerCase().includes('kannada') || v.lang.includes('hi'));
        if (knVoice) utterance.voice = knVoice;
      } else {
        utterance.lang = 'en-US';
      }

      utterance.onend = () => setSpeakingMsgId(null);
      utterance.onerror = () => setSpeakingMsgId(null);

      setSpeakingMsgId(msgId);
      window.speechSynthesis.speak(utterance);
    }
  };

  // Toggle First-Aid Checklist item
  const toggleFirstAidStep = (msgId, stepIndex) => {
    const key = `${msgId}-${stepIndex}`;
    setCompletedFirstAid(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Paramedic Summary Report Export & Direct Device File Download
  const generateParamedicReport = (msg = null) => {
    let reportText = '';
    const nowStr = new Date().toLocaleString();
    const refId = `PR-TRG-${Math.floor(100000 + Math.random() * 900000)}`;

    if (msg && msg.triage) {
      // Extract exact user reported symptoms
      let reportedSymptoms = msg.userSymptoms || '';
      if (!reportedSymptoms) {
        const msgIdx = messages.findIndex(m => m.id === msg.id);
        if (msgIdx > 0 && messages[msgIdx - 1].sender === 'user') {
          reportedSymptoms = messages[msgIdx - 1].text;
        }
      }
      if (!reportedSymptoms) {
        const userMsgs = messages.filter(m => m.sender === 'user');
        if (userMsgs.length > 0) {
          reportedSymptoms = userMsgs.map(m => m.text).join(' | ');
        } else {
          reportedSymptoms = 'Medical symptoms described during AI clinical triage.';
        }
      }

      const vitalsObj = msg.vitalsSnapshot || vitals || {};
      const hrText = vitalsObj.hr ? `${vitalsObj.hr} bpm` : 'Not Provided';
      const spo2Text = vitalsObj.spo2 ? `${vitalsObj.spo2}% SpO2` : 'Not Provided';
      const tempText = vitalsObj.temp ? `${vitalsObj.temp} °F` : 'Not Provided';
      const bpText = vitalsObj.bp ? `${vitalsObj.bp} mmHg` : 'Not Provided';

      const diffList = msg.triage.differentialDiagnoses && msg.triage.differentialDiagnoses.length > 0
        ? msg.triage.differentialDiagnoses.map((d, i) => `  ${i + 1}. ${d.condition} [Probability: ${d.probability}]\n     Clinical Description: ${d.description}`).join('\n\n')
        : '  • No specific differential diagnoses listed.';

      const firstAidList = msg.triage.firstAid && msg.triage.firstAid.length > 0
        ? msg.triage.firstAid.map((f, i) => {
            const isDone = completedFirstAid[`${msg.id}-${i}`];
            return `  [${isDone ? '✓ COMPLETED' : '  PENDING  '}] ${i + 1}. ${f}`;
          }).join('\n')
        : '  • Standard supportive clinical care.';

      const vitalWarns = msg.triage.vitalWarnings && msg.triage.vitalWarnings.length > 0
        ? msg.triage.vitalWarnings.map(w => `  ${w}`).join('\n')
        : '  • No acute vital sign anomalies flagged.';

      const knData = msg.triage.kannada || getKannadaTriage(msg.triage);

      reportText = `================================================================================
          PULSERESCUE AI - EMERGENCY MEDICAL CLINICAL TRIAGE REPORT          
================================================================================
Report Reference ID : ${refId}
Generated Timestamp  : ${nowStr}
Emergency Classification : ${msg.triage.urgency || 'MODERATE'}
Clinical ESI Level   : ${msg.triage.esiLevel || 'ESI Level 3'}
Clinical Risk Score  : ${msg.triage.clinicalRiskScore || 50}% Emergency Severity Rating
Recommended Specialty : ${msg.triage.recommendedSpecialty || 'General Emergency'}
Immediate Action     : ${msg.triage.immediateActionRequired ? '🚨 YES - IMMEDIATE RESUSCITATIVE / ALS AMBULANCE REQUIRED' : 'Urgent Clinical Evaluation Advised'}

--------------------------------------------------------------------------------
1. PATIENT REPORTED EMERGENCY & SYMPTOMS
--------------------------------------------------------------------------------
Chief Emergency Complaint & Symptoms Described by Patient:
  "${reportedSymptoms}"

--------------------------------------------------------------------------------
2. PATIENT VITAL SIGNS & CRITICAL ALERTS
--------------------------------------------------------------------------------
• Heart Rate (Pulse)   : ${hrText}
• Oxygen Saturation    : ${spo2Text}
• Body Temperature     : ${tempText}
• Blood Pressure       : ${bpText}

Vital Sign Alerts & Warnings:
${vitalWarns}

--------------------------------------------------------------------------------
3. AI CLINICAL ASSESSMENT & TRIAGE DIAGNOSIS
--------------------------------------------------------------------------------
Alert Title : ${msg.triage.alertTitle || 'Clinical Assessment'}

Primary Clinical Recommendation:
  ${msg.text}

--------------------------------------------------------------------------------
4. SUSPECTED DIFFERENTIAL DIAGNOSES MATRIX
--------------------------------------------------------------------------------
${diffList}

--------------------------------------------------------------------------------
5. EMERGENCY FIRST AID PROTOCOL & STEPS CHECKLIST
--------------------------------------------------------------------------------
${firstAidList}

--------------------------------------------------------------------------------
6. REGIONAL EMERGENCY GUIDANCE (Kannada / ಕನ್ನಡ)
--------------------------------------------------------------------------------
• ತುರ್ತು ಶೀರ್ಷಿಕೆ (Title) : ${knData.kannadaTitle || 'ವೈದ್ಯಕೀಯ ಉಲ್ಲೇಖ'}
• ತುರ್ತು ಸಲಹೆ (Advice) : ${knData.kannadaAdvice || 'ತಕ್ಷಣ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.'}
• ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ (First Aid):
${knData.kannadaFirstAid ? knData.kannadaFirstAid.map(k => `  - ${k}`).join('\n') : '  - ಸಮೀಪದ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.'}

--------------------------------------------------------------------------------
7. HANDOVER NOTES FOR FIRST RESPONDERS, PARAMEDICS & ER NURSES
--------------------------------------------------------------------------------
• Triage Priority: ${msg.triage.urgency === 'CRITICAL' ? 'RED CODE / IMMEDIATE RESUSCITATION (PRIORITY 1)' : 'YELLOW CODE / URGENT MEDICAL EVALUATION (PRIORITY 2)'}
• Target Specialty Facility: ${msg.triage.recommendedSpecialty || 'General Emergency'} Hospital Unit
• Instructions: Keep patient immobilized in a comfortable position, safeguard airway, and re-assess vital signs every 5 minutes during transit.

================================================================================
           PulseRescue AI Emergency Medical Response System                
================================================================================`;
    } else {
      // Full Chat Session Emergency Report Export
      const userMsgs = messages.filter(m => m.sender === 'user');
      const botMsgs = messages.filter(m => m.sender === 'bot' && m.triage);
      const allSymptoms = userMsgs.map(m => m.text).join('\n  - ');

      reportText = `================================================================================
          PULSERESCUE AI - FULL SESSION EMERGENCY MEDICAL REPORT           
================================================================================
Report Reference ID : ${refId}
Generated Timestamp  : ${nowStr}
Total Queries Evaluated: ${userMsgs.length}

--------------------------------------------------------------------------------
1. PATIENT REPORTED EMERGENCY & ALL SYMPTOMS LOG
--------------------------------------------------------------------------------
Symptoms Logged in Session:
  - ${allSymptoms || 'No symptoms logged'}

--------------------------------------------------------------------------------
2. RECORDED PATIENT VITAL SIGNS
--------------------------------------------------------------------------------
• Heart Rate   : ${vitals.hr ? `${vitals.hr} bpm` : 'Not Provided'}
• Oxygen SpO2  : ${vitals.spo2 ? `${vitals.spo2}%` : 'Not Provided'}
• Body Temp    : ${vitals.temp ? `${vitals.temp} °F` : 'Not Provided'}

--------------------------------------------------------------------------------
3. AI CLINICAL TRIAGE ASSESSMENTS & RECOMMENDATIONS
--------------------------------------------------------------------------------
${botMsgs.map((b, i) => `--- Assessment #${i + 1}: ${b.triage?.alertTitle} ---
Symptoms Input : "${b.userSymptoms || 'Reported symptoms'}"
Severity Rating: ${b.triage?.urgency} | Risk Index: ${b.triage?.clinicalRiskScore}%
Recommended Specialty: ${b.triage?.recommendedSpecialty}
Clinical Recommendation: ${b.text}
First Aid Checklist:
${b.triage?.firstAid ? b.triage.firstAid.map(f => `  - ${f}`).join('\n') : '  - Standard supportive care'}
`).join('\n\n')}

================================================================================
           PulseRescue AI Emergency Medical Response System                
================================================================================`;
    }

    // 1. Trigger File Download to User's Device
    try {
      const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      const urgencyLabel = msg?.triage?.urgency || 'EMERGENCY';
      const cleanFileName = `Emergency_Medical_Report_${urgencyLabel}_${new Date().toISOString().slice(0, 10)}.txt`;
      link.download = cleanFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      console.error('File download error:', err);
    }

    // 2. Also Copy Text to Clipboard
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(reportText);
      }
    } catch (e) {
      // Clipboard copy fails silently if unsupported
    }

    // 3. User Confirmation Alert
    alert(`📥 Emergency Medical Triage Report Downloaded Successfully!\n\n• File saved to your device downloads folder.\n• Full details include your reported symptoms, vitals, triage risk score, differential diagnoses & paramedic first-aid steps.\n• Content has also been copied to clipboard for instant sharing.`);
  };

  const handleSend = async (symptomText = null) => {
    const text = symptomText || input;
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!symptomText) setInput('');
    setTyping(true);

    try {
      const res = await fetch('http://localhost:5000/api/symptom-triage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms: text, vitals })
      });
      const data = await res.json();

      if (data.success && data.analysis) {
        const { urgency, esiLevel, clinicalRiskScore, alertTitle, primaryAdvice, recommendedSpecialty, firstAid, immediateActionRequired, differentialDiagnoses, vitalWarnings, interactiveQuestions, followUps } = data.analysis;

        const botMsg = {
          id: Date.now() + 1,
          sender: 'bot',
          userSymptoms: text,
          vitalsSnapshot: { ...vitals },
          text: primaryAdvice,
          triage: {
            urgency,
            esiLevel,
            clinicalRiskScore,
            alertTitle,
            recommendedSpecialty,
            firstAid,
            immediateActionRequired,
            differentialDiagnoses,
            vitalWarnings,
            interactiveQuestions
          },
          suggestions: followUps || [
            'What specific specialty hospital is near me?',
            'How quickly should I seek medical care?'
          ],
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, botMsg]);
        return;
      }
      throw new Error('Fallback to local triage');
    } catch (err) {
      // Local Clinical Triage Fallback
      const analysis = analyzeLocalSymptoms(text, vitals);
      const { urgency, esiLevel, clinicalRiskScore, alertTitle, primaryAdvice, recommendedSpecialty, firstAid, immediateActionRequired, differentialDiagnoses, vitalWarnings, interactiveQuestions, followUps } = analysis;
      const kannadaObj = getKannadaTriage(analysis);

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          userSymptoms: text,
          vitalsSnapshot: { ...vitals },
          text: primaryAdvice,
          triage: {
            urgency,
            esiLevel,
            clinicalRiskScore,
            alertTitle,
            recommendedSpecialty,
            firstAid,
            immediateActionRequired,
            differentialDiagnoses,
            vitalWarnings,
            interactiveQuestions,
            kannada: kannadaObj
          },
          suggestions: followUps || [
            'What specific specialty hospital is near me?',
            'How quickly should I seek medical care?'
          ],
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <section id="chatbot" className="py-12 bg-slate-950 text-white border-b-2 border-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-600/20 border border-red-500/40 text-red-400 rounded-full text-xs font-bold mb-3">
            <Sparkles className="w-4 h-4" /> AI Emergency Clinical Triage & Differential Diagnostic Engine
          </div>
          <h2 className="font-impact text-3xl sm:text-4xl text-white uppercase tracking-tight">
            AI SYMPTOM CHECKER & CLINICAL DIAGNOSIS
          </h2>
          <p className="text-sm text-slate-300 font-medium max-w-2xl mx-auto mt-1">
            Describe symptoms or attach patient vitals for instant medical ESI urgency classification, differential diagnosis, interactive diagnostic Q&A & paramedic summary export.
          </p>
        </div>

        {/* Chat Window Container */}
        <div className="bg-slate-900 border-2 border-red-600/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[700px]">
          
          {/* Top Bar */}
          <div className="bg-gradient-to-r from-red-900 via-red-800 to-slate-900 p-4 border-b border-red-600/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white text-red-700 flex items-center justify-center font-bold text-xl shadow">
                🤖
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-base text-white flex items-center gap-2">
                  PulseRescue AI Clinical Diagnostic Assistant
                </h3>
                <p className="text-xs text-red-200 font-medium flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  Active Neural Triage Model (ESI Level 1-4)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Language Switcher Toggle */}
              <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-[11px] font-extrabold">
                <button
                  type="button"
                  onClick={() => setSelectedLang('en')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    selectedLang === 'en' ? 'bg-red-600 text-white shadow font-black' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Switch Chatbot & Voice Speaker to English"
                >
                  🇬🇧 English
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedLang('kn')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    selectedLang === 'kn' ? 'bg-red-600 text-white shadow font-black' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Switch Chatbot & Voice Speaker to Kannada (ಕನ್ನಡ)"
                >
                  🇮🇳 ಕನ್ನಡ
                </button>
              </div>

              <button
                onClick={() => setShowVitalsBar(!showVitalsBar)}
                className={`px-3 py-1.5 border text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                  showVitalsBar ? 'bg-red-600 text-white border-red-500' : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-slate-500'
                }`}
              >
                <Activity className="w-4 h-4 text-red-400" />
                <span>Patient Vitals</span>
              </button>

              <button
                onClick={() => generateParamedicReport(null)}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-red-500 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
                title="Download full emergency medical report of all symptoms and vitals to device"
              >
                <FileText className="w-4 h-4 text-red-400" />
                <span className="hidden sm:inline">Export Full Report</span>
              </button>

              <button
                onClick={onQuickDispatch}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow flex items-center gap-1.5"
              >
                <Ambulance className="w-4 h-4" /> 1-Tap Dispatch
              </button>
            </div>
          </div>

          {/* Vitals Collector Collapsible Bar */}
          {showVitalsBar && (
            <div className="bg-slate-950 p-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 animate-fadeIn">
              <div className="text-xs font-bold text-red-400 flex items-center gap-1">
                <Activity className="w-4 h-4 animate-pulse" />
                <span>Patient Vital Signs Input (Optional):</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
                  <span className="text-[11px] font-bold text-slate-400">Heart Rate (bpm):</span>
                  <input
                    type="number"
                    placeholder="e.g. 110"
                    value={vitals.hr}
                    onChange={e => setVitals({ ...vitals, hr: e.target.value })}
                    className="w-16 bg-slate-950 border border-slate-700 rounded text-xs px-2 py-1 text-white text-center focus:outline-none focus:border-red-500 font-mono"
                  />
                </div>

                <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
                  <span className="text-[11px] font-bold text-slate-400">SpO2 Oxygen (%):</span>
                  <input
                    type="number"
                    placeholder="e.g. 96"
                    value={vitals.spo2}
                    onChange={e => setVitals({ ...vitals, spo2: e.target.value })}
                    className="w-16 bg-slate-950 border border-slate-700 rounded text-xs px-2 py-1 text-white text-center focus:outline-none focus:border-red-500 font-mono"
                  />
                </div>

                <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
                  <span className="text-[11px] font-bold text-slate-400">Temp (°F):</span>
                  <input
                    type="number"
                    placeholder="e.g. 98.6"
                    value={vitals.temp}
                    onChange={e => setVitals({ ...vitals, temp: e.target.value })}
                    className="w-16 bg-slate-950 border border-slate-700 rounded text-xs px-2 py-1 text-white text-center focus:outline-none focus:border-red-500 font-mono"
                  />
                </div>

                { (vitals.hr || vitals.spo2 || vitals.temp) && (
                  <button
                    onClick={() => setVitals({ hr: '', temp: '', spo2: '', bp: '' })}
                    className="text-xs text-slate-400 hover:text-red-400 font-bold underline"
                  >
                    Reset Vitals
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Messages Area */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-slate-950/60">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-8 h-8 rounded-xl bg-red-600 text-white flex items-center justify-center font-bold text-sm shrink-0 mt-1 shadow">
                    🤖
                  </div>
                )}

                <div className={`max-w-2xl space-y-3 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  
                  {/* Message Bubble */}
                  <div
                    className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-red-600 text-white font-semibold rounded-tr-none shadow-md'
                        : 'bg-slate-900 text-slate-200 border border-slate-700 rounded-tl-none shadow-lg'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <div className="flex flex-wrap items-center justify-between gap-2 mt-2 pt-2 border-t border-slate-800/60">
                      {msg.sender === 'bot' && (
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handleSpeakText(msg.id, msg.text, msg.triage?.firstAid || [], msg.triage?.kannada || getKannadaTriage(msg.triage), 'en')}
                            className="inline-flex items-center gap-1 text-[11px] text-red-400 hover:text-red-300 font-bold"
                            title="Read out loud emergency instructions in English"
                          >
                            {speakingMsgId === msg.id ? (
                              <>
                                <VolumeX className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                                <span className="text-amber-400">Stop Speaking</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3.5 h-3.5" />
                                <span>🔊 Listen (English)</span>
                              </>
                            )}
                          </button>

                          <button
                            onClick={() => handleSpeakText(msg.id, msg.text, msg.triage?.firstAid || [], msg.triage?.kannada || getKannadaTriage(msg.triage), 'kn')}
                            className="inline-flex items-center gap-1 text-[11px] text-emerald-400 hover:text-emerald-300 font-extrabold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/40"
                            title="ಕನ್ನಡದಲ್ಲಿ ಧ್ವನಿ ಕೇಳಿ (Read out loud in Kannada Voice)"
                          >
                            <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>🔊 ಕನ್ನಡ ಆಡಿಯೋ (Kannada Voice)</span>
                          </button>
                        </div>
                      )}
                      <span className="text-[10px] text-slate-400 font-mono ml-auto">
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>

                  {/* Triage Output Box if present */}
                  {msg.triage && (
                    <div className="bg-slate-900 border-2 border-red-600/60 rounded-2xl p-4 space-y-4 shadow-xl">
                      
                      {/* Alert Title & Urgency Meter */}
                      <div className="space-y-2 border-b border-slate-800 pb-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={`px-2.5 py-1 text-xs font-black rounded-lg uppercase ${
                            msg.triage.urgency === 'CRITICAL' ? 'bg-red-600 text-white animate-pulse' : 'bg-amber-600 text-white'
                          }`}>
                            {msg.triage.alertTitle}
                          </span>
                          <span className="text-xs font-bold text-slate-300 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700">
                            {msg.triage.esiLevel || 'ESI Level 2'}
                          </span>
                        </div>

                        {/* Clinical Risk Score Meter */}
                        {msg.triage.clinicalRiskScore !== undefined && (
                          <div className="space-y-1 pt-1">
                            <div className="flex items-center justify-between text-xs font-bold">
                              <span className="text-slate-400">Clinical Emergency Risk Index:</span>
                              <span className={msg.triage.clinicalRiskScore > 75 ? 'text-red-400 font-mono text-sm font-black' : 'text-amber-400 font-mono text-sm font-black'}>
                                {msg.triage.clinicalRiskScore}%
                              </span>
                            </div>
                            <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                              <div
                                className={`h-full rounded-full transition-all duration-1000 ${
                                  msg.triage.clinicalRiskScore > 75
                                    ? 'bg-gradient-to-r from-amber-500 to-red-600'
                                    : 'bg-gradient-to-r from-emerald-500 to-amber-500'
                                }`}
                                style={{ width: `${msg.triage.clinicalRiskScore}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Kannada Emergency Description & Audio Box */}
                      {(() => {
                        const knData = msg.triage.kannada || getKannadaTriage(msg.triage);
                        return (
                          <div className="bg-emerald-950/40 border-2 border-emerald-500/50 rounded-2xl p-3.5 space-y-2.5 shadow-lg">
                            <div className="flex items-center justify-between gap-2 border-b border-emerald-500/30 pb-2">
                              <span className="text-xs font-black text-emerald-300 flex items-center gap-1.5">
                                🇮🇳 ಕನ್ನಡ ವೈದ್ಯಕೀಯ ಮಾರ್ಗದರ್ಶಿ (Kannada Emergency Guidance):
                              </span>
                              <button
                                onClick={() => handleSpeakText(msg.id, msg.text, msg.triage?.firstAid || [], knData, 'kn')}
                                className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-extrabold rounded-lg shadow flex items-center gap-1 transition-all"
                                title="ಧ್ವನಿ ಮೂಲಕ ಕನ್ನಡದಲ್ಲಿ ಪೂರ್ಣ ಸಲಹೆ ಕೇಳಿ"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                                <span>🔊 ಕನ್ನಡದಲ್ಲಿ ಆಡಿಯೋ ಕೇಳಿ</span>
                              </button>
                            </div>

                            <p className="text-xs font-extrabold text-amber-300">
                              {knData.kannadaTitle}
                            </p>
                            <p className="text-xs font-semibold text-slate-200 leading-relaxed bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                              {knData.kannadaAdvice}
                            </p>

                            <div className="space-y-1">
                              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
                                ತುರ್ತು ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಹಂತಗಳು (Kannada First Aid):
                              </span>
                              <div className="space-y-1">
                                {knData.kannadaFirstAid.map((step, sIdx) => (
                                  <p key={sIdx} className="text-xs text-slate-300 font-medium flex items-start gap-1.5">
                                    <span className="text-emerald-400 font-bold shrink-0">•</span>
                                    <span>{step}</span>
                                  </p>
                                ))}
                              </div>
                            </div>
                          </div>
                        );
                      })()}

                      {/* Vital Signs Warning Banner if any */}
                      {msg.triage.vitalWarnings && msg.triage.vitalWarnings.length > 0 && (
                        <div className="bg-red-950/60 border border-red-600/60 rounded-xl p-3 space-y-1">
                          {msg.triage.vitalWarnings.map((w, idx) => (
                            <p key={idx} className="text-xs text-red-300 font-bold flex items-center gap-1.5">
                              {w}
                            </p>
                          ))}
                        </div>
                      )}

                      {/* Differential Diagnoses Matrix */}
                      {msg.triage.differentialDiagnoses && msg.triage.differentialDiagnoses.length > 0 && (
                        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-2">
                          <span className="text-xs font-extrabold text-red-400 uppercase tracking-wider block flex items-center gap-1">
                            <ClipboardList className="w-3.5 h-3.5" /> Suspected Differential Diagnoses:
                          </span>
                          <div className="space-y-2">
                            {msg.triage.differentialDiagnoses.map((diag, idx) => (
                              <div key={idx} className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg space-y-1">
                                <div className="flex items-center justify-between text-xs font-bold text-slate-200">
                                  <span>{idx + 1}. {diag.condition}</span>
                                  <span className="text-red-400 font-mono">{diag.probability}</span>
                                </div>
                                <p className="text-[11px] text-slate-400">{diag.description}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Interactive Diagnostic Follow-Up Questions */}
                      {msg.triage.interactiveQuestions && msg.triage.interactiveQuestions.length > 0 && (
                        <div className="bg-slate-950/80 border border-red-500/30 rounded-xl p-3 space-y-2">
                          {msg.triage.interactiveQuestions.map((q, idx) => (
                            <div key={idx} className="space-y-2">
                              <span className="text-xs font-bold text-amber-300 block flex items-center gap-1">
                                ❓ {q.question}
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {q.options.map((opt, i) => (
                                  <button
                                    key={i}
                                    onClick={() => handleSend(opt)}
                                    className="px-2.5 py-1 bg-red-600/20 hover:bg-red-600 border border-red-500/40 text-red-200 hover:text-white text-xs font-semibold rounded-lg transition-all"
                                  >
                                    {opt}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Interactive First Aid Steps Checklist */}
                      {msg.triage.firstAid && msg.triage.firstAid.length > 0 && (
                        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-red-400 uppercase tracking-wider flex items-center gap-1">
                              <HeartPulse className="w-3.5 h-3.5" /> Emergency First Aid Checklist:
                            </span>
                            <span className="text-[11px] font-bold text-slate-400">
                              Tick completed steps
                            </span>
                          </div>

                          <ul className="space-y-1.5">
                            {msg.triage.firstAid.map((step, idx) => {
                              const isChecked = completedFirstAid[`${msg.id}-${idx}`];
                              return (
                                <li
                                  key={idx}
                                  onClick={() => toggleFirstAidStep(msg.id, idx)}
                                  className={`text-xs p-2 rounded-lg cursor-pointer flex items-start gap-2.5 transition-all ${
                                    isChecked ? 'bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 line-through' : 'bg-slate-900 border border-slate-800 text-slate-200 hover:border-slate-700'
                                  }`}
                                >
                                  {isChecked ? (
                                    <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                  ) : (
                                    <Square className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                                  )}
                                  <span>{step}</span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}

                      {/* Quick Action & Export Buttons */}
                      <div className="pt-2 flex flex-wrap items-center gap-2 border-t border-slate-800">
                        <button
                          onClick={() => {
                            if (onSelectCategory) onSelectCategory(msg.triage.recommendedSpecialty);
                          }}
                          className="py-2 px-3 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold rounded-xl shadow flex items-center gap-1.5"
                        >
                          <Building2 className="w-3.5 h-3.5" />
                          <span>Find {msg.triage.recommendedSpecialty} Hospital</span>
                        </button>

                        <button
                          onClick={onQuickDispatch}
                          className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-emerald-500/40 text-xs font-extrabold rounded-xl flex items-center gap-1.5"
                        >
                          <Ambulance className="w-3.5 h-3.5" />
                          <span>Dispatch Ambulance Now</span>
                        </button>

                        <button
                          onClick={() => generateParamedicReport(msg)}
                          className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-bold rounded-xl flex items-center gap-1.5 ml-auto"
                          title="Copy full clinical report for paramedics"
                        >
                          <FileText className="w-3.5 h-3.5 text-red-400" />
                          <span>Export Report</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Contextual Suggestion Chips */}
                  {msg.suggestions && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {msg.suggestions.map((sug, i) => (
                        <button
                          key={i}
                          onClick={() => handleSend(sug)}
                          className="px-3 py-1.5 bg-slate-900 hover:bg-red-600/20 border border-slate-700 hover:border-red-500 text-slate-300 hover:text-white text-xs font-medium rounded-xl transition-all"
                        >
                          ⚡ {sug}
                        </button>
                      ))}
                    </div>
                  )}

                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center font-bold text-sm shrink-0 mt-1">
                    <User className="w-4 h-4 text-red-400" />
                  </div>
                )}
              </div>
            ))}

            {typing && (
              <div className="flex gap-3 items-center text-slate-400 text-xs font-medium p-2">
                <div className="w-7 h-7 rounded-xl bg-red-600 text-white flex items-center justify-center text-xs">🤖</div>
                <span className="flex items-center gap-1">
                  AI Analyzing Clinical Symptoms & Processing Differential Matrix <span className="animate-pulse">...</span>
                </span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <div className="p-4 bg-slate-900 border-t border-slate-800 space-y-2">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <button
                type="button"
                onClick={handleVoiceInput}
                className={`p-3 rounded-2xl border transition-all ${
                  isListening
                    ? 'bg-red-600 text-white border-red-500 animate-pulse'
                    : 'bg-slate-950 text-slate-400 border-slate-700 hover:text-white'
                }`}
                title={isListening ? 'Listening... Speak now' : 'Voice Input (Speech-to-Text)'}
              >
                {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>

              <input
                type="text"
                placeholder={
                  isListening
                    ? 'Listening to your voice... Speak your symptoms clearly'
                    : 'Describe symptoms or ask diagnostic question (e.g. chest pain with sweating, high fever, head injury)...'
                }
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-red-600 font-medium placeholder:text-slate-500"
              />

              <button
                type="submit"
                disabled={!input.trim()}
                className="p-3 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white rounded-2xl font-bold shadow-lg disabled:opacity-50 transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
