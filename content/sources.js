const sources = {
  incidentGuide: [
    "NHS England",
    "Recording patient safety events and levels of harm",
    "https://www.england.nhs.uk/long-read/policy-guidance-on-recording-patient-safety-events-and-levels-of-harm/",
  ],
  vempMethods: [
    "Clinical Neurophysiology Practice",
    "Vestibular evoked myogenic potentials · methods and pitfalls",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC6430081/",
  ],
  vhitMethods: [
    "Frontiers in Neurology",
    "Video head impulse testing · geometry and interpretation",
    "https://www.frontiersin.org/journals/neurology/articles/10.3389/fneur.2023.1147253/full",
  ],
  bsa: [
    "BSA",
    "Current recommended procedures",
    "https://www.thebsa.org.uk/guidance-and-resources/current-guidance/?resource=recommended-procedures",
  ],
  guide: [
    "BSA",
    "Current guidance and practice documents",
    "https://www.thebsa.org.uk/guidance-and-resources/current-guidance/",
  ],
  had: [
    "HCPC",
    "Hearing aid dispensers • proficiency",
    "https://www.hcpc-uk.org/standards/standards-of-proficiency/hearing-aid-dispensers/",
  ],
  cs: [
    "HCPC",
    "Clinical scientists • proficiency",
    "https://www.hcpc-uk.org/standards/standards-of-proficiency/clinical-scientists/",
  ],
  scope: [
    "HCPC",
    "Hearing aid dispensing • protected function",
    "https://www.hcpc-uk.org/about-us/who-we-regulate/the-professions/protected-function/",
  ],
  profile12: [
    "HCPC",
    "Putting your CPD profile together",
    "https://www.hcpc-uk.org/cpd/completing-a-cpd-profile-for-audit/putting-your-cpd-profile-together/",
  ],
  cpd: [
    "HCPC",
    "Continuing professional development",
    "https://www.hcpc-uk.org/standards/standards-of-continuing-professional-development/",
  ],
  ahcs: [
    "AHCS",
    "Registration routes for healthcare science practitioners",
    "https://ahcs.ac.uk/registration/psa-accredited-register/healthcare-science-practitioner-register/who-can-apply-and-application-routes/",
  ],
  ng98: [
    "NICE",
    "NG98 • Hearing loss in adults",
    "https://www.nice.org.uk/guidance/ng98",
  ],
  ng155: ["NICE", "NG155 • Tinnitus", "https://www.nice.org.uk/guidance/ng155"],
  ng233: [
    "NICE",
    "NG233 • Otitis media with effusion in under 12s",
    "https://www.nice.org.uk/guidance/ng233",
  ],
  access: [
    "NHS England",
    "Accessible Information Standard",
    "https://www.england.nhs.uk/publication/accessible-information-standard/",
  ],
  child: [
    "NHS England",
    "Paediatric hearing services improvement programme",
    "https://www.england.nhs.uk/long-read/paediatric-hearing-services-improvement-programme-system-recommendations-for-immediate-action/",
  ],
  screen: [
    "GOV.UK",
    "Newborn hearing screening • follow-up and referral",
    "https://www.gov.uk/government/publications/surveillance-and-audiological-referral-guidelines",
  ],
  capacity: [
    "GOV.UK",
    "Mental Capacity Act Code of Practice • England and Wales",
    "https://www.gov.uk/government/publications/mental-capacity-act-code-of-practice",
  ],
  devices: [
    "MHRA",
    "Using medical devices • checklists",
    "https://www.gov.uk/government/publications/devices-in-practice-checklists-for-using-medical-devices/devices-in-practice-checklists-for-using-medical-devices",
  ],
  work: [
    "HSE",
    "Hearing surveillance at work",
    "https://www.hse.gov.uk/noise/healthsurveillance.htm",
  ],
  baa: [
    "BAA",
    "Adult onward referral guidance • 2023 edition",
    "https://www.baaudiology.org/wp-content/uploads/2023/04/Onward-Referral-Guidance-for-Adult-Audiology-Service-Users-Sept-23.pdf",
  ],
  ear: [
    "NIDCD",
    "How hearing works • science background, US",
    "https://www.nidcd.nih.gov/health/how-do-we-hear",
  ],
  loss: ["NHS", "Hearing loss", "https://www.nhs.uk/conditions/hearing-loss/"],
  aids: [
    "NHS",
    "Hearing aids and implants",
    "https://www.nhs.uk/tests-and-treatments/hearing-aids-and-implants/",
  ],
  rem: [
    "BSA",
    "Probe microphone verification • 2018 edition",
    "https://www.thebsa.org.uk/wp-content/uploads/2023/10/REMS-2018.pdf",
  ],
};
const procedureNotes = [
  [
    8,
    "Compare a measure of middle-ear movement with a reflex measurement. Which recording conditions would you check before comparing results?",
  ],
  [
    15,
    "Identify the stimulus, transducer and reference used. Explain why a number without its reference can be misleading.",
  ],
  [
    15,
    "Locate the newborn-specific recording requirements and the checks that distinguish a repeatable response from noise.",
  ],
  [
    14,
    "How would you tell a conditioned response from a chance head turn? Discuss the role of the second observer.",
  ],
  [
    12,
    "Identify the checks that must precede impression taking and the circumstances in which you would seek help.",
  ],
  [
    20,
    "How does a surveillance record differ from a diagnostic report? Identify the information needed for a valid comparison over time.",
  ],
  [
    13,
    "Find the instructions on consent and stopping. How would you make it easy for a patient to withdraw?",
  ],
  [
    15,
    "Compare the origin of a cortical response with that of a brainstem response. Which question does each recording address?",
  ],
  [
    4,
    "Identify what these bedside tests can contribute and what still requires formal assessment.",
  ],
  [
    6,
    "Find the preparation and documentation sections. Describe how to record a limited view without implying that the whole ear was examined.",
  ],
  [
    12,
    "Compare the paediatric document with the general impression procedure. Which competencies and safeguards are age-specific?",
  ],
  [
    15,
    "Find the controls used to distinguish a biological signal from stimulus artefact. Why does this distinction matter?",
  ],
  [
    15,
    "Identify the different sources of evidence used in assessment. Where does the guidance address uncertainty and follow-up?",
  ],
  [
    15,
    "Compare the scope of this document with the newborn procedure before choosing a reference for study.",
  ],
  [
    7,
    "Find the sections on masking and reliability. Explain why the responding ear can differ from the ear being tested.",
  ],
  [
    16,
    "Separate the position used, the reported symptoms and the observed eye movements in a fictional record.",
  ],
  [
    16,
    "Identify what needs to be recorded about viewing conditions and the quality of an eye movement recording.",
  ],
  [
    16,
    "Find the safety checks and limitations in the current document. Check the BSA index before using an older edition.",
  ],
];
Object.assign(sources, {
  conduct: [
    "HCPC",
    "Conduct, performance and ethics",
    "https://www.hcpc-uk.org/standards/standards-of-conduct-performance-and-ethics/",
  ],
  safeguarding: [
    "NHS England",
    "Safeguarding children, young people and adults at risk",
    "https://www.england.nhs.uk/long-read/safeguarding-children-young-people-and-adults-at-risk-in-the-nhs/",
  ],
  sin: [
    "BSA",
    "Speech in noise • 2019 edition",
    "https://www.thebsa.org.uk/wp-content/uploads/2023/10/OD104-80-BSA-Practice-Guidance-Speech-in-Noise-FINAL.Feb-2019.pdf",
  ],
  yellow: [
    "MHRA",
    "Yellow Card reporting guidance",
    "https://www.gov.uk/guidance/the-yellow-card-scheme-guidance-for-healthcare-professionals-patients-and-the-public",
  ],
  sound: [
    "NHS",
    "Noise sensitivity (hyperacusis)",
    "https://www.nhs.uk/conditions/hyperacusis/",
  ],
  adultScience: [
    "ASHA",
    "Adult hearing assessment • US background",
    "https://www.asha.org/practice-portal/clinical-topics/hearing-loss/",
  ],
  childScience: [
    "ASHA",
    "Child hearing assessment • US background",
    "https://www.asha.org/practice-portal/clinical-topics/hearing-loss-in-children/",
  ],
  vestibular: [
    "ASHA",
    "Balance system disorders • US background",
    "https://www.asha.org/practice-portal/clinical-topics/balance-system-disorders/",
  ],
  technology: [
    "ASHA",
    "Adult amplification • US background",
    "https://www.asha.org/Practice-Portal/Professional-Issues/Hearing-Aids-For-Adults/",
  ],
});
sources.privacy = [
  "ICO",
  "Data minimisation",
  "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/",
];
Object.assign(sources, {
  equality: [
    "UK legislation",
    "Equality Act 2010 · section 20",
    "https://www.legislation.gov.uk/ukpga/2010/15/section/20",
  ],
  services: [
    "UK legislation",
    "Equality Act 2010 · section 29",
    "https://www.legislation.gov.uk/ukpga/2010/15/section/29",
  ],
  adultcare: [
    "UK legislation",
    "Care Act 2014 · section 42",
    "https://www.legislation.gov.uk/ukpga/2014/23/section/42",
  ],
  childlaw: [
    "UK legislation",
    "Children Act 1989 · section 47",
    "https://www.legislation.gov.uk/ukpga/1989/41/section/47",
  ],
  capacitylaw: [
    "UK legislation",
    "Mental Capacity Act 2005 · sections 1–4",
    "https://www.legislation.gov.uk/ukpga/2005/9/contents",
  ],
  dpa: [
    "UK legislation",
    "Data Protection Act 2018",
    "https://www.legislation.gov.uk/ukpga/2018/12/contents",
  ],
  healthdata: [
    "ICO",
    "Special category data",
    "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/a-guide-to-lawful-basis/special-category-data/",
  ],
  candour: [
    "CQC",
    "Regulation 20 · duty of candour",
    "https://www.cqc.org.uk/guidance-regulation/providers/regulations-service-providers-and-managers/health-social-care-act/regulation-20",
  ],
  noise: [
    "HSE",
    "Controlling noise at work · L108",
    "https://www.hse.gov.uk/pubns/priced/l108.pdf",
  ],
  balance: [
    "NIDCD",
    "Vestibular anatomy and balance · US background",
    "https://www.nidcd.nih.gov/health/balance-disorders",
  ],
  cochlea: [
    "NCBI Bookshelf",
    "Inner Ear Anatomy and Cochlear Physiology · August 2026",
    "https://www.ncbi.nlm.nih.gov/sites/books/NBK538335/",
  ],
});
sources.tinnitusNHS = [
  "NHS",
  "Tinnitus • urgent and emergency advice",
  "https://www.nhs.uk/conditions/tinnitus/",
];
Object.assign(sources, {
  ta566: [
    "NICE",
    "TA566 • Cochlear implants",
    "https://www.nice.org.uk/guidance/ta566/chapter/1-Recommendations",
  ],
  practiceIndex: [
    "BSA",
    "Practice Guidance index",
    "https://www.thebsa.org.uk/guidance-and-resources/current-guidance/?resource=practice-guidance",
  ],
  bshaa: [
    "BSHAA",
    "Professional guidance for members",
    "https://bshaa.org/resources.aspx",
  ],
  mediation: [
    "BSHAA",
    "Client mediation services",
    "https://bshaa.org/patients/client_mediation_services.aspx",
  ],
  consumer: [
    "GOV.UK",
    "Statutory rights in sales contracts",
    "https://www.gov.uk/unfair-terms-in-sales-contracts/implied-rights",
  ],
  dementia: [
    "Alzheimer’s Society",
    "Communication and dementia",
    "https://www.alzheimers.org.uk/sites/default/files/2020-03/communicating_500.pdf",
  ],
});

