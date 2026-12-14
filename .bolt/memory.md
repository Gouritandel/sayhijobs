# Project memory

## Product intent & audience

- SayHiJobs: AI-powered WhatsApp recruitment chatbot by Neuro Transformers (existing product, no backend/chatbot to build).
- Site is a single-page promotional landing site (Vite + React + Tailwind) whose sole goal: convert job seekers into WhatsApp chatbot users via CTA links to `https://wa.me/919606148202?text=Hi`.
- Audience: Indian job seekers, freshers and experienced candidates, in banking/finance/sales and full-time roles.

## Brand personality & voice

- Premium, modern startup tone inspired by Apple, Linear, Stripe; confident and conversion-focused.
- Signature phrasing centers on "Hi" (e.g., "Your Next Job Starts With a Hi.", "Start Your Career With a Hi").
- Company showcase (HDFC Bank, Paytm, Bajaj Finance, Hinduja Finance) must carry a disclaimer that listings depend on verified recruitment relationships.

## Visual design & UX direction

- Palette: midnight navy base, white, electric blue + mint green accents.
- Modern typography; bold hero headline.
- Patterns in use: bento grids (Key Features), scroll-triggered reveals, Framer Motion transitions, hover interactions, animated accordion FAQs.
- Hero: animated smartphone mockup playing a WhatsApp chatbot conversation (Hi → fresher/experienced → city → job matches) with floating job-match cards and glowing WhatsApp CTA.
- How It Works: interactive 5-step journey; each step animates a mini chat snippet.
- All CTAs (buttons, cards) funnel to the same WhatsApp deep link; final CTA includes a QR-code visual (currently decorative, not scannable).
- Fully responsive/mobile-friendly; lucide-react icons; `@/` path alias for imports.

## Decisions, constraints & rationale

- Framer Motion added as the one permitted extra dependency for animations.
- Strictly no chatbot, job portal, application system, or backend built — the animated phone chat is a visual demonstration only.
- Deployed as single landing page; sections in order: Hero, How It Works, About, Key Features, Job Opportunities, Company Showcase, Why SayHiJobs, FAQs, Final CTA (+ footer).
- Build and typecheck verified passing.

## Open questions & assumptions

- Final CTA QR code is decorative; needs a real scannable QR pointing to the WhatsApp link (user may supply one).
- Whether the recruitment-relationship disclaimer wording is legally sufficient / approved.
- Company logos/images: not yet sourced; placeholder treatment may need real brand assets.