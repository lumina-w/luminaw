# Omnichannel business operations roadmap

**Status:** Planned. Phase numbers belong to this roadmap. They describe delivery dependencies and carry no calendar commitments.

This roadmap extends the [Business OS roadmap](/api/docs/business-os-roadmap.md). It connects Lúmina W's commercial channels, product activity, company files and engineering work around the customer record. The initial release serves the existing OS Owner account. Company Gmail and Drive are shared business resources. Personal accounts belong in a separate OS.

## Contents

<!-- toc -->
- [Outcomes](#outcomes)
- [System boundaries](#system-boundaries)
- [Integration inventory](#integration-inventory)
- [Phase 1. Company connections and customer context](#phase-1-company-connections-and-customer-context)
  - [1.1 Connect and operate](#11-connect-and-operate)
  - [1.2 Link company records](#12-link-company-records)
- [Phase 2. Commercial inbox, Web 360 and attribution](#phase-2-commercial-inbox-web-360-and-attribution)
  - [2.1 Unify intake and conversation](#21-unify-intake-and-conversation)
  - [2.2 Collect Web 360 events](#22-collect-web-360-events)
- [Phase 3. Commercial assistant and executive follow-up](#phase-3-commercial-assistant-and-executive-follow-up)
  - [3.1 Read and recommend](#31-read-and-recommend)
  - [3.2 Authorize and execute](#32-authorize-and-execute)
- [Phase 4. Engineering delivery with Codex](#phase-4-engineering-delivery-with-codex)
- [Phase 5. Marketing, company pages and additional interfaces](#phase-5-marketing-company-pages-and-additional-interfaces)
- [Release and operating checks](#release-and-operating-checks)
- [Decisions at phase entry](#decisions-at-phase-entry)
<!-- tocstop -->

## Outcomes

- Open a customer or prospect and see related emails, WhatsApp conversations, selected Drive files, acquisition source, next action and the person or agent responsible.
- Follow a lead from a site or campaign through contact, qualification, demo, opportunity and outcome.
- Ask Claude for an evidence-backed commercial briefing and review or execute the proposed next action in the same interface.
- Turn a product issue discovered during client work into an approved GitHub task, follow Codex's pull request and CI, and link the result back to the customer or incident.
- Plan campaigns and maintain company procedures through the same records, approvals and activity history.

## System boundaries

| Area | Direction |
| --- | --- |
| Application | Implement in the `api/` Django backend and the `web/` React app. Use PostgreSQL, the existing queue and the monorepo UI library. Reuse CRM, Sales, Marketing, Infrastructure, Engineering, Knowledge, Attention and Approvals. |
| Company identity | Use the existing Owner role and authentication. The release has one operator. The organization owns the connection while the application records which person, agent or job acted. Design product and source access as explicit checks so later team access can build on the same connection records. |
| Mail and files | Gmail is the shared operational inbox for this roadmap. Zoho continues hosting the existing domain unless the owner later chooses a separate migration. Select one sender of record per outreach flow. Drive is the source of truth for shared company files. |
| Personal accounts | Personal Gmail, Drive and Calendar connections are out of scope. Connect only accounts and resources designated for company work. |
| Data model | The OS owns customers, leads, opportunities, task state, approvals and audit history. Providers own their mail, files, calendars, posts and source control. Store OS associations and provider identifiers, alongside the minimum operational metadata needed for the feature. Resolve message and file content on demand under the selected connection. |
| Automation | Use the existing queue, run tracking and approval records for integrations and scheduled work. Separate provider access, model access and action authorization. A model can propose an operation. The backend decides whether the operation may run. |
| Credentials | Store only credential references in the OS database, following the parent roadmap. Use the deployment secret mechanism or password manager for provider secrets and long-lived OAuth grants. Phase 1 includes validating a secure refresh and revocation path before rollout. |

## Integration inventory

| Connection | Starting point | Planned scope |
| --- | --- | --- |
| Gmail | New | Connect one company-controlled mailbox. Read and link threads first. Enable replies and sends in the automation phase after choosing the sender of record and verifying delivery. |
| Google Drive | New | Connect selected shared company resources, starting with one commercial folder or approved file set. List and open files, link them to OS records, and add scoped document writes for campaign deliverables only if needed. |
| Zoho Mail | Existing corporate provider | Continue handling the corporate domain. Reconcile whether any outbound sequence already uses the same commercial address. A Zoho inbox connector or mail migration can be scoped separately if needed. |
| Google Calendar | Optional company integration | Read a designated business calendar and link meetings to prospects. Add invitation and reminder actions after confirming the calendar and applicable policy. |
| WhatsApp Business through Bird | Existing OS capability | Reuse the conversation store, webhook, opt-out handling and human takeover. Surface the conversation history on the CRM record. |
| Company and product sites | Existing lead endpoint and product connections | Add source-aware Web 360 events for participating sites. Reuse lead intake and the product data integrations for TerraCore, OKroot and Mikairo. |
| Meta | New | Receive Facebook and Instagram Lead Ads through a verified webhook. Add approved content publication to designated business accounts in the Marketing phase. |
| Google Analytics and Search Console | Optional reporting | Import acquisition and search metrics only for configured company properties. Use aggregate reports to complement first-party attribution. |
| GitHub and GitHub Actions | Existing OS capability | Reuse issue dispatch, PR tracking and check ingestion. Add Codex as a development worker for explicitly enabled repositories. |
| Claude, Codex and Gemini | Claude exists. Codex is planned. Gemini is a candidate. | Claude coordinates business work. Codex handles development tasks. Evaluate Gemini for an identified document workflow against the same examples, permissions and cost measures used for the existing model. |

## Phase 1. Company connections and customer context

**Goal:** Make the first customer record useful with one company Gmail mailbox and one approved Drive collection.

### 1.1 Connect and operate

**Pilot verification pending:** The repository leaves Google OAuth disabled and contains placeholders for the two dedicated clients, the corporate account emails, the HTTPS callback and the private grant volume. Once configured in the test environment, verify consent, the selected account and Drive folder, background refresh, pause and resume, reconnect, revocation and the removal of synced metadata. Keep the production pilot disabled until these checks pass.

- Add Owner-only connection setup and a status view with account identity, selected resources, mode, last successful sync, freshness and actionable errors.
- Validate the chosen Google consent and authorization flow, the ownership of the mailbox and Drive resources, and the narrow read scopes before enabling production. For Drive, use the narrowest grant that can cover the selected file set. Record any broader permission decision before rollout.
- Use read-only access for the pilot. Support reconnect, revoke and pause. Cap initial mail backfill to the most recent 30 days for the pilot. Use provider checkpoints for subsequent syncs and a bounded resync when a checkpoint expires.
- Define how the connection drops cached provider data on disconnect and how the UI handles archived mail, deleted or unshared files and expired credentials.

### 1.2 Link company records

**Pilot implementation:** The Owner can link replicated threads and documents from the CRM, review contact matches, and see the same links from the client's projects. The view uses the existing follow-up workflow for the next action. Verify the full acceptance scenario with the pilot Google accounts after the connection setup in section 1.1.

- Add Email and Documents sections to the existing CRM record and link the same source records from relevant projects. Use provider account and object identifiers for stable links.
- Let the Owner associate or unlink a thread or document explicitly. Suggest possible thread associations from verified contact addresses. Require a decision when several customers match. Preserve manual associations during sync unless the user removes them.
- Show thread participants, subject and last activity. Show Drive filename, type, last update and an original link. Open content on demand according to the connection's permissions.
- Show the next open action from the existing tasks and opportunity workflow. Use the client's current state even when a provider is temporarily unavailable.

**Acceptance:** The Owner can connect and revoke both sources in a test environment, open one customer and see a linked email thread, file and next task. Replaying a sync creates no duplicate. Ambiguous matches remain unassigned until reviewed. Expired authorization, access denied, empty and stale states appear correctly. Other OS accounts are denied by the API during the pilot.

## Phase 2. Commercial inbox, Web 360 and attribution

**Goal:** Trace a qualified prospect from arrival to its next commercial action.

### 2.1 Unify intake and conversation

**First inbox slice:** The Owner's Leads screen combines existing web, Bird WhatsApp and Gmail records. Gmail adoption requires sender review and an explicit CRM decision. WhatsApp can be linked to an existing lead while retaining its handover and opt-out state. Validate with real pilot accounts after Phase 1 setup. Meta Lead Ads and the optional company calendar are still pending.

- Reuse web forms and the current Bird WhatsApp intake. Add Gmail conversation links and one Meta Lead Ads connection. Let the Owner decide when a new email becomes a lead.
- Normalize agreed identifiers for external events, contacts, campaigns and conversations. Deduplicate on provider, connection and event or record ID. Retain original channel and submission time. When contact identity is uncertain, queue the match for the Owner.
- In the lead view, show channel, originating product, owner, lifecycle state, latest conversation and next task. Link WhatsApp handoffs to the existing Attention inbox and make blocked or opted-out contact status visible before any reply action.
- If the Owner designates a company calendar, show availability and link scheduled demos to prospects. Keep event creation for Phase 3 after verifying the company calendar and guest rules.

### 2.2 Collect Web 360 events

- Start with one public site. Capture an allowlisted event set such as page views, commercial CTA clicks, form submissions and application errors. Include the site, product, event time, route template and campaign parameters where available.
- Keep form contact information in lead intake. In Web 360, use a short-lived correlation identifier and an approved retention period. Strip free-text fields, complete query strings and direct contact identifiers from event payloads.
- Join a submitted lead to site, landing page and campaign when the source data supports it. Keep unknown sources visible. A click by itself is a funnel event; a submitted form or connected conversation can generate a CRM record.
- Show event counts and conversion steps per site and campaign. Route recurring errors into the existing incident or attention process with deduplication. Use the existing Infrastructure probes for availability and latency.
- Validate a provider test lead before activating Meta intake. Keep aggregate GA4 and Search Console imports optional and identify each metric's source and date range.

**Acceptance:** A test submission and WhatsApp conversation appear on the correct CRM record. A Meta test lead reaches the same intake once even after replay. The Owner can trace a lead to an instrumented page and campaign. An unattributed lead remains actionable. Web 360 receives neither form bodies nor direct contact identifiers. A site outage appears in Infrastructure and Attention.

## Phase 3. Commercial assistant and executive follow-up

**Goal:** Let the Owner review the sales situation and act from the same screen.

### 3.1 Read and recommend

- Provide Claude with scoped tools for CRM, company email, selected Drive documents, approved business calendars, Web 360 summaries and existing Knowledge. Fetch only the sources necessary for the request and retain evidence links.
- Report funnel counts, conversion by known source, time to first response, outstanding follow-ups and demos. Show time range, freshness and unknown attribution. Reuse existing executive reports, business notifications and the Attention inbox.
- Add evidence-backed lead qualification and draft follow-ups. Let the Owner correct a classification, change the proposed next action or take over. Start in draft mode and evaluate against representative inquiry, opt-out and ambiguous-contact cases.

### 3.2 Authorize and execute

| Action | Initial policy |
| --- | --- |
| Summarize, qualify for review, suggest a next step | Run within the enabled company data sources and show evidence. |
| Create internal follow-up tasks | Allow within the commercial scope after enabling the rule. Deduplicate against open tasks for the same purpose. |
| Template confirmations and reminders for existing meetings | Eligible for pre-authorization on designated senders, templates and calendars. |
| Invitations and sales follow-ups | Eligible for pre-authorization on designated mailboxes, calendars and outreach rules. Validate recipient, channel eligibility, reply state and opt-out at execution. |
| Proposals, prices, commitments and actions outside enabled rules | Require specific Owner approval. Reuse the existing proposal lifecycle. |

- Apply policy at execution and record the actor, source evidence, recipient, approval or rule, delivery outcome and linked run. Show draft, pending approval, sent, failed and uncertain outcomes separately.
- Make rules pausable and set per-rule volume limits before enabling automatic sends. Keep a stable action identifier for retries. When provider delivery is uncertain, reconcile against provider evidence or surface it for review before retrying.
- Coordinate with existing outreach jobs so the same person receives one planned sequence. End it on opt-out or conversion. Respect existing Bird conversation policies and human takeover.

**Acceptance:** The Owner reviews a daily briefing and traces each action to its source. A pre-authorized confirmation and a permitted follow-up each send once. A proposal waits for approval. Opted-out, paused or out-of-scope actions are blocked. A temporary provider failure is visible, and a retry does not send a duplicate.

## Phase 4. Engineering delivery with Codex

**Goal:** Track product work arising from customer feedback through an actual pull request.

- Pilot one approved repository. From a customer, support ticket or Web 360 incident, let the Owner select an existing GitHub issue or create a draft with a minimal description, acceptance criteria and a link back to the OS.
- Route approved development work through the existing hub and task system. Codex receives the approved scope and repository, works on a task branch, runs the repository checks and opens a PR. The repository's branch protection, review and release workflow govern merges and production promotions.
- Record queued, running, blocked, PR opened, CI failed and ready for review. Reuse GitHub webhook evidence and safe retry logic. A duplicate delivery updates the existing run. Retry from the same task rather than opening another issue or PR.
- Keep client email bodies, contact details and credentials out of engineering payloads. Use a sanitized issue description. Surface a failed or blocked run in Attention with its PR or check link when available.

**Acceptance:** One verified customer issue becomes an approved task, a branch and a PR in the pilot repository. Real CI results appear in the OS, repeated status deliveries are harmless, and the customer record links to the task and final outcome.

## Phase 5. Marketing, company pages and additional interfaces

**Goal:** Close the commercial loop from campaign planning to sales results and reusable company knowledge.

- Extend the existing Marketing calendar with a workflow for briefs, draft copy, selected Drive assets, review, scheduling and publishing. Start with one corporate Instagram account and the existing signed webhook publisher; validate the integration on a test account before enabling live posts.
- Save the provider post reference, publication status and UTM campaign key. Show acquisition and outcome by campaign using CRM, Web 360 and optional aggregate analytics. Preserve manual fallback and review uncertain results before retrying publication.
- Add shared pages for sales playbooks, project notes and company procedures. Start with text, headings, task lists and links to OS resources or Drive. Reuse Handbook and Knowledge where they already own a record. Add revision history, search and access checks for shared content.
- Offer voice as an interface to the existing assistant, with explicit microphone activation and the same tool permissions and approvals as text. Evaluate Gemini only for a defined workload after comparing quality, latency and cost on an approved evaluation set. Keep Claude as coordinator.
- If useful after the pilot, add a relationship view for customer, campaign, product, project, documents and engineering tasks using links already stored in the OS.

**Acceptance:** The Owner prepares, approves and publishes one campaign with traceable results. A shared playbook can be edited and found by the assistant with a citation. Voice and text requests encounter the same action policy. Any additional model has a documented workload and evaluation result before activation.

## Release and operating checks

- Start with one Owner, one shared mailbox, one Drive resource and one website. Expand the enabled connection set after each phase passes its acceptance criteria in staging and an Owner review of the pilot.
- Keep independent controls for mail writes, calendar writes, lead import, site telemetry, content publication and agent dispatch. During an incident, pause the affected connector or rule and preserve the CRM timeline and audit evidence.
- Use provider fixtures and test accounts for consent, pagination, duplicate delivery, revocation, rate limits, interrupted sync, malformed intake and retry behavior. Exercise the two full journeys from lead to follow-up and issue to PR. Include provider downtime and empty or stale views.
- Monitor sync age, authentication failures, event rejection, queue delay, send outcomes, duplicates, approval wait and agent cost. Use existing run and incident views for investigation.
- Keep provider calls authoritative for sending and publishing. The UI displays pending while offline or while a job is queued and records completion after provider confirmation. Offline reads and edits follow the existing data classification and sync rules.
- For later multi-user rollout, define access by company source, product and role. Verify read, write, approval and revocation with dedicated accounts before granting collaborator access.

## Decisions at phase entry

| When | Owner input |
| --- | --- |
| Before Phase 1 | Identify the shared Gmail account, commercial Drive folder or shared drive, and the reference to its approved credentials. Confirm Gmail and Zoho mailbox responsibilities. |
| Before Phase 2 | Select the first company site and event retention, provide Meta business assets if used, and decide whether to enable a company Calendar. |
| Before Phase 3 | Approve templates, sender and calendar allowlists, send limits, channel rules and the pilot evaluation examples. |
| Before Phase 4 | Choose the pilot repository and its authorized Codex execution identity. |
| Before Phase 5 | Choose the first business publishing account and identify which documents warrant an editor or a specialized model. |