const checkedSources =
  "had screen cs capacity scope devices cpd equality candour services adultcare conduct yellow childlaw capacitylaw privacy ear balance healthdata ahcs cochlea consumer bshaa mediation";

Object.assign(sources, {
  school: ["NSHCS", "Healthcare science training", "https://nshcs.hee.nhs.uk/"],
  iqips: [
    "UKAS",
    "IQIPS accreditation overview (PDF)",
    "https://www.ukas.com/wp-content/uploads/2022/12/UKAS-IQIPS-accreditation.pdf",
  ],
  rnid: [
    "RNID",
    "Hearing loss and deafness support",
    "https://rnid.org.uk/information-and-support/",
  ],
  ndcs: [
    "National Deaf Children’s Society",
    "Support for deaf children and families",
    "https://www.ndcs.org.uk/",
  ],
  tUK: [
    "Tinnitus UK",
    "How we can help",
    "https://tinnitus.org.uk/how-we-can-help-qr/",
  ],
  bda: [
    "British Deaf Association",
    "Deaf equality and sign language",
    "https://bda.org.uk/",
  ],
  bcig: [
    "British Cochlear Implant Group",
    "Implant professional network",
    "https://www.bcig.org.uk/",
  ],
  cra49: [
    "UK legislation",
    "Consumer Rights Act 2015 · section 49",
    "https://www.legislation.gov.uk/ukpga/2015/15/section/49",
  ],
  cra9: [
    "UK legislation",
    "Consumer Rights Act 2015 · section 9",
    "https://www.legislation.gov.uk/ukpga/2015/15/section/9",
  ],
  jobadjust: [
    "UK legislation",
    "Equality Act 2010 · section 39",
    "https://www.legislation.gov.uk/ukpga/2010/15/section/39",
  ],
  bestinterests: [
    "UK legislation",
    "Mental Capacity Act 2005 · section 4",
    "https://www.legislation.gov.uk/ukpga/2005/9/section/4",
  ],
  capacitytest: [
    "UK legislation",
    "Mental Capacity Act 2005 · section 3",
    "https://www.legislation.gov.uk/ukpga/2005/9/section/3",
  ],
  neural: [
    "NCBI Bookshelf",
    "Auditory pathway · anatomy background",
    "https://www.ncbi.nlm.nih.gov/sites/books/NBK532311/",
  ],
  neuropathy: [
    "NIDCD",
    "Auditory neuropathy · background",
    "https://www.nidcd.nih.gov/health/auditory-neuropathy",
  ],
  implant: [
    "NIDCD",
    "Cochlear implants · background",
    "https://www.nidcd.nih.gov/health/cochlear-implants",
  ],
  hearingnoise: [
    "NIDCD",
    "Noise and hair cells · background",
    "https://www.nidcd.nih.gov/health/noise-induced-hearing-loss",
  ],
  aidparts: [
    "NIDCD",
    "Hearing aids · background",
    "https://www.nidcd.nih.gov/health/hearing-aids",
  ],
  etube: [
    "Rotherham NHS",
    "Eustachian tube function",
    "https://www.therotherhamft.nhs.uk/patients-and-visitors/patient-information/etd",
  ],
  reading29: [
    "BSA",
    "Access to Audiology Services for Adults with Intellectual Disabilities · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2023/10/OD104-92-Practice-Guidance-Access-to-Audiology-Services-for-Adults-with-Intellectual-Disabilities.pdf",
  ],
  reading30: [
    "BSA",
    "Acoustic Considerations for Audiology Clinics · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2025/07/Practice-Guidance-Acoustic-Considerations-update-July-2025.pdf",
  ],
  reading31: [
    "BSA",
    "Audiological assessment and hearing aid provision for patients with a programmable ventriculo-peritoneal (PVP) shunt · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2023/10/OD104-94-BSA-Position-Statement-on-Programmable-VP-Shunts-2.pdf",
  ],
  reading32: [
    "BSA",
    "Audiological Assessment for Adults with Intellectual Disabilities. · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2023/10/OD104-90-Practice-Guidance-Audiological-Assessment-for-Adults-with-Intellectual-Disabilities.pdf",
  ],
  reading33: [
    "BSA",
    "Audiological Rehabilitation for Adults with Intellectual Disabilities · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2023/10/OD104-91-Practice-Guidance-Audiological-Rehabilitation-for-Adults-with-Intellectual-Disabilities.pdf",
  ],
  reading34: [
    "BSA",
    "Aural Care (Ear Wax Removal) · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2025/09/OD104-93-BSA-Aural-Care-Ear-Wax-Removal-July-2025.pdf",
  ],
  reading35: [
    "BSA",
    "Determination of uncomfortable loudness levels · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2023/10/OD104-36-Recommeded-Procedure-Unconfortable-Loudness-2.pdf",
  ],
  reading36: [
    "BSA",
    "Ear Examination · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2023/10/OD104-54-BSA-Recommended-Procedure-Ear-Examiniation-February-2022.pdf",
  ],
  reading37: [
    "BSA",
    "Fitting of combination hearing aids for subjects with tinnitus · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2020/10/Fitting-of-combination-hearing-aids-for-subjects-with-tinnitus.pdf",
  ],
  reading38: [
    "BSA",
    "Guidelines for the Early Audiological Assessment and Management of Babies Referred from the Newborn Hearing Screening Programme · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2022/10/OD104-98-BSA-Practice-Guidance-Early-Assessment-Management.pdf",
  ],
  reading39: [
    "BSA",
    "Guiding Principles for Person-Centred Care in Adult Hearing Rehabilitation · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2025/04/Guiding-Principles-of-Person-Centred-Care-in-Adult-Hearing-Rehabilitation.pdf",
  ],
  reading40: [
    "BSA",
    "Principles and Application of Clinical Peer Review in Audiology · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2026/05/BSA-Practice-Guidance-Principles-of-Peer-Review-in-Audiology-May-2026.pdf",
  ],
  reading41: [
    "BSA",
    "Rinne and Weber tuning fork tests · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2023/10/OD104-51-BSA-Recommended-Procedure-Rinne-Weber-Tuning-Fork-Tests-February-2022.pdf",
  ],
  reading42: [
    "BSA",
    "Surveillance Audiometry · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2023/10/OD104-65-Surveillance-Audiometry.pdf",
  ],
  reading43: [
    "BSA",
    "Taking an aural impression: children under 5 years of age · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2023/10/OD104-97-BSA-Recommended-Procedure-Aural-Impression-taking-children-under-5-years-Final.pdf",
  ],
  reading44: [
    "BSA",
    "Taking an Aural Impression · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2024/08/OD104-33-Taking-an-Aural-Impression.pdf",
  ],
  reading45: [
    "BSA",
    "Tinnitus in Adults · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2023/10/OD104-95-BSA-practice-guidance-Tinnitus-in-adults-Publication-Nov-2021-1.pdf",
  ],
  reading46: [
    "BSA",
    "Visual Reinforcement Audiometry · linked PDF",
    "https://www.thebsa.org.uk/wp-content/uploads/2025/09/OD104-37-BSA-RP-Visual-Reinforcement-Audiometry-v1.2-June-2025-.pdf",
  ],
});
Object.assign(sources, {
  culture9: [
    "British Deaf Association",
    "BSL and Deaf culture",
    "https://bda.org.uk/about-bsl-and-deaf-culture/",
  ],
  bsl9: [
    "RNID",
    "British Sign Language learning resources",
    "https://rnid.org.uk/information-and-support/deaf-awareness/british-sign-language/",
  ],
  interpreters9: [
    "RNID",
    "British Sign Language interpreters",
    "https://rnid.org.uk/employers-and-professionals/providing-communication-support/british-sign-language-interpreters/",
  ],
});
Object.assign(sources, {
  vestTests: [
    "Worcestershire Acute Hospitals NHS Trust",
    "Specialist vestibular tests",
    "https://www.worcsacute.nhs.uk/audiology/specialist-tests/",
  ],
  cros: [
    "UCLH",
    "CROS and BiCROS options",
    "https://www.uclh.nhs.uk/our-services/find-service/ear-nose-and-throat-services-1/hearing-aid-services/types-hearing-aid-we-provide",
  ],
  apd: [
    "NHS",
    "Auditory processing disorder",
    "https://www.nhs.uk/conditions/auditory-processing-disorder/",
  ],
  dizzy: [
    "NICE",
    "NG127 · Dizziness and vertigo in adults",
    "https://www.nice.org.uk/guidance/ng127/chapter/recommendations-for-adults-aged-over-16",
  ],
  music: [
    "HSE",
    "Sound advice · Music and entertainment",
    "https://www.hse.gov.uk/pubns/books/hsg260.htm",
  ],
  otoDrug: [
    "ASHA",
    "Ototoxic medications · US background",
    "https://www.asha.org/public/hearing/ototoxic-medications/",
  ],
  tinnitusRec: [
    "NICE",
    "NG155 · Tinnitus recommendations",
    "https://www.nice.org.uk/guidance/ng155/chapter/Recommendations",
  ],
  adultRec: [
    "NICE",
    "NG98 · Adult hearing loss recommendations",
    "https://www.nice.org.uk/guidance/ng98/chapter/recommendations",
  ],
  omeRec: [
    "NICE",
    "NG233 · Otitis media with effusion recommendations",
    "https://www.nice.org.uk/guidance/ng233/chapter/Recommendations",
  ],
});
