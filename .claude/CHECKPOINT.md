# Checkpoint

## Current state
- Branch `feature/meta-lead-ads`, based on the published `feature/commercial-inbox` work, on the repository's `dev` flow.
- The Meta Lead Ads webhook, durable queue event, Graph API worker, deduplication record and Owner inbox channel are implemented. Configuration remains empty by default.
- No Meta credentials or test Page are configured. End-to-end provider verification remains pending.
- The owner requested publishing without a PR and asked not to run tests.

## What this change did
- Verifies Meta webhook setup requests and SHA-256 event signatures.
- Accepts one configured Page and allowlisted form-to-product mappings. Stores only provider identifiers and attribution metadata, not webhook payloads.
- Queues imports for the existing worker, fetches fields from the fixed Graph API host and deduplicates on Page and provider lead ID.
- Leaves marketing consent empty and does not queue automated outreach.
- Adds Meta Lead Ads to the commercial inbox and records the ad ID for review.
- Adds empty configuration placeholders to `.env.example` and updates architecture and API guidance.
- Updates Stage 2.1 in `api/docs/business-os-roadmap.md` with the implementation and its remaining pilot checks.

## Pending
- Configure the Meta app secret, verify token, Page ID, Page access token and form-to-product mapping in HTTPS staging. Subscribe the Page to the `leadgen` webhook field and verify a provider test lead, replay, retry and consent state.
- Tests were not run at the owner's request.
