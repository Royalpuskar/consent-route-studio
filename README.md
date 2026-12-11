# Consent Route Studio

Design proposal for a privacy-conscious agent network that helps people explore community resource referrals while making data-sharing permissions visible and revocable.

## Competition and scope
Independent project concept for the [Open Agentic Web Challenge](https://cognizant-agenticweb.devpost.com/rules). The entrant must own and contribute original work. This repository contains planning material only until the entrant confirms the design and reviews the official specification and AI-use expectations.

## Architecture proposal
- Browser-based workflow using synthetic destinations and records.
- Agent network conforming to the contest's pinned [open agentic web specification](https://github.com/cognizant-ai-labs/agentic-web).
- Explicit consent scopes, denied-by-default forwarding, revocation and an inspectable audit trail.
- No actual personal, medical or financial information, real referrals, or autonomous external actions.

## Run the local privacy-policy prototype

Use Node.js 22+ to run `node --test test/consent.test.mjs`; host this branch with `python3 -m http.server 8000` and open `http://localhost:8000`. No keys, accounts or external services are needed. The local demo demonstrates category scopes, field authorization, expiry, revocation and request-replay rejection; it **does not** execute real agents or implement the contest's network specification. The entrant must substantially implement and verify their own original contribution before entering.

## Acceptance criteria
- [ ] Entrant contributes and reviews the original design.
- [ ] Verify specification version at the start of the submission period.
- [ ] Implement and validate interoperable in-browser agent network and required disclosures.
- [ ] Test scope denial, revocation, malformed messages and replay handling.
- [ ] Publish a publicly usable working demo and screenshots.
- [ ] Entrant records an English demo under two minutes and submits official materials.

Status: a local-only synthetic consent policy prototype and browser UI exist on the draft branch. This is NOT a conforming agentic-web network: no agent manifest, runtime, peer discovery, public hosted site, or organizer submission is verified. AI-assisted implementation and planning must be disclosed.

Copyright 2026 Royalpuskar.

## Devpost submission requirements

[Real implementation and submission gate](DEVPOST_READINESS.md). The repository is still a design-only proposal. A conforming browser runtime, deployment, actual entrant work, a public YouTube video and screenshots are outstanding.
