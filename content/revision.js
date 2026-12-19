// Each row adds a glossary term, a short explanation and a retrieval question.
// Alternatives are drawn from the same topic and kept stable within an attempt.
const additions = [
  `Professional indemnity|Cover for liabilities arising from professional work.|Which form of cover concerns liability arising from practice?
Clinical privilege|Permission from a service to undertake a defined activity within its governance arrangements.|Which local permission can restrict who performs a particular specialist task?
Conflict of interest|A secondary interest that could affect professional judgement.|What should be declared if a supplier offers a personal reward for selecting its product?
Peer review|Colleagues examine work against agreed criteria and offer feedback.|Two audiologists independently examine the same reports against shared criteria. Which process is this?
Competency sign-off|Documented confirmation that a defined skill has been demonstrated against agreed criteria.|What evidence would show a supervisor assessed performance rather than attendance?
Practice educator|A professional who supports and evaluates learning in a workplace placement.|Who guides a student through workplace learning and assesses their placement progress?
Supervision agreement|A shared plan covering responsibilities, contact arrangements and review.|Where should a trainee look for agreed arrangements when their supervisor is absent?
Professional boundary|A limit that protects the purpose and integrity of a professional relationship.|What is at risk when a practitioner uses a clinical relationship for personal advantage?
Continuing competence|Maintaining the ability to practise safely as requirements change.|What does periodic reassessment of practical skills help demonstrate over time?
Scope extension|Adding a new area of work after appropriate learning and assessment.|Which process applies when an adult practitioner trains and gains authority to take on a new specialist task?`,
  `Vestibule|Central inner-ear region containing the utricle and saccule.|Which region houses the two otolith organs?
Organ of Corti|Sensory structure on the basilar membrane containing auditory hair cells.|Which structure contains the inner and outer hair cells?
Scala vestibuli|Perilymph-filled compartment adjoining the oval window at the cochlear base.|Which cochlear compartment begins at the oval window?
Scala tympani|Perilymph-filled compartment ending at the round window.|Which cochlear space meets the round window?
Scala media|Endolymph-filled cochlear duct between the two perilymph spaces.|Which cochlear compartment contains endolymph?
Reissner’s membrane|Partition between the scala vestibuli and cochlear duct.|Which membrane forms the roof of the cochlear duct in a conventional cross-section?
Helicotrema|Opening connecting the two perilymph spaces at the cochlear apex.|What connects scala vestibuli and scala tympani at the apex?
Tonotopy|Orderly representation of frequency along an auditory structure.|What describes high frequencies mapping nearer the base and low frequencies nearer the apex?
Stereocilia|Hair-cell projections whose displacement participates in sensory transduction.|Which microscopic projections bend during hair-cell stimulation?
Spiral ganglion|Group of cell bodies of primary auditory nerve fibres within the cochlea.|Where are the cell bodies of primary auditory neurons located?`,
  `Fundamental frequency|Lowest repeating frequency of a periodic complex sound.|Which frequency describes the repetition rate of a periodic complex waveform?
Harmonic|Frequency component at a whole-number multiple of the fundamental.|What is the 600 Hz component of a periodic sound with a 200 Hz fundamental?
Bandwidth|Span between lower and upper frequency limits.|Which measure describes the frequency span of a noise band?
Narrowband noise|Noise concentrated in a restricted frequency region.|Which signal concentrates noise around a selected test frequency?
Broadband noise|Noise spanning a wide range of frequencies.|Which signal distributes noise across a wide frequency range?
Reverberation|Persistence of sound due to reflections after the source stops.|Why may the final syllable linger in a large hall after speech stops?
Ambient noise|Background sound already present in a measurement environment.|What environmental sound should be checked before threshold testing in a new room?
Root mean square|Measure of effective amplitude found by averaging squared values then taking the square root.|Which quantity uses the square root of the mean squared pressure?
Amplitude modulation|Variation of a carrier’s amplitude over time.|A carrier keeps its frequency but its envelope rises and falls. Which process is illustrated?
Temporal resolution|Ability to distinguish closely spaced changes in sound over time.|Which auditory ability is explored by a gap-detection task?`,
  `Congenital loss|Hearing loss present at birth, whatever its cause.|Which description specifies that hearing loss was present at birth?
Acquired loss|Loss developing after birth.|Which broad timing label applies to a loss first developing in adulthood?
Prelingual loss|Loss arising before a first language has been established.|Which description relates onset to the period before acquisition of a first language?
Postlingual loss|Loss arising after language acquisition.|Which description explicitly places onset after language acquisition?
Ototoxicity|Damage to hearing or balance structures associated with a substance such as a medicine.|Which term describes possible inner-ear injury associated with certain medicines?
Eustachian tube dysfunction|Impaired equalisation of pressure through the Eustachian tube.|Which example concerns pressure equalisation between the middle ear and nasopharynx?
Audiometric configuration|Shape of thresholds across frequencies.|Which feature is described by the words flat or sloping on a hearing chart?
Degree of loss|Extent of threshold elevation under a stated classification.|Which dimension is being described by a severity category?
Aetiology|Underlying cause of a condition.|What remains uncertain when a report describes a hearing pattern without identifying its cause?
Prognosis|Expected future course of a condition, with uncertainty.|What is a family asking about when they ask how hearing may change in future?`,
  `Case history|Structured account of concerns, context, timeline and relevant background.|Which record brings the onset, daily difficulties and previous care together?
Listening goal|An activity the individual wants to improve through hearing support.|“I want to follow my book club” is an example of what?
Communication breakdown|A point where the intended message is no longer understood.|A listener answers a different question because they missed the key word. What has happened?
Reflective listening|Restating the meaning heard and inviting correction.|Which approach checks understanding by reflecting a speaker’s meaning back to them?
Plain language|Familiar wording and clear structure adapted to the audience.|Which approach replaces unexplained clinical terminology with everyday words?
Visual cue|Visible information supporting interpretation of a message.|What does seeing the speaker’s face add to the acoustic signal?
Turn-taking|Organising a conversation so contributors speak in sequence.|Which strategy directly addresses several family members speaking at once?
Agenda setting|Agreeing priorities and the purpose of the encounter together.|What process determines which concerns to discuss first?
Communication access plan|Agreed arrangements for receiving information and participating in care.|Where should an agreed booking format and preferred alert method be brought together?
Summary check|Review of key decisions and next steps at the end of a discussion.|Which closing step makes sure both parties agree who will arrange the next visit?`,
  `Antihelix|Curved cartilage ridge inside the outer rim of the pinna.|Which ridge lies inside the helix?
Earlobe|Soft lower part of the outer ear without supporting cartilage.|Which lower part of the pinna lacks cartilage?
Antitragus|Small prominence opposite the tragus.|Which prominence faces the tragus across the intertragic notch?
Intertragic notch|Indentation between the tragus and antitragus.|What is the indentation separating the tragus from the antitragus?
Canal entrance|External opening of the ear canal.|Which landmark leads from the concha into the external auditory canal?
Canal wall|Boundary of the ear canal lined with skin.|Which surface may obstruct the view of the eardrum in a curved canal?
Annulus|Fibrous ring supporting the periphery of the pars tensa.|What supports the edge of the taut portion of the eardrum?
Manubrium|Handle of the malleus associated with the tympanic membrane.|Which visible part of the malleus extends towards the umbo?
Tympanosclerosis|Scarring and calcification that may affect middle-ear structures and the drum.|Which term refers to calcified scarring involving the drum or middle ear?
Exostosis|Bony outgrowth that can narrow the external ear canal.|What is the term for a bony outgrowth into the canal?`,
  `Audiometric threshold|Lowest level meeting the specified behavioural response criterion.|What is established by meeting the response rule at a test frequency?
Insert earphone|Transducer delivering sound through a tip placed in the ear canal.|Which transducer delivers sound through a canal tip?
Supra-aural earphone|Earphone whose cushion rests on the pinna.|Which earphone rests on rather than around the pinna?
Circumaural earphone|Earphone with a cushion surrounding the pinna.|Which headphone design encloses the outer ear?
Bone vibrator|Transducer coupling mechanical vibration to the skull.|Which device provides a mechanical test signal through the skull?
Vibrotactile response|Response associated with feeling vibration instead of hearing a sound.|A listener reports feeling a low-frequency stimulus against the skin. Which possibility should be documented?
Masking dilemma|Situation in which establishing adequate masking without overmasking is problematic.|What describes the lack of a clear usable range between insufficient and excessive masking?
Reinstruction|Repeating or clarifying the response task when understanding is uncertain.|What is appropriate when a learner discovers the listener misunderstood when to press the button?
Test–retest agreement|Consistency of results when a measurement is repeated.|What are you examining when you compare two runs under matching conditions?
Response bias|Systematic tendency to respond or withhold a response independently of the target.|Which factor could explain frequent button presses during silent intervals?`,
  `Tympanogram|Plot of acoustic admittance or another immittance measure against canal pressure.|Which plot places ear canal pressure along the horizontal axis?
Pressure sweep|Controlled change in ear canal pressure during recording.|What produces the sequence of different canal pressures in tympanometry?
Type A pattern|Conventional peaked trace with pressure and height within applicable reference limits.|At 226 Hz, which conventional pattern has a peak within the relevant pressure and height ranges?
Type As pattern|Shallow peaked trace near expected peak pressure under conventional classification.|At 226 Hz, which traditional peaked pattern has reduced height near expected pressure?
Type Ad pattern|Unusually tall peak near expected pressure under conventional classification.|At 226 Hz, which traditional peaked pattern has unusually high admittance near expected pressure?
Type B pattern|Traditional label for a trace without a distinct peak.|Which historical label describes a flat 226 Hz trace?
Type C pattern|Conventional trace with a peak shifted towards negative pressure.|Which traditional 226 Hz label describes a peak displaced towards negative pressure?
Elicitor|Sound presented to evoke a reflex.|What is the activating stimulus in an acoustic reflex measurement called?
Probe ear|Ear where the measuring probe is positioned.|Which ear is named by the location of the recording probe?
Stimulus ear|Ear receiving the reflex elicitor.|Which ear receives the sound intended to evoke the reflex?`,
  `Recorded speech material|Pre-recorded test items allowing repeatable presentation.|Which format helps control differences in talker delivery across appointments?
Monitored live voice|Speech delivered by an examiner while monitoring its presentation level.|Which presentation uses the examiner’s own voice during the task?
Sentence recognition|Identification of connected speech with possible contextual support.|Which task can draw on grammar and surrounding words to fill gaps?
Keyword scoring|Counting selected target words within an utterance.|Which method awards credit for designated words in a sentence?
Phoneme scoring|Awarding credit to correctly identified individual speech sounds.|Which scoring method can credit part of a word at the speech-sound level?
Speech reception in noise|Level or ratio associated with a defined speech criterion in competing noise.|Which outcome may be expressed as the SNR needed to meet a specified recognition criterion?
Spatial separation|Difference between apparent locations of target speech and competing sound.|What changes when a noise loudspeaker moves from beside the talker to the listener’s side?
Practice effect|Performance improvement due to prior exposure to the task.|What can occur when the same word list is used repeatedly?
Test language|Language used for the presented speech materials.|Which variable may confound interpretation for a listener assessed in an unfamiliar language?
Response format|Method used to indicate an answer, such as pointing or repeating.|What changes when a listener points to a picture instead of repeating a word?`,
  `Input level|Level of sound arriving at the device microphone.|Which level describes the signal reaching a hearing aid before processing?
Output level|Level delivered by a device under stated measurement conditions.|Which measured level describes sound delivered after processing?
Compression ratio|Ratio of input change to output change in decibels within a specified range.|Which parameter relates a 10 dB input change to a 5 dB output change?
Kneepoint|Input level where the slope of an input-output curve changes.|What marks the transition between two regions of an input-output curve?
Frequency lowering|Processing that moves selected higher-frequency information to a lower region.|What processing shifts some high-frequency cues into a lower band?
Noise reduction|Processing designed to reduce the contribution of unwanted noise.|Which feature targets unwanted background sound through signal processing?
Streaming|Direct delivery of an audio signal from a connected source.|Which pathway can carry phone audio to hearing devices without relying on room loudspeakers?
Bone conduction implant|Implanted system transmitting vibration through bone to stimulate a functioning cochlea.|Which implant uses skull vibration rather than an electrode array inside the cochlea?
Sound processor|Component that analyses sound and produces a signal for an implant system.|Which external component processes microphone input for a cochlear implant?
Electrode array|Group of contacts delivering electrical stimulation in a cochlear implant.|Which component sits within the cochlea to deliver stimulation at multiple sites?`,
  `REUG|Real ear unaided gain, the difference between unaided canal level and reference input level.|Which gain measure describes the open ear with no device fitted?
REAG|Real ear aided gain, the difference between aided canal level and reference input level.|Which gain measure describes an operating device relative to the reference input?
REOR|Real ear occluded response with a fitted but inactive device under specified conditions.|Which response examines the effect of an earpiece in place with amplification off?
REM reference microphone|Microphone monitoring the stimulus outside the ear during probe measurement.|Which microphone monitors the external presentation level?
Speech mapping|Display of measured aided speech levels by frequency alongside relevant targets.|Which display helps compare amplified speech with prescriptive targets?
Acoustic coupling|Physical and acoustic connection between the device and ear.|What changes when a closed earmould replaces an open dome?
First fit|Initial software-generated settings before individual verification.|Which settings still require comparison with measured performance in the ear?
Target match|Degree of agreement between measured and prescribed output.|Which result describes proximity of a measured curve to a prescription?
Feedback margin|Additional gain available before acoustic instability under specified conditions.|Which concept concerns the remaining scope to increase gain before whistling?
Outcome review|Follow-up discussion comparing actual benefit with agreed goals.|Which step explores whether improved audibility has helped the wearer at dinner?`,
  `Open fitting|Coupling that leaves a relatively open acoustic route into the ear.|Which fitting deliberately allows substantial direct sound into the canal?
Closed fitting|Coupling designed to limit direct acoustic leakage.|Which fitting aims for a more enclosed canal connection?
Canal lock|Retention feature extending into part of the concha.|Which mould feature helps resist movement of a canal-style earpiece?
Sound bore|Passage carrying the amplified signal through an earpiece.|Which passage carries device output towards the eardrum?
Impression order record|Local documentation of a specific impression and its laboratory handling.|Which record links a particular impression to its laboratory request?
Material compatibility|Suitability of a substance for its intended contact and use.|What should be checked when a wearer reports a previous reaction to earpiece material?
Single-use item|Product intended to be used once on one person then discarded.|What label rules out reuse even after cleaning?
Decontamination|Processes reducing contamination to an appropriate level for safe handling or use.|Which broad term includes cleaning and, where indicated, disinfection?
Pressure point|Localised area of contact associated with concentrated force.|What might a wearer be describing when one spot becomes sore with an earpiece in place?
Otoscopy record|Documented findings and limitations of a visual ear examination.|Which entry describes the canal and visible membrane before an ear procedure?`,
  `Subjective tinnitus|Tinnitus perceived only by the person experiencing it.|Which term applies when only the listener perceives the sound?
Objective tinnitus|Rare tinnitus associated with a sound that may also be detected by an examiner.|Which category may involve an internally generated sound detectable by someone else?
Unilateral tinnitus|Tinnitus perceived in one ear.|Which term identifies a one-sided perception without specifying its rhythm?
Bilateral tinnitus|Tinnitus perceived in both ears.|Which label records involvement of both ears?
Intermittent tinnitus|Tinnitus that comes and goes.|What describes a perception with symptom-free intervals?
Constant tinnitus|Tinnitus perceived continuously over the reported period.|Which pattern describes no breaks in the perception?
Sound sensitivity|Broad description of difficulty tolerating sounds.|Which broad label leaves the specific type of sound intolerance open?
Sleep disruption|Difficulty initiating or maintaining sleep, or reduced sleep quality.|Which outcome is explored by asking about waking repeatedly at night?
Functional impact|Effect of a symptom on tasks and participation.|What does asking about reading, working and socialising explore?
Tinnitus counselling|Discussion supporting understanding of tinnitus and ways to manage its effects.|Which activity helps a person explore their experience and support options through discussion?`,
  `Paediatric audiology|Specialist hearing care for babies, children and young people.|Which field selects hearing tasks by developmental readiness?
Behavioural observation|Recording observable changes in response to a stimulus.|What describes watching for a change in activity when sound is presented?
Response window|Defined period in which an observed action may count as a response.|What determines whether a turn occurred within the relevant time after a stimulus?
Anticipatory response|Action made in expectation of a stimulus before it occurs.|What is a head turn that precedes the expected signal?
Observer cueing|Unintended information from an observer that influences a response.|A child turns when the assistant looks at the reward. Which bias is possible?
Reinforcement schedule|Plan for when a learned response receives a reward.|What specifies how often an appropriate response is rewarded?
Task engagement|Extent to which a child is attending to and participating in the activity.|What may decline when a child becomes tired or loses interest?
Play response|Learned game action used to signal sound detection.|What is placing a toy brick in a box on hearing a tone an example of?
Caregiver report|Account of communication or listening from someone familiar with the child.|Which information source describes everyday responses at home?
Early intervention|Timely support for communication, development and family priorities after needs are identified.|Which approach starts support during early development rather than waiting for school entry?`,
  `Evoked potential|Electrical activity associated in time with a stimulus.|Which general term covers stimulus-related electrical responses recorded with electrodes?
Click stimulus|Brief broadband transient used in auditory assessment.|Which stimulus is a rapid broadband transient?
Tone burst|Short sound centred on a selected frequency with a controlled envelope.|Which stimulus uses a short gated tone rather than a broadband click?
Stimulus polarity|Direction of the initial stimulus pressure change.|What distinguishes condensation from rarefaction presentation?
Averaging|Combining repeated recordings to help distinguish time-locked activity from random noise.|What processing combines many sweeps to improve signal visibility?
Electrode impedance|Opposition to current at the electrode interface under defined measurement conditions.|Which check concerns electrical contact between electrode and skin?
Recording epoch|Time interval selected for recording relative to a stimulus.|Which term describes the segment of time captured for each sweep?
Artefact rejection|Exclusion of sweeps meeting specified interference criteria.|Which processing step discards contaminated recordings?
Wave V|A later ABR peak assessed across recordings. Repeatability supports interpretation but cannot by itself exclude artefact or establish a threshold.|Which later ABR peak is commonly assessed across repeated runs and stimulus levels when estimating hearing thresholds?
Neural synchrony|Coordinated timing of responses across nerve fibres.|What physiological property concerns how closely neural responses align in time?`,
  `Angular acceleration|Rate of change of rotational velocity.|Which motion variable is relevant when the head begins to turn?
Linear acceleration|Rate of change of velocity along a straight path.|Which motion occurs as a lift gains speed moving upwards?
Utricle|Otolith organ particularly responsive to horizontal acceleration with the head upright.|Which otolith organ is predominantly oriented for horizontal motion when upright?
Saccule|Otolith organ particularly responsive to vertical acceleration with the head upright.|Which otolith organ is predominantly oriented for vertical motion when upright?
Otolith membrane|Gelatinous layer carrying crystals in an otolith organ.|What layer supports the crystals above the otolith sensory epithelium?
Otoconia|Calcium carbonate crystals associated with the otolith organs.|Which particles can become displaced in common forms of BPPV?
Cupula|Gelatinous structure displaced by fluid movement in a canal ampulla.|Which structure bends with fluid motion in the ampulla?
Ampulla|Expanded region at one end of a semicircular duct containing the sensory receptor.|Where is the sensory region of a semicircular duct housed?
Gaze stability|Ability to maintain a clear visual target during movement.|Which function is challenged when a sign appears to bounce during walking?
Postural control|Regulation of body position to maintain orientation and balance.|Which function combines sensory inputs to keep someone upright?`,
  `Person-centred care|Care organised around individual priorities, circumstances and choices.|Which approach begins by asking what matters to the individual?
Supported conversation|Use of strategies that enable someone to take part in an exchange.|What approach can include written keywords, gestures and additional processing time?
Processing time|Time needed to understand information and formulate a response.|What are you allowing by pausing after each question?
Environmental modification|Deliberate change to the surroundings to improve access.|Moving a discussion away from a noisy waiting area illustrates what?
Visual access|Availability of clear sightlines to faces, signs or written information.|Which aspect of communication improves when a backlit speaker moves into good light?
Tactile cue|Information communicated through touch with appropriate agreement.|Which cue uses the sense of touch?
Alerting device|Equipment drawing attention to an event through a suitable sensory signal.|What type of equipment might use a flashing light to indicate a doorbell?
Communication training|Structured practice of strategies that support successful interaction.|Which intervention involves rehearsing repair strategies with a conversation partner?
Self-advocacy|Expressing one’s own needs, preferences and rights.|What is a listener practising by asking a meeting chair for captions?
Social isolation|Limited social contact or connection with other people.|What risk might increase when someone stops attending all social activities?`,
  `Urgency|How quickly a concern requires action given the potential consequences of delay.|Which consideration determines whether routine booking is appropriate?
Referral destination|Team or service intended to receive a request.|What identifies where the referral should be sent?
Referral acknowledgement|Confirmation that a request has arrived, which may precede clinical acceptance.|What might an automatic reply demonstrate without proving clinical review?
Clinical acceptance|Confirmation that a receiving clinician or service has taken on the relevant care responsibility.|What distinguishes a completed transfer of responsibility from email delivery?
Contingency plan|Agreed backup action if the intended pathway fails.|What tells a team how to act if the receiving service does not respond?
Symptom chronology|Sequence and timing of events in a person’s history.|What is reconstructed by asking what happened first and how quickly symptoms evolved?
Rapid deterioration|In adult hearing referrals, worsening over 4–90 days without an external or middle ear explanation requires urgent referral for assessment within 2 weeks. Escalate emergency features immediately. Compare sudden loss in case 54 (NICE NG98, 1.1.2).|Which term describes hearing worsening progressively over 4–90 days in the NICE adult referral pathway?
Return precautions|Advice about specific changes that should prompt renewed help-seeking.|Which part of the plan tells the person when to seek further help?
Named clinician|Identified professional responsible for an agreed clinical action.|Which entry makes it clear who will check whether a referral was accepted?
Referral tracking|Monitoring a request from submission through receipt and outcome.|Which process helps find unanswered or returned referrals?`,
  `Presumption of capacity|Starting position that an adult can make a decision unless established otherwise.|What legal starting point prevents automatic assumptions about an adult’s decision-making ability?
Unwise decision|A choice others consider imprudent that alone does not demonstrate incapacity.|What describes a choice others disagree with despite the person being able to decide?
Functional assessment|Examination of the abilities needed for the specific decision in question.|Which part of a capacity assessment considers understanding, retention, weighing and communication?
Coercion|Pressure or threats undermining freedom of choice.|What concern arises if a person is threatened into accepting treatment?
Lawful basis|Ground under data protection law for processing personal information.|What must be identified under UK GDPR Article 6?
Special category data|Personal information such as health data subject to additional processing conditions.|Which data category normally includes identifiable audiograms?
Pseudonymisation|Replacing identifiers while retaining separate information capable of restoring identity.|Which method retains a re-identification key?
Anonymisation|Rendering information no longer identifiable in the relevant context.|Which process aims to prevent identification by reasonably likely means?
Safeguarding lead|Designated source of organisational support for protection concerns.|Who can advise on a local safeguarding escalation?
Contemporaneous note|Record made at or close to the time of an event.|Which entry reduces reliance on later recollection?`,
  `Audit criterion|Explicit requirement against which records or practice are assessed.|What states exactly what a record must contain to count as compliant?
Denominator|Total eligible population used in calculating a proportion.|Which number represents all eligible records in an audit?
Numerator|Number of eligible observations meeting the stated criterion.|Which number counts records that satisfy the audit requirement?
Re-audit|Repeat measurement against a standard after improvement work.|Which activity tests whether an intervention improved compliance?
Asset register|Inventory identifying equipment and associated management information.|Where could a team match a transducer serial number to its service history?
Incident report|Formal account of an event for safety review and learning.|Which document records an unexpected safety event for governance review?
Risk control|Measure intended to reduce likelihood or severity of harm.|What is isolating a suspected faulty device an example of?
Standard deviation|Measure of spread of observations around their mean.|Which statistic describes dispersion rather than the average?
Selection bias|Systematic distortion from the way observations or participants are chosen.|An audit includes only people who returned for review. What bias might affect the result?
Confounding|Distortion of an apparent association by another factor related to both exposure and outcome.|Which issue arises when both training access and performance are influenced by experience?`,
].map((block) => block.split("\n").map((line) => line.split("|")));
