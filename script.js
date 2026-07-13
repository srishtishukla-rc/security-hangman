const challengeDeck = [
  {
    id: "invoice-sprint",
    category: "Phishing",
    severity: "High",
    title: "The invoice sprint",
    scene: "A vendor invoice arrives 14 minutes before close. It asks you to approve a new payment route and open an attached spreadsheet.",
    evidence: [
      "The display name is familiar, but the domain has an extra hyphen.",
      "The message pushes urgency and asks you to bypass the normal approval flow.",
      "The attachment asks for macros before the invoice is visible."
    ],
    hint: "Urgency plus a domain mismatch is enough to stop and report.",
    choices: [
      {
        label: "Report it and verify through the vendor contact already on file.",
        detail: "Use the approved reporting channel and a trusted contact path.",
        correct: true,
        impact: "The phish is contained before payment details are changed.",
        coaching: "Payment changes should be verified out of band. Do not trust contact details supplied inside the suspicious message."
      },
      {
        label: "Reply and ask the sender to confirm the payment route.",
        detail: "Keeps the conversation inside the suspicious thread.",
        correct: false,
        impact: "The attacker gets another chance to persuade you.",
        coaching: "Replying to a suspicious sender validates the mailbox and keeps you in the attacker's channel."
      },
      {
        label: "Forward the file to a coworker for a quick opinion.",
        detail: "Spreads the attachment before it is checked.",
        correct: false,
        impact: "The risky attachment reaches another employee.",
        coaching: "Do not forward suspicious files. Report them so security tooling can inspect safely."
      },
      {
        label: "Open the sheet in protected view and approve if it looks normal.",
        detail: "Still interacts with an untrusted attachment.",
        correct: false,
        impact: "The macro prompt creates a malware foothold risk.",
        coaching: "Protected view is not a business approval control. Suspicious payment requests belong in the reporting workflow."
      }
    ]
  },
  {
    id: "mfa-storm",
    category: "Identity",
    severity: "Critical",
    title: "The midnight MFA storm",
    scene: "Your phone receives repeated MFA prompts while you are not signing in. A chat message claims IT needs you to approve one to stop the alerts.",
    evidence: [
      "The prompts started outside your normal work session.",
      "The chat sender is new and asks for immediate approval.",
      "Approving one prompt could grant access to your account."
    ],
    hint: "MFA works only when the user denies prompts they did not initiate.",
    choices: [
      {
        label: "Deny the prompts, report the contact, and reset the password from the trusted portal.",
        detail: "Treats the prompts as an attempted account takeover.",
        correct: true,
        impact: "The stolen-password attempt is blocked.",
        coaching: "Unexpected MFA prompts are a sign that credentials may be exposed. Deny, report, and use a trusted path to secure the account."
      },
      {
        label: "Approve once so the prompts stop.",
        detail: "Gives the requester a valid sign-in.",
        correct: false,
        impact: "The attacker gets access with a valid MFA approval.",
        coaching: "Never approve MFA prompts you did not start, even if the prompt fatigue is annoying."
      },
      {
        label: "Send the chat sender a screenshot of the prompt.",
        detail: "Leaks sign-in context to an unverified person.",
        correct: false,
        impact: "The attacker gains timing and device details.",
        coaching: "Screenshots can expose user, device, and location context. Keep evidence in the official report."
      },
      {
        label: "Ignore the prompts and handle it tomorrow.",
        detail: "Leaves the account under active attack.",
        correct: false,
        impact: "The attacker keeps trying and may find another way in.",
        coaching: "Active identity attacks should be reported immediately, even after hours."
      }
    ]
  },
  {
    id: "meeting-lockdown",
    category: "Meetings",
    severity: "Medium",
    title: "The customer strategy call",
    scene: "A confidential customer strategy call is about to start. The host asks which settings should be checked before external attendees join.",
    evidence: [
      "The topic includes customer plans and commercial details.",
      "Several external participants are expected.",
      "The host will share internal slides."
    ],
    hint: "Public RingCentral controls include authenticated attendance, waiting rooms, and screen-sharing restrictions.",
    choices: [
      {
        label: "Use a waiting room, require authenticated attendees, and restrict screen sharing to the host.",
        detail: "Adds join control and limits meeting disruption.",
        correct: true,
        impact: "The meeting starts with known participants and controlled sharing.",
        coaching: "For sensitive meetings, host controls reduce accidental exposure and make suspicious participants easier to catch."
      },
      {
        label: "Disable the waiting room so executives can join faster.",
        detail: "Optimizes speed over participant validation.",
        correct: false,
        impact: "Unknown guests can enter without host review.",
        coaching: "Waiting rooms are useful when the meeting topic or attendee mix raises confidentiality risk."
      },
      {
        label: "Let everyone screen share because collaboration matters.",
        detail: "Allows any participant to take over the screen.",
        correct: false,
        impact: "An accidental or malicious share can expose content.",
        coaching: "Start with least privilege for meeting controls and loosen only when needed."
      },
      {
        label: "Post the meeting link in an open channel for convenience.",
        detail: "Broadens access beyond the invited audience.",
        correct: false,
        impact: "The meeting link can be copied outside the intended group.",
        coaching: "Sensitive meetings should keep links limited to the approved audience."
      }
    ]
  },
  {
    id: "ai-transcript",
    category: "AI and Privacy",
    severity: "High",
    title: "The transcript shortcut",
    scene: "A teammate wants to paste a customer call transcript into a public AI site to summarize action items before the next meeting.",
    evidence: [
      "The transcript includes names, account context, and customer concerns.",
      "The AI site is not approved for company or customer data.",
      "The summary would be useful, but the data exposure would be hard to undo."
    ],
    hint: "RingCentral's public AI principles emphasize secure, transparent, privacy-enhanced AI.",
    choices: [
      {
        label: "Use an approved internal AI workflow or remove sensitive data before any approved processing.",
        detail: "Keeps customer data inside governed tooling.",
        correct: true,
        impact: "The team gets the summary without leaking customer context.",
        coaching: "AI speed still needs data handling discipline. Use approved tools and minimize sensitive content."
      },
      {
        label: "Paste it because the customer did not mark the call confidential.",
        detail: "Assumes unmarked data is safe for public tools.",
        correct: false,
        impact: "Customer data is disclosed to an unapproved service.",
        coaching: "Customer and company data must be protected even when it is not labeled confidential."
      },
      {
        label: "Paste only the first half so the tool has less data.",
        detail: "Still exposes sensitive information.",
        correct: false,
        impact: "Partial data can still identify a customer or issue.",
        coaching: "Data minimization helps only when the remaining content is genuinely safe and the tool is approved."
      },
      {
        label: "Ask the AI site to delete the transcript after summarizing.",
        detail: "Relies on an unverified promise after disclosure.",
        correct: false,
        impact: "The data has already left approved systems.",
        coaching: "Do not use deletion promises as a substitute for approved processing controls."
      }
    ]
  },
  {
    id: "qr-cafe",
    category: "Social Engineering",
    severity: "Medium",
    title: "The cafe QR code",
    scene: "A poster near the office cafe promises a free snack survey. The QR code opens a page that asks for SSO credentials.",
    evidence: [
      "The poster is not from an official campaign.",
      "The URL is shortened and does not show a company domain.",
      "A snack survey should not need your work password."
    ],
    hint: "QR phishing turns a physical prompt into a credential-harvesting link.",
    choices: [
      {
        label: "Close the page, avoid entering credentials, and report the poster and URL.",
        detail: "Blocks the credential capture attempt.",
        correct: true,
        impact: "Facilities and security can remove the lure quickly.",
        coaching: "Treat QR codes like links. If the destination or request feels off, stop and report."
      },
      {
        label: "Enter credentials only if the page has the company logo.",
        detail: "Trusts branding instead of the destination.",
        correct: false,
        impact: "A cloned sign-in page can capture your password.",
        coaching: "Logos are easy to copy. Validate the URL and use trusted entry points."
      },
      {
        label: "Share the QR code in chat so others can test it too.",
        detail: "Invites more employees into the lure.",
        correct: false,
        impact: "The attack spreads through a trusted channel.",
        coaching: "Suspicious links and QR codes should go to security, not to a wider audience."
      },
      {
        label: "Use a personal phone because it is separate from work.",
        detail: "Still risks credentials and device data.",
        correct: false,
        impact: "The attacker can still harvest credentials from the fake page.",
        coaching: "The device does not make a fake sign-in page safe."
      }
    ]
  },
  {
    id: "recording-share",
    category: "Data Protection",
    severity: "High",
    title: "The open recording link",
    scene: "A meeting recording with roadmap discussion is shared using an open link. Someone suggests leaving it open because external partners may need it later.",
    evidence: [
      "The recording includes unreleased roadmap and customer context.",
      "The audience is known and limited.",
      "Open links can be forwarded beyond the original recipients."
    ],
    hint: "Sensitive recordings should use least-privilege access, review, and retention controls.",
    choices: [
      {
        label: "Restrict access to the approved audience and remove the open share.",
        detail: "Limits exposure to people with a business need.",
        correct: true,
        impact: "The recording remains available without broad disclosure.",
        coaching: "Convenience links are risky for sensitive recordings. Use scoped access and review sharing regularly."
      },
      {
        label: "Leave it open but add a note asking people not to forward it.",
        detail: "Uses etiquette instead of access control.",
        correct: false,
        impact: "The link can still be shared outside the intended group.",
        coaching: "A warning is not a control. Use access restrictions for sensitive content."
      },
      {
        label: "Download it to a personal drive for backup.",
        detail: "Moves company content outside governed storage.",
        correct: false,
        impact: "Retention and access controls no longer apply.",
        coaching: "Keep company recordings in approved locations with retention and access controls."
      },
      {
        label: "Shorten the link so it is harder to guess.",
        detail: "Obscures the link without changing access.",
        correct: false,
        impact: "Anyone with the shortened link can still open it.",
        coaching: "Obscurity is not access control."
      }
    ]
  },
  {
    id: "lost-phone",
    category: "Device Security",
    severity: "High",
    title: "The missing phone",
    scene: "You realize your unlocked phone with work apps may have been left in a rideshare. You are boarding a flight in 20 minutes.",
    evidence: [
      "The device may be physically outside your control.",
      "Work notifications and apps could reveal sensitive context.",
      "Quick action can reduce impact."
    ],
    hint: "Device PIN, reporting, and remote wipe are all time-sensitive controls.",
    choices: [
      {
        label: "Report it immediately and start the approved lost-device process before the flight.",
        detail: "Enables lock, wipe, and account-protection steps.",
        correct: true,
        impact: "The device risk is contained before travel delays action.",
        coaching: "Lost devices are security events. Fast reporting helps protect accounts, messages, and customer data."
      },
      {
        label: "Wait until landing because the phone may turn up.",
        detail: "Allows several hours of unknown access.",
        correct: false,
        impact: "The exposure window stays open.",
        coaching: "Report first. Recovery can continue after the device is protected."
      },
      {
        label: "Ask the rideshare driver to look but do nothing else.",
        detail: "Treats recovery as the only objective.",
        correct: false,
        impact: "The account and data risk remains unmanaged.",
        coaching: "Device recovery and security containment should happen in parallel."
      },
      {
        label: "Message coworkers from a personal account to watch for strange activity.",
        detail: "Creates confusion outside official channels.",
        correct: false,
        impact: "The response becomes fragmented.",
        coaching: "Use the approved reporting path so the right teams can coordinate."
      }
    ]
  },
  {
    id: "dependency-alert",
    category: "Secure Development",
    severity: "Critical",
    title: "The dependency alert",
    scene: "A critical dependency vulnerability appears in a service used for customer workflows. A release is due today.",
    evidence: [
      "The vulnerable package is reachable in a production path.",
      "A patched version is available.",
      "The release branch already contains unrelated changes."
    ],
    hint: "Secure development combines scanning, review, testing, and controlled release decisions.",
    choices: [
      {
        label: "Prioritize the patched dependency, test the change, and document the release decision.",
        detail: "Addresses the reachable vulnerability with reviewable evidence.",
        correct: true,
        impact: "The service ships with the risk reduced and the decision recorded.",
        coaching: "Security findings need clear ownership, validation, and traceability, especially near release."
      },
      {
        label: "Ship now and patch in the next cycle because the release was already approved.",
        detail: "Allows known critical risk into production.",
        correct: false,
        impact: "A known exposure remains live.",
        coaching: "Critical reachable vulnerabilities should trigger an explicit risk decision, not silent deferral."
      },
      {
        label: "Disable the scanner until after launch to avoid blocking the pipeline.",
        detail: "Removes visibility instead of reducing risk.",
        correct: false,
        impact: "The team loses a control when it is most needed.",
        coaching: "Do not turn off security checks to make a release easier."
      },
      {
        label: "Patch directly on production without review to save time.",
        detail: "Skips review and repeatable deployment.",
        correct: false,
        impact: "The emergency fix can create an outage or hidden drift.",
        coaching: "Urgency still needs a controlled change path."
      }
    ]
  },
  {
    id: "audit-trail",
    category: "Admin Controls",
    severity: "Medium",
    title: "The surprise setting change",
    scene: "A team notices external guest access was loosened in a workspace. No one remembers approving the change.",
    evidence: [
      "The setting affects who can join or access shared content.",
      "The change could be legitimate but needs accountability.",
      "The admin console records important configuration changes."
    ],
    hint: "RingCentral's public security controls include audit trails to track changes.",
    choices: [
      {
        label: "Review the audit trail, confirm approval, and roll back if the change was unauthorized.",
        detail: "Uses evidence before action.",
        correct: true,
        impact: "The team restores control and learns how the change happened.",
        coaching: "Audit trails turn uncertainty into facts. Use them for accountability and fast correction."
      },
      {
        label: "Leave it alone because no customer has complained.",
        detail: "Waits for impact before responding.",
        correct: false,
        impact: "The widened access may persist unnoticed.",
        coaching: "Security settings should be reviewed based on risk, not just complaints."
      },
      {
        label: "Ask everyone in chat who changed it.",
        detail: "Relies on memory and visibility.",
        correct: false,
        impact: "The team may miss the real source.",
        coaching: "Use system records for configuration investigations."
      },
      {
        label: "Disable all external collaboration immediately.",
        detail: "Overcorrects before understanding scope.",
        correct: false,
        impact: "Business work is disrupted without a targeted fix.",
        coaching: "Contain risk, but use evidence to choose a proportionate action."
      }
    ]
  },
  {
    id: "vishing-call",
    category: "Voice Fraud",
    severity: "High",
    title: "The urgent executive call",
    scene: "A caller says they are an executive on a bad connection. They ask you to buy gift cards for a customer apology and keep it quiet.",
    evidence: [
      "The request is urgent, unusual, and secret.",
      "The caller avoids normal finance or approval channels.",
      "Voice pressure can bypass careful review."
    ],
    hint: "Caller ID and a confident voice are not proof of identity.",
    choices: [
      {
        label: "Pause the request and verify through an approved internal channel.",
        detail: "Separates identity verification from the suspicious call.",
        correct: true,
        impact: "The fraud attempt fails before money leaves the company.",
        coaching: "High-pressure voice requests should be verified through trusted channels and normal approval flows."
      },
      {
        label: "Comply because executives sometimes need fast help.",
        detail: "Lets authority pressure override policy.",
        correct: false,
        impact: "Company funds may be lost to a scam.",
        coaching: "Fraud often uses urgency, authority, and secrecy. Those are reasons to verify, not reasons to hurry."
      },
      {
        label: "Ask the caller to text you the card numbers they need.",
        detail: "Keeps the interaction in the attacker's control.",
        correct: false,
        impact: "The scam moves to another channel.",
        coaching: "Switching channels does not verify identity if the attacker controls both conversations."
      },
      {
        label: "Record the call and continue buying the cards.",
        detail: "Captures evidence but still completes the fraud.",
        correct: false,
        impact: "Evidence does not prevent loss if the risky action continues.",
        coaching: "Stop the transaction first, then preserve and report evidence."
      }
    ]
  },
  {
    id: "privacy-request",
    category: "Privacy",
    severity: "Medium",
    title: "The customer data request",
    scene: "A person emails your team asking for all data associated with a customer account. They attach a screenshot but no verified identity proof.",
    evidence: [
      "The request may involve personal data.",
      "Identity and authority are not confirmed.",
      "Privacy requests have defined intake and handling paths."
    ],
    hint: "Privacy requests should be routed through the approved privacy process.",
    choices: [
      {
        label: "Route the request to the approved privacy process and avoid sending data directly.",
        detail: "Protects the requester's rights and the customer's data.",
        correct: true,
        impact: "The request is handled with verification and tracking.",
        coaching: "Privacy workflows exist to verify identity, scope, and timing before data is disclosed."
      },
      {
        label: "Send the data because the screenshot looks convincing.",
        detail: "Treats a screenshot as authorization.",
        correct: false,
        impact: "Personal data may go to the wrong person.",
        coaching: "Screenshots can be forged or outdated. Use the approved process."
      },
      {
        label: "Ignore it because privacy requests are not your role.",
        detail: "Misses a potential legal or policy deadline.",
        correct: false,
        impact: "The company may fail to respond correctly.",
        coaching: "Even when you are not the owner, route privacy requests promptly."
      },
      {
        label: "Ask the requester to send more personal information by email.",
        detail: "Collects more data in an unstructured channel.",
        correct: false,
        impact: "The team increases privacy risk while trying to reduce it.",
        coaching: "Use approved intake paths instead of gathering extra personal data in email."
      }
    ]
  },
  {
    id: "token-leak",
    category: "Access",
    severity: "Critical",
    title: "The pasted API token",
    scene: "An API token appears in a public issue thread during troubleshooting. Someone deletes the comment and says the problem is fixed.",
    evidence: [
      "Secrets can be copied before deletion.",
      "The token may still be valid.",
      "The issue thread was visible beyond the intended team."
    ],
    hint: "Assume exposed secrets are compromised until rotated.",
    choices: [
      {
        label: "Revoke or rotate the token, review access logs, and document the exposure.",
        detail: "Removes trust from the leaked credential.",
        correct: true,
        impact: "The leaked token can no longer be used.",
        coaching: "Deletion is cleanup, not containment. Rotate exposed credentials and check for misuse."
      },
      {
        label: "Rely on the deleted comment because no one reacted to it.",
        detail: "Assumes no one copied the token.",
        correct: false,
        impact: "A valid secret may remain usable by anyone who saw it.",
        coaching: "You cannot know who copied a secret. Rotate it."
      },
      {
        label: "Move the issue to a private project and keep the token.",
        detail: "Hides history without changing the credential.",
        correct: false,
        impact: "The already-exposed token stays live.",
        coaching: "Access scope changes do not undo prior exposure."
      },
      {
        label: "Add a comment asking people not to use the token.",
        detail: "Uses trust instead of revocation.",
        correct: false,
        impact: "The token remains a working key.",
        coaching: "Secrets need technical containment, not requests."
      }
    ]
  },
  {
    id: "travel-wifi",
    category: "Remote Work",
    severity: "Medium",
    title: "The airport login",
    scene: "A lounge Wi-Fi page asks you to install a certificate before you can connect. You need to review customer notes before boarding.",
    evidence: [
      "The network is public and outside company control.",
      "A certificate install can intercept encrypted traffic.",
      "Customer notes are sensitive business data."
    ],
    hint: "Public network convenience should not override endpoint and data protections.",
    choices: [
      {
        label: "Decline the certificate and use an approved secure connection path.",
        detail: "Avoids giving the network extra trust.",
        correct: true,
        impact: "Customer notes stay protected while you work remotely.",
        coaching: "Be careful with public Wi-Fi prompts, especially certificate installs or device-management requests."
      },
      {
        label: "Install the certificate because the lounge is reputable.",
        detail: "Trusts location reputation over technical risk.",
        correct: false,
        impact: "The network may inspect traffic that should stay private.",
        coaching: "Physical location does not make an unexpected certificate request safe."
      },
      {
        label: "Email the notes to a personal account for offline reading.",
        detail: "Moves company data outside approved systems.",
        correct: false,
        impact: "Sensitive data leaves governed storage.",
        coaching: "Do not use personal email as a workaround for connectivity."
      },
      {
        label: "Ask a stranger nearby whether the certificate prompt is normal.",
        detail: "Outsources a security decision to an unknown person.",
        correct: false,
        impact: "The answer may be wrong or malicious.",
        coaching: "Use official guidance or approved tools for remote-work decisions."
      }
    ]
  },
  {
    id: "external-guest",
    category: "Collaboration",
    severity: "Medium",
    title: "The guest domain request",
    scene: "A project channel needs to add a contractor quickly. The requester asks you to allow all webmail accounts for the week.",
    evidence: [
      "Only one contractor needs access.",
      "Broad webmail access can admit unknown guests.",
      "Public RingCentral controls include guest-domain allow and block lists."
    ],
    hint: "Choose the narrow access change that matches the business need.",
    choices: [
      {
        label: "Approve only the needed contractor domain or account through the normal process.",
        detail: "Keeps collaboration targeted.",
        correct: true,
        impact: "The contractor can work without opening access broadly.",
        coaching: "Least privilege applies to collaboration settings too. Scope guest access to the real need."
      },
      {
        label: "Allow all webmail accounts for speed and clean it up later.",
        detail: "Creates broad temporary access.",
        correct: false,
        impact: "Unknown guests can enter while the setting is open.",
        coaching: "Temporary broad access is often forgotten. Keep the exception narrow from the start."
      },
      {
        label: "Ask the contractor to use a coworker's account.",
        detail: "Breaks identity accountability.",
        correct: false,
        impact: "Actions cannot be tied to the right person.",
        coaching: "Shared accounts weaken auditability and access control."
      },
      {
        label: "Move project files to a public folder until the contractor is done.",
        detail: "Bypasses collaboration controls.",
        correct: false,
        impact: "Project files may be accessible beyond the team.",
        coaching: "Do not route around access controls with public storage."
      }
    ]
  }
];

