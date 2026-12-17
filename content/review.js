// Point-in-time checks, independent of the automated link status. Keys match content/sources.js.
const review = {
  ahcs: "AHCS directs audiologists to its Clinical Physiology (Audiology) register, a separate part created in November 2024. Check individual eligibility with the Academy.",
  had: "Standards effective September 2023. Sections 13.13 and 13.14 cover ear and hearing assessment and evaluation of appropriate hearing aid systems.",
  screen:
    "England updated section 3.3 on 25 February 2026. Alert the local newborn screening service to eligible unscreened babies moving in. The service arranges the screen. Check age, gestation and prior screening against the current programme rules.",
  cs: "The September 2023 standards include specialist techniques and adherence to standard operating procedures in 13.13–13.14.",
  scope:
    "HCPC identifies both hearing assessment or testing and hearing aid prescription as controlled acts when retail sale or hire is intended, even if different people perform them. Check dispenser registration, the approved training exception and the distinction from NHS provision.",
  capacity:
    "The England and Wales Code guides application of the Mental Capacity Act. Check current law and the individual decision alongside it.",
  cpd: "Five HCPC standards address a continuing record, varied learning, practice quality, benefit to service users and a supported written profile when requested.",
  devices:
    "The MHRA checklist covers training, support for users and carers, and equipment checks following maintenance.",
  conduct:
    "The revised standards took effect on 1 September 2024. Sections 3, 7 and 10 address scope, raising concerns and records.",
  yellow:
    "For devices, MHRA distinguishes the Yellow Card route in England, Wales and Northern Ireland from Scottish reporting arrangements, including a private-care exception.",
  ear: "NIDCD describes transmission through the drum and three ossicles, cochlear fluid movement, hair cells and neural signalling. Used for anatomy background.",
  privacy:
    "Keep information adequate, relevant and limited to the purpose. The ICO marks this page under review following the Data (Use and Access) Act. Recheck before changing policy.",
};
const professional = [
  [
    "HCPC • scope and referral",
    "Standards 3.1–3.3 ask registrants to recognise their limits, develop competence before extending practice and refer when another professional is needed. A training attendance record alone does not establish independent competence.",
    "A newly qualified dispenser is offered a specialist paediatric appointment. Write down which tasks are signed off, who can supervise and how to arrange an appropriate alternative without delaying care.",
    "conduct scope",
    1,
  ],
  [
    "HCPC • assessment and device selection",
    "For hearing aid dispensers, proficiency standards 13.13–13.14 connect safe examination and hearing assessment with selection and evaluation of systems and settings. A record should show how the proposed option relates to the person’s priorities.",
    "Compare two options for someone with reduced dexterity. Explain what evidence would support the choice, how the wearer can change their mind and how benefit will be checked.",
    "had technology",
    10,
  ],
  [
    "HCPC • clinical science",
    "Clinical scientist standards 13.13–13.14 address specialist techniques and operating procedures. When an unexpected waveform conflicts with the history, preserve the raw evidence and document the protocol, controls and limitations before seeking specialist review.",
    "Find the current local procedure and draft a question about the consequence of one missing quality control. Who can authorise the report?",
    "cs childScience",
    15,
  ],
  [
    "HCPC • raising a concern and keeping records",
    "Sections 7 and 10 of the conduct standards connect prompt escalation with clear, timely and secure records. Document the observation, recipient, time and agreed follow-up. Escalate again if a safety concern remains unresolved.",
    "A damaged transducer was used yesterday. Set out immediate risk containment, who will review potentially affected appointments and how you will record that review.",
    "conduct devices",
    20,
  ],
  [
    "AHCS • choosing a registration route",
    "Check the Clinical Physiology (Audiology) register for the applicable AHCS route. Keep registration evidence separate from employer sign-off and any HCPC requirements for protected work. Local job titles can conceal important differences in responsibility.",
    "Prepare a placement portfolio with separate headings for registration, supervised experience and competence. Identify which evidence the employer still needs.",
    "ahcs scope",
    1,
  ],
  [
    "HCPC • CPD portfolio",
    "Select two different forms of learning and link each to a change you tested. Include evidence of impact, even if an improvement did not occur. When asked for an audit profile, use your own account and supporting evidence. Remove identifying details.",
    "Compare an attendance certificate with an anonymised audit of communication adjustments after training. What does each item actually demonstrate?",
    "cpd privacy",
    5,
  ],
  [
    "MHRA • device incidents across the UK",
    "In England, Wales and Northern Ireland check the Yellow Card route alongside organisational reporting. In Scotland the MHRA directs professionals to Health Facilities Scotland, except that private facilities treating private clients should report to both the MHRA and the Care Inspectorate. Verify the current instructions for the setting.",
    "An intermittent device fault is reported after a fitting. Identify the device, observed behaviour, impact, immediate safety action and person responsible for reporting. Keep identifiers out of learning notes.",
    "yellow devices",
    20,
  ],
];
const law = [
  [
    "Accessible services",
    "Great Britain · Equality Act 2010, sections 20 and 29",
    "Service providers must take reasonable steps to avoid substantial disadvantage to disabled people. Think about routines, physical features and auxiliary aids. For public-facing services, look ahead for predictable barriers. Use the NHS Accessible Information Standard where it applies in England.",
    "A waiting room uses spoken calls only. Agree an accessible alert, record the preference where the booking team will see it, and check that the person knows how to respond.",
    "equality services access",
    5,
  ],
  [
    "Decision-making and consent",
    "England and Wales · Mental Capacity Act 2005, sections 1–4",
    "For a person aged 16 or over, start with capacity and provide practicable support. Consider whether an impairment or disturbance of mind or brain causes inability to understand, retain, use or weigh relevant information or communicate the decision at the time required. An unwise choice alone is insufficient. Where capacity is lacking, establish authority, best interests and less restrictive alternatives. Additional rules can apply for young people.",
    "A person declines amplification. Check language and communication access, offer time and explain the alternatives. Record the decision separately from any specific evidence raising a capacity concern.",
    "capacitylaw capacity",
    19,
  ],
  [
    "Adult safeguarding",
    "England · Care Act 2014, section 42",
    "The local authority’s enquiry duty concerns an adult with care and support needs who is experiencing or at risk of abuse or neglect and, because of those needs, cannot protect themselves from it. The authority must have reasonable cause to suspect the conditions. A practitioner can raise a concern without first establishing every element.",
    "A carer controls access to devices and communication. Consider immediate safety, seek the adult’s views in an accessible way where safe, and raise the concern through the local safeguarding route. Record observations and reasons.",
    "adultcare safeguarding conduct",
    19,
  ],
  [
    "Child protection",
    "England pathway · Children Act 1989, section 47",
    "Where there is reasonable cause to suspect a child living or found in its area is suffering or likely to suffer significant harm, the local authority must make or arrange appropriate enquiries. The audiology team should follow local safeguarding procedures promptly. Avoid investigative questioning or waiting for proof.",
    "A child describes being hurt at home. Listen calmly, explain the limits of confidentiality and document their words accurately. Seek immediate protection if needed and follow the local referral and escalation route.",
    "childlaw safeguarding conduct",
    14,
  ],
  [
    "Health information",
    "UK · UK GDPR Articles 5, 6 and 9 and Data Protection Act 2018",
    "Health information is special category data. Identify the purpose, an Article 6 lawful basis and an applicable Article 9 condition. Check additional domestic requirements, confidentiality and the secure sharing route. Consent to an examination does not settle the basis for processing records.",
    "An employer asks for an entire audiogram history. Confirm authority with the information governance lead, limit disclosure to the justified purpose and document the decision. The ICO updated its special category guidance in October 2026. Its separate data minimisation guidance remains under review.",
    "healthdata privacy dpa",
    19,
  ],
  [
    "Candour after harm",
    "England · Regulation 20 of the Health and Social Care Act 2008 (Regulated Activities) Regulations 2014",
    "Distinguish professional openness from the statutory duty applying to registered persons. The additional notification duties depend on the definition of a notifiable safety incident for the provider concerned. Ask the governance lead to check the threshold and requirements for notification, support, apology, written follow-up and records.",
    "A reporting error may have delayed onward care. Protect the person first, escalate promptly, preserve the facts and agree responsibility for communication. Do not wait for a full investigation before raising the concern.",
    "candour conduct",
    20,
  ],
  [
    "Noise and hearing surveillance",
    "Great Britain · Control of Noise at Work Regulations 2005, regulation 9",
    "Employers must provide suitable health surveillance where the risk assessment indicates a risk to health from noise. Surveillance can detect changes and inform control measures. It cannot replace action to reduce exposure. Separate occupational health confidentiality from the employer’s need for prevention information.",
    "A department sees repeated deterioration in a group. Check comparability, refer individual concerns through occupational health and discuss a review of exposure controls without disclosing unnecessary personal details.",
    "noise work privacy",
    20,
  ],
];
Object.assign(review, {
  consumer:
    "GOV.UK distinguishes goods requirements, including satisfactory quality and fitness for purpose, from the reasonable care and skill required in services. Check the transaction before discussing remedies.",
  bshaa:
    "The BSHAA directory lists guidance on consent, record keeping, trainee supervision and safeguarding. Check individual editions before using them. This review covers the directory.",
  mediation:
    "BSHAA offers client mediation for unresolved issues involving members. Complaints about professional conduct or practice may also require referral to the HCPC.",

  equality:
    "Section 20 covers practices, physical barriers and auxiliary aids. Where a reasonable step is required, the duty is to take it. Accessible information can be part of the adjustment.",
  services:
    "Section 29 applies to services offered to the public, including free services. Read subsection 7 with Schedule 2, paragraph 2, for the anticipatory duty towards disabled people generally.",
  childlaw:
    "Section 47 includes children living or found in the area. Reasonable cause to suspect significant harm, actual or likely, triggers local authority enquiries. Other triggers include police protection and emergency protection orders.",
  capacitylaw:
    "Sections 1–4 cover support, the decision-specific test and best interests. A person may retain information long enough to make a decision even if they forget it later. Facilitate participation in best-interests decisions.",
  balance:
    "NIDCD describes the semicircular canals, utricle and saccule and how vestibular, visual and body position cues contribute to balance. Used for anatomy only.",
  candour:
    "CQC distinguishes the general duty of openness from the additional requirements for notifiable safety incidents under regulation 20. Apply the definition for the relevant provider.",
  adultcare:
    "Section 42 requires the local authority to consider all three elements, including inability to protect oneself as a result of care and support needs.",
  healthdata:
    "The October 2026 ICO update confirms the need for an Article 6 basis and an Article 9 condition. For health or social care under Article 9(2)(h), also meet the relevant Data Protection Act 2018 Schedule 1 condition. Check confidentiality safeguards and any policy document requirements.",
  cochlea:
    "The former StatPearls chapter NBK531483 is archived. The replacement chapter, updated 18 August 2026, confirms that the organ of Corti rests on the basilar membrane between the cochlear duct and scala tympani. Anatomy background only.",
});
const anatomy = [
  [
    "ear",
    "From the outer ear to the cochlea",
    "The pinna collects sound. The canal leads to the tympanic membrane. The malleus, incus and stapes carry vibration towards the oval window. Inside the cochlea, hair cells help convert movement into a signal carried by auditory nerve fibres.",
    "Which structure links the ossicles to the inner ear?",
    "The footplate of the stapes sits at the oval window. The nearby round window allows fluid displacement. The descending passage below the middle ear represents the Eustachian tube.",
    "ear",
    [2, 4, 6, 7, 8, 12],
  ],
  [
    "cochlea",
    "Inside a cochlear turn",
    "The cochlear duct lies between the scala vestibuli and scala tympani. Its upper boundary is the vestibular membrane. The organ of Corti rests on the basilar membrane. Nerve fibres carry signals from sensory cells towards the brainstem.",
    "Why can a response from the cochlea leave questions about neural function?",
    "Hair cell activity and synchronised neural activity are different observations. Compare the purpose of otoacoustic emissions with the purpose of ABR. Neither single finding describes everyday speech understanding.",
    "cochlea ear",
    [2, 3, 4, 15],
  ],
  [
    "balance",
    "The vestibular labyrinth",
    "The three semicircular canals have different orientations and respond to angular movement. The utricle and saccule are sensitive to linear acceleration, including the effects of gravity. The adjacent cochlea serves hearing.",
    "What might comparing a head turn with a lift starting to move help explain?",
    "A turn illustrates an angular stimulus. A lift starting to rise illustrates vertical linear acceleration. Everyday movement often combines several inputs, including vision and information from muscles and joints.",
    "balance vestibular",
    [2, 16],
  ],
];
const deepDive = [
  [
    "Who owns the decision?",
    "A placement assessor signed off routine adult assessments. The clinic now asks the learner to interpret a specialist infant result.",
    "Check the population, procedure, interpretation and reporting authority separately. The previous assessment can evidence communication and record keeping without evidencing specialist interpretation. Identify who will review the infant result and agree an appropriate supervised learning opportunity.",
    "had cs conduct",
  ],
  [
    "Follow the pathway backwards",
    "A family asks whether a good response to bone conduction means the eardrum must be healthy.",
    "Bone vibration can stimulate the cochlea without depending on normal air transmission through the outer and middle ear. A response alone therefore cannot answer a question about the drum. Compare visual examination, immittance and reliable ear-specific behavioural measures.",
    "ear bsa",
  ],
  [
    "Level depends on the reference",
    "A training signal is presented at 50 dB HL. The measured threshold for that same signal, ear and setup is 30 dB HL. What does 20 dB describe?",
    "The presentation is 20 dB above this individual threshold, or 20 dB SL. It is not a direct measure of perceived loudness. Changing frequency, ear or setup requires checking the reference again.",
    "adultScience bsa",
  ],
  [
    "When the pattern is incomplete",
    "Air conduction is poorer on one side. Bone results were obtained without masking. Can you describe a mixed loss in that ear?",
    "First describe the air asymmetry. Bone stimulation can involve the opposite cochlea. Establish ear specificity, reliability and whether thresholds were reached before describing a conductive component. An audiogram alone cannot establish a specific disease.",
    "bsa adultScience",
  ],
  [
    "Separate access from comprehension",
    "A person agrees to every question in a noisy waiting area but later says they understood little.",
    "Ask how they prefer to communicate. Change the environment, provide appropriate support, and invite them to explain the next step in their own way. A nod in difficult conditions gives weak evidence of understanding. Record the adjustment and its effect.",
    "access conduct",
  ],
  [
    "Localise the finding",
    "The outer ear looks unremarkable. A narrow canal prevents a full view of the membrane. Which conclusion is supportable?",
    "Report each visible structure separately. Record side, the limit of the view and the reason, including any discomfort. Avoid asserting that the membrane is intact. A pending procedure that depends on that finding needs appropriate review first.",
    "bsa conduct",
  ],
  [
    "Threshold or equipment limit?",
    "A training chart shows one no-response arrow and several measured thresholds. A summary substitutes the maximum presentation level for the arrow.",
    "The limit describes what the system presented. Substitution would make the threshold appear known and may distort an average. Preserve the symbol, side, frequency, transducer and reliability. Check the applicable reporting convention and document how incomplete data were handled.",
    "bsa adultScience",
  ],
  [
    "Interpret a flat trace in context",
    "Two recordings have no clear peak. One has a very small equivalent volume and the other a much larger one.",
    "A blocked probe can produce a small estimate. A larger effective volume can occur with a patent ventilation tube or perforation. Review the seal, probe, otoscopy, age and reference range. These possibilities are hypotheses. The trace alone cannot determine the cause.",
    "bsa childScience",
  ],
  [
    "Compare like with like",
    "A listener scores 15 out of 20 in quiet and 12 out of 20 in noise. Has their hearing deteriorated?",
    "The observed scores are 75% and 60%. The conditions differ. Check material equivalence, language, level, presentation and scoring. Even with matched conditions, list length and test variability matter before assigning significance to a change.",
    "sin adultScience",
  ],
  [
    "Follow the signal",
    "A device works in the clinic but a caller’s voice cannot be heard through the phone connection.",
    "Separate acoustic input, streamed input and output. A successful microphone demonstration does not establish that the correct accessory, pairing and intended programme are active. Reconstruct the listening task with the wearer, check instructions and agree how successful use will be demonstrated.",
    "technology devices",
  ],
  [
    "Understand a response curve",
    "Two response plots look different after a change of earpiece. One trace shows aided output and the other insertion gain.",
    "Aided output is a sound level in the ear. Insertion gain is a difference between aided and unaided gain. Verify the plot type, units, stimulus, coupling and prescription before comparing. An apparent mismatch cannot justify a settings change on its own.",
    "rem technology",
  ],
  [
    "Compare an impression with a final fit",
    "An apparently complete impression leads to an uncomfortable finished earpiece. What further evidence matters?",
    "Separate the original impression, manufacturing choices, fit, insertion technique and current ear health. Record when discomfort occurs and whether it relates to pressure or sound. Request appropriate assessment rather than assuming that repeating the same impression is safe or helpful.",
    "bsa devices",
  ],
  [
    "Recognise an emergency presentation",
    "A person reports tinnitus and new facial weakness. Is a routine questionnaire the first priority?",
    "No. NHS public advice for tinnitus with facial weakness, sudden hearing loss or vertigo is to go to A&E or call 999. The same emergency advice applies to tinnitus after a head injury. In practice activate the appropriate emergency pathway immediately. Document the action and handover.",
    "tinnitusNHS ng155",
  ],
  [
    "Weigh competing explanations",
    "A child responds consistently at first, then responds during silent control trials. The family asks for a single threshold.",
    "Distinguish early observations from later possible cueing or fatigue. Check stimulus timing, control responses, presentation method and engagement. Report the limits of the minimum response level. Explain how the team will obtain complementary evidence and who will update the family.",
    "screen childScience child",
  ],
  [
    "Cross-check the recording",
    "Two ABR runs look similar, but the suspected feature also appears during a control intended to exclude the acoustic response.",
    "Reproducibility alone cannot distinguish biological activity from repeatable interference. Review control conditions, stimulus delivery, recording noise and equipment with an experienced clinician. Preserve the raw traces. Avoid classifying the result until the discrepancy has been resolved.",
    "childScience screen bsa",
  ],
  [
    "Describe a vestibular episode",
    "A person reports that moving their head makes continuous dizziness worse. A referral describes brief position-triggered episodes.",
    "Ask separately about symptoms at rest, the beginning and end of an episode and what happens with movement. Provocation of an episode differs from worsening of a symptom already present. Document associated symptoms and seek appropriate clinical assessment. Acute concerns take priority over positional testing.",
    "balance vestibular",
  ],
  [
    "Measure participation",
    "A person wears their hearing aids for fewer hours after changing jobs but now joins weekly family meals. Has rehabilitation failed?",
    "Wear time describes use, not the whole outcome. Review opportunities to listen, the original goal, comfort, fatigue and the person’s judgement. Document a meaningful activity and agree a measure for the next review.",
    "access ng98",
  ],
  [
    "Close a failed handover",
    "A sudden hearing change is reported to an unattended routine inbox. The sender has received an automatic acknowledgement.",
    "An automatic reply is not confirmation of clinical triage. Escalate immediately to the appropriate urgent clinical route. Confirm who has accepted responsibility and how the person will receive accessible advice. Check for associated emergency features and follow local emergency arrangements.",
    "loss tinnitusNHS baa",
  ],
  [
    "Respect a supported refusal",
    "An adult understands the options after receiving written information and declines a hearing aid. The family asks you to override that decision.",
    "Clarify whether any specific concern remains about the decision-making process. Disagreement alone is insufficient. Respect a capacitous refusal, document the support and choices discussed, and agree how the person may return. Check permission before sharing information with family.",
    "capacitylaw capacity conduct",
  ],
  [
    "Audit the denominator",
    "A review finds complete checks in 18 of 20 available records. Five further expected records cannot be found. How would you present the result?",
    "Report both figures. Completeness among available records is 90%. Evidence of completion across the 25 expected records is 72%. Missing records do not prove a check was omitted, but they do limit assurance. Assign follow-up and a date to repeat the audit.",
    "devices conduct",
  ],
];
anatomy.push(
  [
    "drum",
    "Tympanic membrane landmarks",
    "A schematic view of the right eardrum. The malleus handle runs towards the umbo. The smaller pars flaccida lies above the larger pars tensa. The annulus supports the outer edge of the pars tensa.",
    "Can you identify the umbo without relying on a reflection?",
    "Follow the handle of the malleus towards its tip. A light reflection depends on viewing conditions and cannot alone establish ear health.",
    "bsa ear",
    [2, 6, 12],
  ],
  [
    "implant",
    "Two routes to the cochlea",
    "Bone conduction uses skull vibration to reach the cochlea. A cochlear implant transmits a signal from an external processor to an implanted receiver and an electrode array within the cochlea.",
    "Which route depends on electrical stimulation through implanted contacts?",
    "The cochlear implant. This diagram explains the difference in mechanism only. Suitability requires a specialist assessment.",
    "aids",
    [2, 10, 11],
  ],
);
