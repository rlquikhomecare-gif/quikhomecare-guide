# Senior Transition Guide design standard

Ryan approved this on Dec 30, 2026. The reference page is `/thank-you` (thank-you.html). Every new or redesigned page follows it.

## Message
- Reassure first. Lead with a warm headline, e.g. "You've taken the first step. We're here to help with the next one."
- Follow it with one short supporting line, e.g. "Finding the right care for someone you love doesn't have to be something you figure out alone."
- Keep text short. Answer questions in FAQ cards instead of long paragraphs.
- Say what happens next, and give one thing to do right away.
- Helpful first, never a hard sell. Hope, not fear.
- No dashes. Never the word "AI" (the chat's "automated assistant" disclosure is the exception).

## Contact info (Ryan, Dec 30, 2026)
- A phone number never wraps or gets cut off. style.css sets `a[href^="tel:"]{white-space:nowrap}`, so always put numbers in tel: links.
- The contact info is what families are drawn to: bold and easy to see. Use the photo call panel, the bold call button in the menu and the gold call bar on mobile. Never put the number in a plain gray box or in small text.
- After any change to style.css, bump the `?v=` on every page's stylesheet link (currently `?v=20261230b`) so browsers load it right away.
- Shared classes in style.css: `.cta` / `.cta-l` / `.cta-r` (photo call card), `.faq-list` (FAQ cards), `.numcards` (numbered section cards), `.photo` (rounded photo), `.trustline`, `.res-cards`.

## Layout and spacing
- Use the colors in style.css: ink #1F2A27, navy --green #1F3A57, dark navy #16212E, cream background #FBF8F3, sand #F3ECE1, sage #E9EEF4, gold accent #A97A1C.
- Fonts: Domine for headings, Nunito Sans for body text.
- Hero: centered, with a 64px round sage badge holding a navy icon, then a gold eyebrow, the H1 (max 720px) and the dek (20px, soft color).
- Cards: white, 1px line border, 16px radius, soft shadow `0 1px 2px rgba(31,42,39,.04), 0 8px 24px rgba(31,42,39,.06)`.
- Spacing is even: 64px section padding on desktop and 44px on mobile, 12px gaps between cards, and no boxes touching or overlapping.
- Sections alternate between the cream background and the sand band, which holds the FAQ.

## Call-to-action panel
- A two-column card. The left side holds the heading and two short lines, vertically centered.
- The right side holds a photo of a real-looking person on the phone (`/img/care-specialist-call.jpg`), covered with `background-size: cover`.
- Over the photo goes a translucent navy tint: `linear-gradient(180deg, rgba(31,58,87,.38) 0%, rgba(31,58,87,.45) 30%, rgba(22,33,46,.85) 58%, rgba(22,33,46,.95) 100%)`.
- The face stays visible at the top, and the text sits on the dark lower part.
- Panel content, in order:
  1. The label "Here for you, day or night"
  2. The H3 "Talk to a care specialist now"
  3. A white call button with a phone icon
  4. Language chips: English, Spanish, Russian, Romanian
- Phone numbers: write `tel:+19496769004` / "(949) 676-9004" in the HTML. route.js swaps them to the Sacramento line (279) 300-3551 by area, and keeps icons intact.
- On mobile the panel stacks under the text, with a minimum height of 420px.

## Other blocks
- FAQ: each question is a white `<details>` card with a navy chevron, and each answer links to an article.
- Trust line: a sage badge with a heart icon, a short H2 and one sentence. Only genuine, approved testimonials, never invented ones.
- Downloads: a card with a sand icon tile, a title, a one-line description, and the button plus a secondary link.

## Images
- Photos show people helping or talking, in warm, natural light, always under the navy tint.
- No logos. Never use a photo of a real public figure.
- Compress to about 1000px wide and about 100KB, and save in `/img/`.