const difficultySettings = {
  sprint: {
    label: "Sprint",
    rounds: 8,
    seconds: 40,
    basePoints: 520,
    timeBonus: 12,
    streakBonus: 110,
    wrongRisk: 14,
    timeoutRisk: 18,
    correctRisk: -8
  },
  competitive: {
    label: "Competitive",
    rounds: 10,
    seconds: 32,
    basePoints: 650,
    timeBonus: 16,
    streakBonus: 145,
    wrongRisk: 18,
    timeoutRisk: 23,
    correctRisk: -7
  },
  championship: {
    label: "Championship",
    rounds: 12,
    seconds: 24,
    basePoints: 800,
    timeBonus: 22,
    streakBonus: 185,
    wrongRisk: 22,
    timeoutRisk: 28,
    correctRisk: -6
  }
};

const achievementCatalog = [
  {
    id: "phish-finder",
    name: "Phish Finder",
    description: "Clear two phishing or social engineering incidents.",
    test: (state) => countCategories(state, ["Phishing", "Social Engineering", "Voice Fraud"]) >= 2
  },
  {
    id: "identity-anchor",
    name: "Identity Anchor",
    description: "Stop an identity or access incident.",
    test: (state) => countCategories(state, ["Identity", "Access"]) >= 1
  },
  {
    id: "privacy-pro",
    name: "Privacy Pro",
    description: "Protect customer or personal data.",
    test: (state) => countCategories(state, ["AI and Privacy", "Privacy", "Data Protection"]) >= 2
  },
  {
    id: "meeting-marshal",
    name: "Meeting Marshal",
    description: "Secure collaboration or meeting access.",
    test: (state) => countCategories(state, ["Meetings", "Collaboration"]) >= 1
  },
  {
    id: "ship-secure",
    name: "Ship Secure",
    description: "Make the secure development call.",
    test: (state) => countCategories(state, ["Secure Development"]) >= 1
  },
  {
    id: "clean-streak",
    name: "Clean Streak",
    description: "Reach a three-answer combo.",
    test: (state) => state.maxStreak >= 3
  },
  {
    id: "low-risk",
    name: "Low Risk Run",
    description: "Finish under 40% risk.",
    test: (state) => state.isComplete && state.risk < 40
  },
  {
    id: "perfect-signal",
    name: "Perfect Signal",
    description: "Finish with 100% accuracy.",
    test: (state) => state.isComplete && state.answered > 0 && state.correct === state.answered
  }
];

