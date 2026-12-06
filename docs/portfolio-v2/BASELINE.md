# Portfolio 2.0 — design and migration baseline

## Approved design reference
- Home V4.8 Seamless Silk: SHA-256 ccc7825b0701eb49cb3ced8f38eca3699913fd82ad3bccb54ad910ab59b10f0f
- Work V1.3 Silk Exhibition: SHA-256 e1bf9f9eedbead742cfc9a97345c3b55da134426c55179800a3fc8b72a754f59
- About Me V3.3 Living Silk: SHA-256 c594dcb15a459dbe5dc978eff99edb450cb718c46681e7949dced7f7ba4e5afa
- Project Detail V1.0 Review 21: SHA-256 d3962fa0f9f6e48668a01b2b93c6c188bc0d1ef0d32ac9469257ed6da34402c5

Hashes refer to the user-returned HTML files, not files committed here.
Home is the source of truth for common branding and glass material. Preserve project-specific imagery, text, layout and colors. No Review Index in production.

## Repository boundaries
Development branch: development/portfolio-v2.
Starting commit: 2b2d094b590624e95d231cd365eb6005cf6bebb8.
Keep main and production unchanged until separate explicit release approval.
Preserve React + Vite and existing routes (/ , /works, /about, /work/:id), project IDs, projects.js and original image assets. No screenshots replacing source artwork.
Vercel production branch and preview configuration have not yet been verified.

## Foundation checkpoint
Added namespaced color/material tokens and shared GlassButton with the Home V4.8 optical glass values. These are not wired into legacy pages yet.
Pending: verify font identity/licensing and self-hosting, exact approved logo/wordmark, shared Header/Footer, lifecycle-safe Silk motion, page migration, full build, 21 case study checks, responsive and accessibility review, preview URL and release approval.
No technical QA or production readiness is claimed by this commit.
