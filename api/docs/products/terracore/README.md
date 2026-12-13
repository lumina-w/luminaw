# TerraCore internal documentation

Internal, commercial, and product-level documentation for TerraCore, moved here from `lumina-w/terracore-docs` on 2026-12-03.

## Structure

- Product docs follow the `<type>-YYYY-MM-DD.md` naming convention (one current file per type).
- `business-model-*.md` and `brand-*.md` are protected: do not edit them automatically.
- TerraCore's pending work lives in each TerraCore repository's `api/docs/roadmap.md`, not here.
- `COORDINACION-REMEDIACION-*.md` are closed historical remediation records.
- `security-audit-module-1-2026-11-25.md` is the module 1 security audit of the app (backend and front), written on 2026-11-25 in `terracore-back` and moved here; every finding in it is marked fixed.

## Daily docs sync

`docs-sync.config.yml` drives the daily docs sync (`.github/workflows/docs-sync.yml`, calling `lumina-w/agents` `docs-sync.yml`), which opens a PR against `dev` that merges itself. It reads the `dev` branch of `terracore-back`, `terracore-front` and `terracore-page` and updates the code-driven docs (`product`, `data-model`, `status`, `context`, `design`); `changelog` and `checkpoint` are built by a script. These files are also edited by hand: the sync keeps text the code does not contradict and never changes `[DECISIÓN]` lines, prices or editorial rules. `commercial` is bounded (only features per plan, limits, verified URLs and code contradictions change); `business-model` and `brand` are never edited, only reported. Live commercial and operational metrics still come from `integrations/` via signed API pulls, not from these files.