const storageKeys = {
  leaderboard: "rc-signal-shield-leaderboard"
};

const els = {
  setupPanel: document.querySelector("#setupPanel"),
  gamePanel: document.querySelector("#gamePanel"),
  resultsPanel: document.querySelector("#resultsPanel"),
  setupForm: document.querySelector("#setupForm"),
  playerName: document.querySelector("#playerName"),
  difficultySelect: document.querySelector("#difficultySelect"),
  resetButton: document.querySelector("#resetButton"),
  timer: document.querySelector("#timer"),
  score: document.querySelector("#score"),
  combo: document.querySelector("#combo"),
  accuracy: document.querySelector("#accuracy"),
  riskFill: document.querySelector("#riskFill"),
  riskChip: document.querySelector("#riskChip"),
  mapStatus: document.querySelector("#mapStatus"),
  opsVisual: document.querySelector("#opsVisual"),
  roundLabel: document.querySelector("#roundLabel"),
  missionTrack: document.querySelector("#missionTrack"),
  categoryLabel: document.querySelector("#categoryLabel"),
  severityLabel: document.querySelector("#severityLabel"),
  challengeTitle: document.querySelector("#challengeTitle"),
  scenarioText: document.querySelector("#scenarioText"),
  evidenceList: document.querySelector("#evidenceList"),
  decisionGrid: document.querySelector("#decisionGrid"),
  hintButton: document.querySelector("#hintButton"),
  nextButton: document.querySelector("#nextButton"),
  feedbackPanel: document.querySelector("#feedbackPanel"),
  feedbackLabel: document.querySelector("#feedbackLabel"),
  feedbackTitle: document.querySelector("#feedbackTitle"),
  feedbackText: document.querySelector("#feedbackText"),
  coachingText: document.querySelector("#coachingText"),
  resultTitle: document.querySelector("#resultTitle"),
  resultStats: document.querySelector("#resultStats"),
  resultBadges: document.querySelector("#resultBadges"),
  playAgainButton: document.querySelector("#playAgainButton"),
  exportButton: document.querySelector("#exportButton"),
  leaderboard: document.querySelector("#leaderboard"),
  squadStandings: document.querySelector("#squadStandings"),
  squadCount: document.querySelector("#squadCount"),
  badgeList: document.querySelector("#badgeList"),
  badgeCount: document.querySelector("#badgeCount"),
  clearBoardButton: document.querySelector("#clearBoardButton")
};

