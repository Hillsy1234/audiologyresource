// Fourteen additional terms for each module. The lead concept comes from the lesson.
const vocabulary = [
  [
    [
      "Accountability",
      "Being answerable for decisions, actions and omissions within a role.",
    ],
    [
      "Delegation",
      "Assigning a task after considering competence, instructions and the supervision needed.",
    ],
    [
      "Clinical supervision",
      "Structured review of professional work with a suitably experienced practitioner.",
    ],
    [
      "Competence",
      "Demonstrated ability to carry out a specific activity safely and effectively.",
    ],
    [
      "Protected title",
      "A professional designation whose use is restricted by law.",
    ],
    [
      "Protected function",
      "An activity reserved by law within specified circumstances and exceptions.",
    ],
    [
      "HCPC",
      "Health and Care Professions Council, the UK regulator for specified health and care professions.",
    ],
    [
      "AHCS",
      "Academy for Healthcare Science, which operates registers for healthcare science roles.",
    ],
    [
      "BSA",
      "British Society of Audiology, a professional body publishing scientific and practice guidance.",
    ],
    [
      "BAA",
      "British Academy of Audiology, a professional body supporting the audiology workforce.",
    ],
    [
      "CPD",
      "Continuing professional development through learning linked to practice and its effects.",
    ],
    [
      "Preceptorship",
      "Supported transition into a new professional role, often after qualification.",
    ],
    [
      "Multidisciplinary team",
      "Practitioners from different disciplines contributing to a shared care plan.",
    ],
    [
      "Reflective practice",
      "Examining experience and evidence to decide how future work could improve.",
    ],
  ],
  [
    [
      "Pinna",
      "Visible outer ear that helps collect sound and provides spatial cues.",
    ],
    [
      "External auditory canal",
      "Passage from the outer ear to the tympanic membrane.",
    ],
    [
      "Tympanic membrane",
      "Thin vibrating partition between the ear canal and middle ear.",
    ],
    [
      "Ossicular chain",
      "Three linked bones that transfer vibration through the middle ear.",
    ],
    ["Malleus", "First ossicle, attached to the tympanic membrane."],
    ["Incus", "Middle ossicle linking the malleus and stapes."],
    ["Stapes", "Ossicle whose footplate moves at the oval window."],
    [
      "Oval window",
      "Opening between the middle and inner ear occupied by the stapes footplate.",
    ],
    [
      "Round window",
      "Flexible membrane allowing fluid displacement as the stapes moves.",
    ],
    [
      "Eustachian tube",
      "Connection between the middle ear and nasopharynx involved in pressure regulation.",
    ],
    [
      "Basilar membrane",
      "Cochlear structure with a frequency-dependent pattern of vibration.",
    ],
    [
      "Inner hair cells",
      "Sensory cells that convey most auditory information to auditory nerve fibres.",
    ],
    [
      "Outer hair cells",
      "Cells whose mechanical activity contributes to cochlear sensitivity and frequency selectivity.",
    ],
    [
      "Auditory nerve",
      "Nerve fibres conveying information between the cochlea and brainstem.",
    ],
  ],
  [
    ["Frequency", "Number of cycles of a periodic signal per unit of time."],
    ["Period", "Time taken for one complete cycle."],
    [
      "Wavelength",
      "Distance between corresponding points on successive cycles in space.",
    ],
    [
      "Amplitude",
      "Magnitude of variation of a signal around its reference level.",
    ],
    [
      "Decibel (dB)",
      "Logarithmic expression of a ratio relative to a reference.",
    ],
    ["dB SPL", "Sound pressure level referenced in air to 20 micropascals."],
    [
      "dB HL",
      "Hearing level relative to standard reference thresholds for the frequency and transducer.",
    ],
    [
      "dB SL",
      "Sensation level relative to an individual threshold for the specified signal.",
    ],
    ["Pitch", "Perceived highness or lowness of a sound."],
    [
      "Loudness",
      "Subjective magnitude of a sound as experienced by a listener.",
    ],
    ["Spectrum", "Distribution of a signal’s components across frequency."],
    ["Octave", "Frequency interval corresponding to a two-to-one ratio."],
    ["Phase", "Position within a repeating cycle relative to a reference."],
    [
      "Transducer",
      "Device converting energy between forms, such as an earphone converting an electrical signal to sound.",
    ],
  ],
  [
    [
      "Sensorineural hearing loss",
      "Loss associated with the cochlea or auditory nerve.",
    ],
    [
      "Mixed hearing loss",
      "Conductive and sensorineural components affecting the same ear.",
    ],
    ["Unilateral hearing loss", "Loss affecting one ear."],
    [
      "Bilateral hearing loss",
      "Loss affecting both ears, potentially to different degrees.",
    ],
    [
      "Asymmetry",
      "Difference between ears whose significance depends on the measure and context.",
    ],
    ["Fluctuating loss", "Hearing sensitivity that varies over time."],
    ["Progressive loss", "Hearing loss that increases over time."],
    [
      "Presbycusis",
      "Age-associated hearing loss, often with multiple contributing factors.",
    ],
    [
      "Otosclerosis",
      "Abnormal bone remodelling around the inner ear that may restrict stapes movement.",
    ],
    [
      "Otitis media with effusion (OME)",
      "Middle-ear fluid without the signs of an acute infection.",
    ],
    ["Otitis externa", "Inflammation of the external ear canal."],
    ["Perforation", "An opening in the tympanic membrane."],
    [
      "Cholesteatoma",
      "Abnormal accumulation of keratinising tissue in the middle ear or mastoid that can damage nearby structures.",
    ],
    [
      "Noise-induced hearing loss",
      "Hearing loss attributable to harmful sound exposure.",
    ],
  ],
  [
    ["Presenting concern", "The issue that prompted someone to seek support."],
    ["Onset", "When and how a reported change began."],
    ["Laterality", "Whether a finding involves the left, right or both sides."],
    [
      "Listening effort",
      "Mental resources used to understand a sound or spoken message.",
    ],
    [
      "Communication partner",
      "Someone who interacts regularly with the person and may support agreed goals.",
    ],
    [
      "Teach-back",
      "Checking an explanation by inviting the person to describe it in their own words.",
    ],
    ["Open question", "A question that invites a descriptive response."],
    [
      "Closed question",
      "A focused question seeking a limited answer or clarification.",
    ],
    [
      "British Sign Language (BSL)",
      "A language with its own visual grammar used by many Deaf people in the UK.",
    ],
    [
      "Lipreading",
      "Using visible speech movements and context to support understanding.",
    ],
    [
      "Live captions",
      "Written representation of speech provided as it occurs.",
    ],
    [
      "Interpreter",
      "Professional supporting communication between languages, including signed languages.",
    ],
    [
      "Accessible Information Standard",
      "English NHS and publicly funded adult social care standard addressing disability-related communication and information needs.",
    ],
    [
      "Shared decision-making",
      "Combining professional evidence with the person’s priorities when considering options.",
    ],
  ],
  [
    [
      "Otoscope",
      "Illuminated instrument used to view the ear canal and eardrum.",
    ],
    [
      "Speculum",
      "Tip fitted to an otoscope to facilitate a view into the ear canal.",
    ],
    ["Cerumen", "Earwax, a protective mixture of secretions and shed cells."],
    [
      "Tragus",
      "Cartilaginous prominence just in front of the ear canal opening.",
    ],
    ["Concha", "Bowl-shaped part of the outer ear leading towards the canal."],
    ["Helix", "Curved outer rim of the pinna."],
    ["Pars tensa", "Larger, taut part of the tympanic membrane."],
    [
      "Pars flaccida",
      "Smaller, more flexible upper part of the tympanic membrane.",
    ],
    [
      "Umbo",
      "Central depression at the tip of the malleus handle on the eardrum.",
    ],
    [
      "Light reflex",
      "Reflection of the otoscope light from the tympanic membrane, influenced by viewing angle.",
    ],
    ["Otorrhoea", "Discharge from the ear."],
    [
      "Otalgia",
      "Ear pain, which can also arise from structures outside the ear.",
    ],
    ["Grommet", "Small ventilation tube placed through the tympanic membrane."],
    [
      "Retraction",
      "An inward displacement of part or all of the tympanic membrane.",
    ],
  ],
  [
    [
      "Pure tone audiometry (PTA)",
      "Behavioural measurement of hearing sensitivity at selected frequencies.",
    ],
    ["Air conduction (AC)", "Sound delivery through air to the external ear."],
    [
      "Bone conduction (BC)",
      "Stimulation of the cochlea through vibration of the skull.",
    ],
    [
      "Air–bone gap",
      "Difference between comparable air and bone thresholds at the same frequency.",
    ],
    [
      "Audiogram",
      "Graph of hearing levels by frequency, with symbols identifying test conditions.",
    ],
    ["Test ear", "Ear whose response is being investigated."],
    [
      "Non-test ear",
      "Other ear, which may detect a signal intended for the test ear.",
    ],
    ["Cross-hearing", "Detection of a test signal by the opposite cochlea."],
    [
      "Interaural attenuation",
      "Reduction in level as a stimulus travels to the opposite cochlea.",
    ],
    [
      "Masking plateau",
      "Range over which increasing masking levels leave the measured threshold essentially stable.",
    ],
    [
      "Overmasking",
      "Masking noise crosses to affect the test cochlea and alters the measured response.",
    ],
    [
      "Undermasking",
      "Insufficient masking to prevent the non-test ear contributing to a response.",
    ],
    [
      "Occlusion effect",
      "Increase in perceived low-frequency bone-conducted sound when the ear canal is blocked.",
    ],
    [
      "No response (NR)",
      "No reliable response observed at a documented presentation limit under the recorded conditions.",
    ],
  ],
  [
    [
      "Acoustic immittance",
      "Collective term covering acoustic impedance and admittance.",
    ],
    [
      "Admittance",
      "Ease with which acoustic volume flow occurs for a given sound pressure.",
    ],
    [
      "Acoustic impedance",
      "Opposition to acoustic volume flow, expressed as pressure divided by volume velocity.",
    ],
    ["Probe tone", "Measurement sound used by an immittance instrument."],
    [
      "Ear canal volume (ECV)",
      "Acoustic estimate of the air space between the probe and the effective boundary. Useful at 226 Hz. At 1,000 Hz disregard it except to check for blockage if very small.",
    ],
    [
      "Tympanometric peak pressure",
      "Ear canal pressure at the selected peak of the tympanogram.",
    ],
    [
      "Static admittance",
      "Peak admittance after compensation for the contribution of the ear canal.",
    ],
    [
      "Tympanometric width",
      "Pressure interval measured across a trace at a specified fraction of peak height.",
    ],
    [
      "Acoustic reflex threshold (ART)",
      "Lowest elicitor level meeting the specified reflex response criterion.",
    ],
    [
      "Ipsilateral reflex",
      "Reflex measured in the ear receiving the eliciting sound.",
    ],
    [
      "Contralateral reflex",
      "Reflex measured in the ear opposite the eliciting sound.",
    ],
    [
      "Probe seal",
      "Closure around the probe needed to control canal pressure.",
    ],
    [
      "Flat tympanogram",
      "Trace without a discernible peak over the measured pressure range.",
    ],
    [
      "Decapascal (daPa)",
      "Unit of pressure equal to ten pascals, commonly used for tympanometry.",
    ],
  ],
  [
    [
      "Speech recognition threshold (SRT)",
      "Level associated with a specified recognition criterion for the test material.",
    ],
    [
      "Speech detection threshold",
      "Level at which speech presence is detected under specified conditions.",
    ],
    [
      "Word recognition score",
      "Proportion of presented words correctly identified under stated conditions.",
    ],
    [
      "Signal-to-noise ratio (SNR)",
      "Difference in decibels between the signal and noise levels.",
    ],
    [
      "Adaptive test",
      "Task in which presentation conditions change according to previous responses.",
    ],
    [
      "Fixed SNR",
      "Test condition holding the speech-to-noise level difference constant.",
    ],
    [
      "Open set",
      "Response format in which the possible answers are not provided.",
    ],
    [
      "Closed set",
      "Response format restricted to a known set of alternatives.",
    ],
    [
      "Phoneme",
      "Sound unit that can distinguish words in a particular language.",
    ],
    [
      "Speech-shaped noise",
      "Noise filtered to approximate a chosen long-term speech spectrum.",
    ],
    ["Competing talker", "Another voice presented alongside target speech."],
    [
      "Ceiling effect",
      "Scores near the upper limit leave little room to show improvement.",
    ],
    [
      "Floor effect",
      "Scores near the lower limit make poorer performance hard to distinguish.",
    ],
    [
      "List equivalence",
      "Similarity in difficulty across different sets of test items.",
    ],
  ],
  [
    [
      "Behind-the-ear (BTE)",
      "Device with its main body sitting behind the pinna.",
    ],
    [
      "Receiver-in-canal (RIC)",
      "Design with a receiver in the ear canal connected to a unit behind the ear.",
    ],
    ["In-the-ear (ITE)", "Hearing aid housed within the outer ear."],
    [
      "Microphone",
      "Component converting acoustic input into an electrical signal.",
    ],
    [
      "Receiver",
      "Output component that converts an electrical signal into sound.",
    ],
    [
      "Gain",
      "Difference between output and input levels under specified conditions.",
    ],
    [
      "Compression",
      "Processing that reduces the change in output for a given change in input above a specified point.",
    ],
    [
      "Directional microphone",
      "Microphone system whose sensitivity depends on sound direction.",
    ],
    [
      "Telecoil",
      "Component that receives a magnetic signal from a compatible loop system.",
    ],
    [
      "Remote microphone",
      "Microphone near a speaker that sends audio to a listener’s device.",
    ],
    [
      "Acoustic feedback",
      "Output sound re-entering the microphone and being amplified again, sometimes causing whistling.",
    ],
    [
      "CROS",
      "System routing sound from one side to the opposite, better-hearing ear.",
    ],
    [
      "BiCROS",
      "Contralateral routing combined with amplification for the receiving ear.",
    ],
    [
      "Cochlear implant",
      "Implanted system that uses electrical stimulation of the auditory nerve to provide access to sound.",
    ],
  ],
  [
    [
      "Verification",
      "Checking measured device performance against a specified prescription or technical objective.",
    ],
    [
      "Validation",
      "Assessing how well an intervention meets the person’s real-world goals.",
    ],
    [
      "REUR",
      "Real ear unaided response, the ear canal sound level without the device for a stated input.",
    ],
    [
      "REAR",
      "Real ear aided response, the ear canal sound level with the device operating.",
    ],
    [
      "REIG",
      "Real ear insertion gain, the difference between aided and unaided gain under comparable conditions.",
    ],
    [
      "RECD",
      "Real ear to coupler difference, the difference between ear and coupler sound pressure levels for a specified input.",
    ],
    [
      "Probe tube",
      "Fine tube conveying sound from a measurement location to a microphone.",
    ],
    [
      "Coupler",
      "Standard acoustic cavity used for controlled device measurements.",
    ],
    [
      "Prescriptive target",
      "Desired acoustic response derived from a fitting method and individual information.",
    ],
    [
      "NAL-NL2",
      "A hearing aid prescription method developed by National Acoustic Laboratories.",
    ],
    [
      "DSL",
      "Desired Sensation Level, a family of hearing instrument fitting methods.",
    ],
    [
      "Maximum power output (MPO)",
      "Upper output limit of a device under specified measurement conditions.",
    ],
    [
      "Test box",
      "Controlled enclosure used to measure hearing instrument performance.",
    ],
    [
      "Patient-reported outcome measure",
      "Structured account of health or benefit given directly by the person.",
    ],
  ],
  [
    ["Earmould", "Custom piece coupling a device to the ear."],
    ["Vent", "Channel through an earpiece allowing air and sound to pass."],
    [
      "Dome",
      "Flexible tip available in different shapes and sizes for coupling to the ear.",
    ],
    [
      "Oto-block",
      "Protective barrier used by trained practitioners during ear impression taking.",
    ],
    [
      "Impression material",
      "Material that sets to retain the shape of the area being represented.",
    ],
    [
      "Curing time",
      "Time required for a material to set under specified conditions.",
    ],
    ["Retention", "Ability of an earpiece to remain securely in place."],
    ["Acoustic seal", "Degree to which an earpiece limits leakage of sound."],
    [
      "Tubing",
      "Flexible pathway carrying sound between a device and earpiece.",
    ],
    [
      "Wax guard",
      "Replaceable filter helping to protect an instrument outlet from debris.",
    ],
    [
      "Microsuction",
      "Removal of material with suction under visual control by a trained practitioner.",
    ],
    [
      "Irrigation",
      "Use of fluid to remove ear canal material in an appropriate clinical setting.",
    ],
    [
      "Contraindication",
      "Circumstance making a particular intervention inappropriate or unsafe.",
    ],
    [
      "Aftercare",
      "Follow-up support, advice and review following a service or intervention.",
    ],
  ],
  [
    [
      "Hyperacusis",
      "Reduced tolerance of everyday sounds that may seem uncomfortably loud or painful.",
    ],
    [
      "Pulsatile tinnitus",
      "Perceived rhythmic sound, sometimes synchronous with the heartbeat.",
    ],
    ["Non-pulsatile tinnitus", "Tinnitus without a pulsing rhythm."],
    [
      "Sound tolerance",
      "Extent to which a listener can comfortably experience sounds in context.",
    ],
    [
      "Uncomfortable loudness level (ULL)",
      "Level judged uncomfortably loud under defined instructions and conditions.",
    ],
    [
      "Dynamic range",
      "Interval between specified lower and upper levels, such as threshold and discomfort.",
    ],
    [
      "Recruitment",
      "Abnormally rapid growth of perceived loudness often associated with cochlear loss.",
    ],
    [
      "Habituation",
      "A reduction in response to repeated or continuing stimulation over time.",
    ],
    [
      "Sound enrichment",
      "Use of environmental sound to change the listening context.",
    ],
    [
      "Tinnitus Functional Index (TFI)",
      "Questionnaire addressing tinnitus-related functional impact and change.",
    ],
    [
      "Tinnitus Handicap Inventory (THI)",
      "Questionnaire exploring the impact of tinnitus on everyday life.",
    ],
    [
      "Distress",
      "Emotional or psychological difficulty associated with an experience.",
    ],
    [
      "Misophonia",
      "Strong negative reactions associated with specific sound patterns or meanings.",
    ],
    [
      "Phonophobia",
      "Fear associated with sound or anticipated sound exposure.",
    ],
  ],
  [
    [
      "Conditioned play audiometry",
      "Behavioural hearing assessment in which a child responds to sound through a learned play action.",
    ],
    [
      "Minimum response level (MRL)",
      "Lowest level yielding a repeatable response under the particular test conditions.",
    ],
    [
      "Sound field",
      "Listening environment in which sound is delivered from a loudspeaker.",
    ],
    [
      "Reinforcer",
      "Event following a response that encourages that behaviour to recur.",
    ],
    [
      "Conditioning",
      "Learning the association between a stimulus, response and consequence.",
    ],
    [
      "False positive response",
      "Response observed when the relevant test stimulus was absent.",
    ],
    [
      "Control trial",
      "Trial without the target signal used to examine response bias or chance responses.",
    ],
    [
      "Developmental age",
      "Description of developmental functioning relevant to a task.",
    ],
    ["Chronological age", "Time elapsed since birth."],
    [
      "Corrected age",
      "Age adjusted for the time by which a preterm birth preceded the expected due date.",
    ],
    [
      "Family-centred care",
      "Care that recognises family knowledge and priorities alongside the child’s own perspective.",
    ],
    [
      "Cross-check principle",
      "Comparing evidence from different methods before accepting a conclusion.",
    ],
    [
      "Ear-specific result",
      "Finding that can be assigned to an individual ear.",
    ],
    [
      "Teacher of the Deaf",
      "Specialist educator supporting deaf children, families and education settings.",
    ],
  ],
  [
    [
      "Otoacoustic emissions (OAE)",
      "Sounds arising from cochlear activity that can be recorded in the ear canal.",
    ],
    [
      "TEOAE",
      "Transient evoked otoacoustic emission measured after a brief stimulus.",
    ],
    [
      "DPOAE",
      "Distortion product otoacoustic emission elicited by a pair of tones.",
    ],
    [
      "Automated ABR (AABR)",
      "System that uses an algorithm to evaluate an auditory brainstem response for screening.",
    ],
    [
      "ASSR",
      "Auditory steady-state response, electrical activity synchronised with a repeating stimulus.",
    ],
    [
      "CAEP",
      "Cortical auditory evoked potential, a measurable cortical response to sound.",
    ],
    [
      "Cochlear microphonic (CM)",
      "Electrical response related to hair cell activity that follows the stimulus waveform.",
    ],
    [
      "ANSD",
      "Auditory neuropathy spectrum disorder, involving disrupted neural transmission despite evidence of cochlear receptor function.",
    ],
    [
      "Latency",
      "Time between a stimulus reference point and a specified response feature.",
    ],
    ["Electrode", "Contact used to record or reference electrical potential."],
    [
      "Artefact",
      "Signal introduced by something other than the physiological response of interest.",
    ],
    [
      "Residual noise",
      "Background variability remaining in a recording after processing or averaging.",
    ],
    [
      "Repeatability",
      "Agreement across repeated observations under similar conditions.",
    ],
    [
      "NHSP",
      "Newborn Hearing Screening Programme, an organised pathway for early identification and follow-up.",
    ],
  ],
  [
    [
      "Vestibular system",
      "Sensory system contributing to orientation, gaze stability and balance.",
    ],
    [
      "Semicircular canals",
      "Three inner-ear structures in each ear sensitive to angular head motion.",
    ],
    [
      "Otolith organs",
      "Utricle and saccule, which detect linear acceleration including the effects of gravity.",
    ],
    [
      "Vestibulo-ocular reflex (VOR)",
      "Reflex eye movements that help maintain stable vision during head movement.",
    ],
    [
      "Vertigo",
      "False or distorted sensation of movement of oneself or the environment.",
    ],
    ["Oscillopsia", "Illusion that the visual surroundings move or bounce."],
    [
      "BPPV",
      "Benign paroxysmal positional vertigo, a disorder involving brief position-related vertigo.",
    ],
    [
      "Caloric test",
      "Assessment using thermal stimulation to examine a vestibular response through eye movements.",
    ],
    [
      "VNG",
      "Videonystagmography, video recording and analysis of eye movements.",
    ],
    [
      "Saccade",
      "Rapid eye movement shifting gaze from one position to another.",
    ],
    ["Smooth pursuit", "Eye movement used to follow a moving visual target."],
    ["Visual fixation", "Maintaining gaze on a chosen visual target."],
    [
      "Positional nystagmus",
      "Nystagmus observed in association with a particular head position.",
    ],
    [
      "Vestibular rehabilitation",
      "Individualised therapy supporting adaptation, stability and participation in daily activities.",
    ],
  ],
  [
    [
      "Aural rehabilitation",
      "Support to reduce the communication and participation effects of hearing difficulties.",
    ],
    [
      "Participation",
      "Involvement in meaningful activities and life situations.",
    ],
    [
      "Activity limitation",
      "Difficulty carrying out a task, such as following a phone conversation.",
    ],
    [
      "Environmental barrier",
      "Feature of surroundings or service design that restricts access.",
    ],
    [
      "Communication strategy",
      "Deliberate approach to improving exchange of information.",
    ],
    [
      "Communication repair",
      "Action taken to restore understanding after a breakdown.",
    ],
    [
      "Rephrasing",
      "Expressing the same idea in different words to support understanding.",
    ],
    [
      "Assistive listening device",
      "Technology that helps a person access a specific sound or conversation.",
    ],
    [
      "Hearing loop",
      "System transmitting audio as a magnetic signal to a compatible receiver.",
    ],
    [
      "Dual sensory loss",
      "Combined hearing and visual impairment affecting access to information.",
    ],
    [
      "Easy Read",
      "Accessible format combining clear wording with supporting images.",
    ],
    [
      "Communication passport",
      "Personal record of communication preferences, needs and useful support.",
    ],
    [
      "Listening fatigue",
      "Tiredness linked to sustained demands of listening.",
    ],
    [
      "Goal attainment",
      "Extent to which a personally meaningful objective has been achieved.",
    ],
  ],
  [
    [
      "Triage",
      "Prioritising needs using information about urgency and risk within an agreed pathway.",
    ],
    [
      "Red flag",
      "Feature raising concern that may require prompt escalation or further assessment.",
    ],
    [
      "Safety netting",
      "Agreeing what to do if circumstances change or expected follow-up fails.",
    ],
    [
      "Clinical handover",
      "Transfer of relevant information and responsibility between professionals or services.",
    ],
    [
      "Closed-loop communication",
      "Exchange in which the receiver confirms the message and agreed action.",
    ],
    [
      "Referral criteria",
      "Conditions used by a pathway to guide access or prioritisation.",
    ],
    [
      "Escalation",
      "Raising a concern with an appropriate decision-maker or service.",
    ],
    ["ENT", "Ear, nose and throat specialty, also called otolaryngology."],
    [
      "Sudden hearing loss",
      "Loss developing over 3 days or less. In adults without an external or middle ear explanation, refer immediately if within the last 30 days (assessment within 24 hours), otherwise urgently (within 2 weeks). Emergency features take priority. See case 54 and NICE NG98, 1.1.2.",
    ],
    [
      "Baseline hearing",
      "Earlier reference level used to assess subsequent change.",
    ],
    [
      "Associated symptom",
      "Additional experience occurring alongside the main concern.",
    ],
    [
      "Differential diagnosis",
      "Possible explanations considered by a suitably qualified clinician.",
    ],
    [
      "Referral outcome",
      "Documented result of a referral, including any onward action.",
    ],
    [
      "Local pathway",
      "Service-specific arrangements for assessment, escalation, handover and review.",
    ],
  ],
  [
    [
      "Informed consent",
      "Voluntary agreement based on sufficient understandable information and the ability to decide.",
    ],
    [
      "Voluntariness",
      "Freedom to choose without coercion or improper pressure.",
    ],
    [
      "Withdrawal of consent",
      "A person changing their mind about a previously agreed activity.",
    ],
    [
      "Decision support",
      "Practical help enabling a person to understand, consider and communicate a choice.",
    ],
    [
      "Best interests",
      "Legal decision framework in England and Wales for relevant decisions when capacity is lacking.",
    ],
    [
      "Least restrictive option",
      "Approach considering whether an aim can be achieved with less restriction of rights or freedom.",
    ],
    [
      "Confidentiality",
      "Duty to protect information shared in confidence and disclose it only on an appropriate basis.",
    ],
    [
      "Data minimisation",
      "Keeping personal information adequate, relevant and limited to what is necessary.",
    ],
    [
      "Safeguarding",
      "Work to protect people from abuse, neglect or harm and promote welfare.",
    ],
    [
      "Disclosure",
      "Sharing information about an experience or concern, including possible harm.",
    ],
    [
      "Advocacy",
      "Support to express views, understand options and have rights respected.",
    ],
    [
      "Assent",
      "An indication of willingness to participate, distinct from the legal basis for consent.",
    ],
    [
      "Parental responsibility",
      "Legal rights, duties and authority held in relation to a child.",
    ],
    [
      "Duty of candour",
      "Obligations to be open when something goes wrong, with different professional and statutory requirements.",
    ],
  ],
  [
    [
      "Quality assurance",
      "Planned activity giving confidence that defined requirements are met.",
    ],
    [
      "Quality improvement",
      "Systematic testing of changes intended to improve care.",
    ],
    [
      "Calibration",
      "Establishing how instrument output relates to a reference under specified conditions.",
    ],
    [
      "Functional check",
      "Check that equipment appears to operate as expected before use.",
    ],
    [
      "Traceability",
      "Ability to follow the history, identity and relevant records of an item or measurement.",
    ],
    [
      "Standard operating procedure (SOP)",
      "Controlled local instructions for performing an agreed activity.",
    ],
    [
      "Version control",
      "Managing revisions so users can identify the current authorised document.",
    ],
    [
      "Near miss",
      "Event that could have caused harm but did not reach the person.",
    ],
    [
      "Corrective action",
      "Action addressing the cause of a problem to reduce recurrence.",
    ],
    [
      "Risk assessment",
      "Evaluation of possible harm, its likelihood and the controls needed.",
    ],
    [
      "Infection prevention and control",
      "Measures that reduce the risk of infection spreading.",
    ],
    [
      "MHRA",
      "Medicines and Healthcare products Regulatory Agency, the UK regulator for medicines and medical devices.",
    ],
    [
      "Yellow Card",
      "UK scheme for suspected healthcare product safety issues. For devices, check national and local routes. In Scotland use Health Facilities Scotland unless a private facility is treating private clients, when MHRA advises reporting to both MHRA and the Care Inspectorate.",
    ],
    [
      "IQIPS",
      "Improving Quality in Physiological Services, an accreditation framework for physiological services.",
    ],
  ],
];
