# RingCentral Signal Shield Arena

A competitive browser game for employee security awareness. Players join a squad, race through timed security incidents, earn combo points, collect badges, and try to top the local leaderboard before the risk meter hits critical.

The prototype is built with plain HTML, CSS, and JavaScript so the security team can run it from a laptop, project it in a team meeting, or customize the scenario bank without a backend.

## Play

Open `index.html` in a browser.

## What is included

- Timed scenario rounds with phishing, identity, meetings, privacy, AI, collaboration, device, secure development, and incident-response themes.
- Competitive scoring with speed bonus, combo bonus, hint penalty, risk escalation, accuracy, and run ranks.
- Local leaderboard and squad standings using browser storage.
- Badge system for mastery signals such as phishing, identity, privacy, meetings, secure development, clean streaks, and low-risk clears.
- Exportable JSON run report for pilots, workshops, or post-event review.

## Customize

Edit `challengeDeck` in `script.js`.

Each challenge supports:

- `category`
- `severity`
- `title`
- `scene`
- `evidence`
- `hint`
- `choices`
- one `correct: true` choice
- coaching text for every choice

Before using this for compliance training, replace the sample public-awareness language with approved RingCentral internal policy wording, reporting paths, escalation contacts, and tool names.

## Facilitation ideas

- Run employees individually for leaderboard competition.
- Split a room into squads and have one player represent each squad.
- Use Championship mode for a fast tournament round.
- Export reports after pilot sessions to review confusing scenarios.
- Rotate scenario decks monthly so the game supports continuous awareness instead of one annual quiz.

## Source themes

Sample scenarios reflect public RingCentral Trust Center themes such as SSO, MFA, waiting rooms, authenticated meeting attendance, screen-sharing restrictions, audit trails, data-at-rest and data-in-transit, TLS/SRTP secure voice, secure development, privacy, and trustworthy AI principles. They also include general employee security practices around phishing, QR scams, vishing, secret handling, and lost devices.