let state = createEmptyState();
let timerId = null;

function createEmptyState() {
  return {
    player: "",
    squad: "Trust Ops",
    difficulty: "competitive",
    deck: [],
    roundIndex: 0,
    score: 0,
    risk: 10,
    streak: 0,
    maxStreak: 0,
    correct: 0,
    answered: 0,
    timeLeft: 0,
    hintUsed: false,
    roundResolved: false,
    startTime: 0,
    endTime: 0,
    results: [],
    correctByCategory: {},
    achievements: new Set(),
    isComplete: false
  };
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function countCategories(targetState, categories) {
  return categories.reduce((total, category) => total + (targetState.correctByCategory[category] || 0), 0);
}

function getSettings() {
  return difficultySettings[state.difficulty];
}

function getCurrentChallenge() {
  return state.deck[state.roundIndex];
}

function formatTime(seconds) {
  const safeSeconds = Math.max(0, seconds);
  return `00:${String(safeSeconds).padStart(2, "0")}`;
}

function getAccuracy() {
  if (state.answered === 0) {
    return 100;
  }

  return Math.round((state.correct / state.answered) * 100);
}

function readLeaderboard() {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKeys.leaderboard) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLeaderboard(entries) {
  try {
    localStorage.setItem(storageKeys.leaderboard, JSON.stringify(entries.slice(0, 20)));
  } catch {
    // The game still works when browser storage is unavailable.
  }
}

function showPanel(panelName) {
  els.setupPanel.hidden = panelName !== "setup";
  els.gamePanel.hidden = panelName !== "game";
  els.resultsPanel.hidden = panelName !== "results";
}

function startRun(event) {
  event.preventDefault();

  const formData = new FormData(els.setupForm);
  const settingsKey = formData.get("difficulty") || "competitive";
  const settings = difficultySettings[settingsKey];

  state = createEmptyState();
  state.player = (formData.get("playerName") || "").toString().trim() || "Signal Runner";
  state.squad = (formData.get("squad") || "Trust Ops").toString();
  state.difficulty = settingsKey;
  state.deck = shuffle(challengeDeck).slice(0, settings.rounds);
  state.startTime = Date.now();
  state.risk = settingsKey === "championship" ? 18 : 10;

  showPanel("game");
  renderMissionTrack();
  renderHud();
  renderAchievements();
  renderChallenge();
}

function renderChallenge() {
  clearTimer();

  const challenge = getCurrentChallenge();
  state.hintUsed = false;
  state.roundResolved = false;
  state.timeLeft = getSettings().seconds;

  els.categoryLabel.textContent = challenge.category;
  els.severityLabel.textContent = challenge.severity;
  els.challengeTitle.textContent = challenge.title;
  els.scenarioText.textContent = challenge.scene;
  els.feedbackPanel.hidden = true;
  els.nextButton.disabled = true;
  els.nextButton.innerHTML = iconMarkup("arrow") + "Next incident";
  els.hintButton.disabled = false;

  els.evidenceList.innerHTML = "";
  challenge.evidence.forEach((item) => {
    const clue = document.createElement("p");
    clue.className = "evidence-item";
    clue.textContent = item;
    els.evidenceList.append(clue);
  });

  els.decisionGrid.innerHTML = "";
  shuffle(challenge.choices).forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "decision-card";
    button.dataset.correct = String(choice.correct);

    const label = document.createElement("span");
    label.className = "decision-label";
    label.textContent = choice.label;

    const detail = document.createElement("small");
    detail.textContent = choice.detail;

    button.append(label, detail);
    button.addEventListener("click", () => resolveChallenge(choice, button, false));
    els.decisionGrid.append(button);
  });

  renderHud();
  renderMissionTrack();
  startTimer();
}

function startTimer() {
  els.timer.textContent = formatTime(state.timeLeft);

  timerId = window.setInterval(() => {
    state.timeLeft -= 1;
    els.timer.textContent = formatTime(state.timeLeft);

    if (state.timeLeft <= 5) {
      els.timer.classList.add("urgent");
    } else {
      els.timer.classList.remove("urgent");
    }

    if (state.timeLeft <= 0) {
      handleTimeout();
    }
  }, 1000);
}

function clearTimer() {
  if (timerId) {
    window.clearInterval(timerId);
    timerId = null;
  }

  els.timer.classList.remove("urgent");
}

function handleTimeout() {
  if (state.roundResolved) {
    return;
  }

  const challenge = getCurrentChallenge();
  clearTimer();
  state.roundResolved = true;
  state.answered += 1;
  state.streak = 0;
  state.risk = clamp(state.risk + getSettings().timeoutRisk, 0, 100);
  state.results.push({
    id: challenge.id,
    category: challenge.category,
    correct: false,
    timedOut: true,
    title: challenge.title
  });

  [...els.decisionGrid.children].forEach((button) => {
    button.disabled = true;
    button.classList.toggle("correct", button.dataset.correct === "true");
  });

  showFeedback({
    label: "Time expired",
    title: "The incident escalated",
    text: "The safest move was not selected before the timer ran out.",
    coaching: getCorrectChoice(challenge).coaching,
    tone: "bad"
  });

  finishRoundUi();
}

function resolveChallenge(choice, selectedButton, isTimeout) {
  if (state.roundResolved || isTimeout) {
    return;
  }

  const challenge = getCurrentChallenge();
  const settings = getSettings();
  const wasCorrect = choice.correct;

  clearTimer();
  state.roundResolved = true;
  state.answered += 1;

  [...els.decisionGrid.children].forEach((button) => {
    button.disabled = true;
    button.classList.toggle("correct", button.dataset.correct === "true");
  });
  selectedButton.classList.add(wasCorrect ? "selected-correct" : "selected-wrong");

  if (wasCorrect) {
    const earned = settings.basePoints + state.timeLeft * settings.timeBonus + state.streak * settings.streakBonus;
    state.score += earned;
    state.correct += 1;
    state.streak += 1;
    state.maxStreak = Math.max(state.maxStreak, state.streak);
    state.risk = clamp(state.risk + settings.correctRisk, 0, 100);
    state.correctByCategory[challenge.category] = (state.correctByCategory[challenge.category] || 0) + 1;
  } else {
    state.streak = 0;
    state.risk = clamp(state.risk + settings.wrongRisk, 0, 100);
  }

  state.results.push({
    id: challenge.id,
    category: challenge.category,
    correct: wasCorrect,
    timedOut: false,
    title: challenge.title
  });

  updateAchievements();
  showFeedback({
    label: wasCorrect ? "Contained" : "Escalated",
    title: wasCorrect ? choice.impact : "Risk increased",
    text: wasCorrect ? "Strong call. You reduced exposure and kept the run moving." : choice.impact,
    coaching: choice.coaching,
    tone: wasCorrect ? "good" : "bad"
  });

  finishRoundUi();
}

function finishRoundUi() {
  els.nextButton.disabled = false;
  els.hintButton.disabled = true;

  if (state.risk >= 100 || state.roundIndex === state.deck.length - 1) {
    els.nextButton.innerHTML = iconMarkup("arrow") + "View debrief";
  }

  renderHud();
  renderMissionTrack();
  renderAchievements();
}

function getCorrectChoice(challenge) {
  return challenge.choices.find((choice) => choice.correct);
}

function showFeedback({ label, title, text, coaching, tone }) {
  els.feedbackPanel.hidden = false;
  els.feedbackPanel.className = `feedback-panel ${tone}`;
  els.feedbackLabel.textContent = label;
  els.feedbackTitle.textContent = title;
  els.feedbackText.textContent = text;
  els.coachingText.textContent = coaching;
}

function useHint() {
  if (state.hintUsed || state.roundResolved || !getCurrentChallenge()) {
    return;
  }

  state.hintUsed = true;
  state.score = Math.max(0, state.score - 80);
  els.hintButton.disabled = true;

  const hint = document.createElement("p");
  hint.className = "evidence-item hint-item";
  hint.textContent = getCurrentChallenge().hint;
  els.evidenceList.append(hint);
  renderHud();
}

function goNext() {
  if (!state.roundResolved) {
    return;
  }

  if (state.risk >= 100 || state.roundIndex === state.deck.length - 1) {
    endRun();
    return;
  }

  state.roundIndex += 1;
  renderChallenge();
}

function endRun() {
  clearTimer();
  state.isComplete = true;
  state.endTime = Date.now();
  updateAchievements();

  const entry = {
    player: state.player,
    squad: state.squad,
    difficulty: difficultySettings[state.difficulty].label,
    score: state.score,
    accuracy: getAccuracy(),
    risk: state.risk,
    correct: state.correct,
    answered: state.answered,
    badges: [...state.achievements].length,
    outcome: state.risk >= 100 ? "Critical" : "Cleared",
    date: new Date().toISOString()
  };

  const entries = readLeaderboard();
  entries.push(entry);
  entries.sort((a, b) => b.score - a.score || b.accuracy - a.accuracy);
  saveLeaderboard(entries);

  renderResults(entry);
  renderLeaderboard();
  renderSquadStandings();
  renderAchievements();
  showPanel("results");
}

function renderHud() {
  const riskLevel = clamp(state.risk, 0, 100);
  els.score.textContent = state.score.toLocaleString();
  els.combo.textContent = `${state.streak}x`;
  els.accuracy.textContent = `${getAccuracy()}%`;
  els.timer.textContent = formatTime(state.timeLeft);
  els.riskFill.style.width = `${riskLevel}%`;
  els.riskChip.textContent = `Risk ${riskLevel}%`;
  els.roundLabel.textContent = state.deck.length ? `${Math.min(state.roundIndex + 1, state.deck.length)} / ${state.deck.length}` : "0 / 0";

  const riskState = riskLevel >= 72 ? "critical" : riskLevel >= 42 ? "elevated" : "steady";
  els.riskFill.dataset.level = riskState;
  els.opsVisual.dataset.risk = riskState;
  els.mapStatus.textContent = riskState === "critical" ? "Critical" : riskState === "elevated" ? "Elevated" : "Stable";
}

function renderMissionTrack() {
  els.missionTrack.innerHTML = "";

  if (!state.deck.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No active run";
    els.missionTrack.append(empty);
    return;
  }

  state.deck.forEach((challenge, index) => {
    const item = document.createElement("div");
    const result = state.results[index];
    let status = "pending";

    if (index === state.roundIndex && !state.isComplete) {
      status = "active";
    }

    if (result) {
      status = result.correct ? "cleared" : "missed";
    }

    item.className = `mission-step ${status}`;
    item.innerHTML = `<span>${index + 1}</span><strong>${challenge.category}</strong>`;
    els.missionTrack.append(item);
  });
}

function updateAchievements() {
  achievementCatalog.forEach((achievement) => {
    if (achievement.test(state)) {
      state.achievements.add(achievement.id);
    }
  });
}

function renderAchievements() {
  els.badgeList.innerHTML = "";
  els.badgeCount.textContent = `${state.achievements.size} / ${achievementCatalog.length}`;

  achievementCatalog.forEach((achievement) => {
    const badge = document.createElement("div");
    const unlocked = state.achievements.has(achievement.id);
    badge.className = unlocked ? "badge unlocked" : "badge";

    const name = document.createElement("strong");
    name.textContent = achievement.name;

    const description = document.createElement("span");
    description.textContent = achievement.description;

    badge.append(name, description);
    els.badgeList.append(badge);
  });
}

function renderResults(entry) {
  const totalSeconds = Math.max(1, Math.round((state.endTime - state.startTime) / 1000));
  const rank = getRank(entry);

  els.resultTitle.textContent = entry.outcome === "Cleared" ? `${rank} run cleared` : "Critical risk reached";
  els.resultStats.innerHTML = "";

  [
    ["Score", entry.score.toLocaleString()],
    ["Accuracy", `${entry.accuracy}%`],
    ["Risk", `${entry.risk}%`],
    ["Correct", `${entry.correct} / ${entry.answered}`],
    ["Combo", `${state.maxStreak}x`],
    ["Time", `${totalSeconds}s`]
  ].forEach(([label, value]) => {
    const tile = document.createElement("div");
    tile.className = "result-tile";
    tile.innerHTML = `<span>${label}</span><strong>${value}</strong>`;
    els.resultStats.append(tile);
  });

  els.resultBadges.innerHTML = "";
  const unlocked = achievementCatalog.filter((achievement) => state.achievements.has(achievement.id));

  if (!unlocked.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No badges this run. Tighten the next response.";
    els.resultBadges.append(empty);
    return;
  }

  unlocked.forEach((achievement) => {
    const badge = document.createElement("span");
    badge.className = "result-badge";
    badge.textContent = achievement.name;
    els.resultBadges.append(badge);
  });
}

function getRank(entry) {
  if (entry.accuracy === 100 && entry.risk < 35) {
    return "Executive guardian";
  }

  if (entry.accuracy >= 80 && entry.risk < 60) {
    return "Signal captain";
  }

  if (entry.outcome === "Cleared") {
    return "Risk resolver";
  }

  return "Incident trainee";
}

function renderLeaderboard() {
  const entries = readLeaderboard().slice(0, 7);
  els.leaderboard.innerHTML = "";

  if (!entries.length) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "No completed runs yet.";
    els.leaderboard.append(empty);
    return;
  }

  entries.forEach((entry, index) => {
    const item = document.createElement("li");
    item.className = "leaderboard-item";

    const rank = document.createElement("span");
    rank.className = "rank";
    rank.textContent = String(index + 1);

    const identity = document.createElement("div");
    const player = document.createElement("strong");
    player.textContent = entry.player;
    const meta = document.createElement("small");
    meta.textContent = `${entry.squad} - ${entry.accuracy}% - ${entry.outcome}`;
    identity.append(player, meta);

    const score = document.createElement("b");
    score.textContent = entry.score.toLocaleString();

    item.append(rank, identity, score);
    els.leaderboard.append(item);
  });
}

function renderSquadStandings() {
  const entries = readLeaderboard();
  const squads = new Map();

  entries.forEach((entry) => {
    const current = squads.get(entry.squad) || { squad: entry.squad, score: 0, runs: 0, best: 0 };
    current.score += entry.score;
    current.runs += 1;
    current.best = Math.max(current.best, entry.score);
    squads.set(entry.squad, current);
  });

  const standings = [...squads.values()].sort((a, b) => b.best - a.best || b.score - a.score);
  els.squadStandings.innerHTML = "";
  els.squadCount.textContent = `${standings.length} squads`;

  if (!standings.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Squads appear after the first run.";
    els.squadStandings.append(empty);
    return;
  }

  standings.slice(0, 5).forEach((squad) => {
    const row = document.createElement("div");
    row.className = "squad-row";
    row.innerHTML = `<strong>${squad.squad}</strong><span>Best ${squad.best.toLocaleString()}</span>`;
    els.squadStandings.append(row);
  });
}

function resetToSetup() {
  clearTimer();
  state = createEmptyState();
  showPanel("setup");
  renderHud();
  renderMissionTrack();
  renderAchievements();
}

function clearLeaderboard() {
  try {
    localStorage.removeItem(storageKeys.leaderboard);
  } catch {
    // Ignore storage restrictions in locked-down browsers.
  }

  renderLeaderboard();
  renderSquadStandings();
}

function exportReport() {
  const report = {
    player: state.player,
    squad: state.squad,
    difficulty: difficultySettings[state.difficulty].label,
    score: state.score,
    accuracy: getAccuracy(),
    risk: state.risk,
    maxStreak: state.maxStreak,
    badges: achievementCatalog
      .filter((achievement) => state.achievements.has(achievement.id))
      .map((achievement) => achievement.name),
    incidents: state.results,
    completedAt: new Date(state.endTime || Date.now()).toISOString()
  };

  const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `signal-shield-${report.player.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

function iconMarkup(type) {
  if (type === "arrow") {
    return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg>';
  }

  return "";
}

els.setupForm.addEventListener("submit", startRun);
els.hintButton.addEventListener("click", useHint);
els.nextButton.addEventListener("click", goNext);
els.resetButton.addEventListener("click", resetToSetup);
els.playAgainButton.addEventListener("click", resetToSetup);
els.exportButton.addEventListener("click", exportReport);
els.clearBoardButton.addEventListener("click", clearLeaderboard);

renderLeaderboard();
renderSquadStandings();
renderMissionTrack();
renderAchievements();
renderHud();
