# BMLG Group — Website Development Instructions

## Confirmed Project Assumptions

The following decisions were confirmed interactively on December 10, 2026:

1. Use English words for every default-route filename: `index.html`, `who-we-are.html`, `terms-of-service.html`, and `privacy-policy.html`.
   Keep `/fr/...` route folders for the French translated version. French routes must use French words, for example `/fr/index.html`, `/fr/qui-nous-sommes.html`, `/fr/conditions-dutilisation.html`, and `/fr/politique-de-confidentialite.html`.
2. Publicly state that BMLG Soldier Memorial Inc. holds a residential portfolio developed with Immo Alliance, as supplied in `input/about.txt`.
3. Treat the capabilities described in `input/terms.txt` and `input/policy.txt` as available for implementation.
4. Display only the confirmed phone and email contact details; do not add a mailing address.
5. Implement the contact form using `mailto:` submission.
6. Prepare or implement SMS and cookie consent-related functionality.
7. Translate the Terms of Service and Privacy Policy into French and request legal review of the translations and publication copy.
8. Present the Immo Alliance relationship in text only; do not add a logo or public link.
9. Name Bruce Michaël Lagacé Gallant publicly as the founder and principal shareholder.
10. Use the supplied website media assets.

## 1. Project Context

Develop a professional corporate website for **BMLG Group**, a Canadian real estate company focused on property ownership, management, development, construction, and maintenance.

The group operates through three subsidiaries:

- BMLG Property Inc.
- BMLG Constuction Inc.
- BMLG Soldier Memorial Inc.

Use `about.txt` as the primary source of truth for company information, subsidiary names, activities, history, mission, vision, and values.

Do not invent company facts, statistics, achievements, certifications, projects, addresses, or testimonials.

If information is missing, use neutral wording rather than fabricating details.

## 2. Business Objectives

The website must:

- Establish BMLG Group's credibility and professional identity.
- Communicate its business structure and capabilities.
- Present the group as reliable, responsible, and focused on long-term value.
- Attract prospective tenants, investors, development partners, and property management clients.
- Encourage visitors to initiate contact.

**Primary CTA:** "Let's talk"

The CTA should be visible and accessible throughout the website.

## 3. Target Audiences

Address three distinct audiences:

1. **Tenants:** People looking for rental housing.
2. **Partners:** Investors, developers, and potential collaborators interested in real estate opportunities.
3. **Clients:** Property owners and managers seeking property management, construction, renovation, and maintenance services.

Make sure the content communicates relevant value to each audience without making the website feel like three unrelated businesses.

## 4. Website Structure

Create four logical pages, each with English and French versions.
Use consistent navigation, an accessible English/French switcher, and footer links to all four pages.
Use separate localized documents (eight language-specific page files) sharing style.css and app.js.

### 1. Home
a full width video hero (`media/Photorealistic_homepage_hero_image_for_a_mindful_apartment_rent.mp4`) with headline "Build mindfully, last generations.", a concise explanation of the group, and a visible “Let’s talk” link. Follow with three audience-oriented entry points, the group’s capabilities and values, then a contact section

### 2. Who We Are
Who We Are: full-width-construction-video hero(`media/homepage_hero_image_for_a_mindful_construction.mp4`); company introduction; subsidiary structure and source-supported descriptions; mission, vision, and values.
Use `input/about.txt` to develop authentic, professional content.

### 3. Terms of Service:
readable headings, paragraphs, and lists mapped to the supplied text, retaining its meaning and calling out unresolved legal placeholders for correction.
Use `input/terms.txt` as the authoritative source.

### 4. Privacy Policy:
same readable legal-page treatment, using input/terms.txt without implying.


## 5. Brand Identity and Visual Direction

### Color palette

Use the official palette:

<!-- https://coolors.co/4169e1-468189-77aca2-9dbebb-f4e9cd -->
<!-- https://coolors.co/4169e1-c0e0de-162521 -->
https://coolors.co/4169E1-e4dfda-48a9a6

Colors:
- #4169E1
- #e4dfda
- #48a9a6

Use these colors consistently. Establish a clear hierarchy between primary, secondary, background, and accent colors.

### Brand assets

Use the existing:
- `favicon.png`
- `logo.png`

Do not recreate, distort, or replace these assets.

Use same police as the logo for the titles

### Design references

Use these websites for design inspiration:

- https://immoalliances.ca/

Study the visual presentation, typography, spacing, navigation, imagery, and overall user experience.

Do not copy the layouts directly.

### Design and technical direction

Use a spacious, editorial real-estate aesthetic: Manrope typography, restrained headings, generous spacing, a simple desktop navigation and compact mobile menu. Use the supplied palette with cream and dark text as primary surfaces; reserve the brighter colors for accents and test actual text/background pairings for WCAG contrast. Keep the existing logo undistorted on a light surface.

production domain: bmlggroup.com

Use semantic HTML and shared CSS/JS, with minimal JavaScript for navigation and form feedback.
Lazy-load non-critical photos; serve hero video muted, full-width, and only where appropriate, with a poster/image fallback and reduced-motion behavior. Add page-specific metadata, language attributes, canonical-domain values, and hreflang links once localized routes are confirmed.

The contact form can validate name, email, inquiry type, and message to propertymanagement@bmlggroup.com

## 6. Languages

The website must support:

- English (default).
- French.

Requirements:

- Provide an accessible language switcher.
- Translate all navigation, buttons, labels, headings, and website content.
- Translate legal pages accurately without changing their meaning.
- Keep proper nouns, company names, and geographical names such as "New Brunswick" unchanged where appropriate.
- Never translate company names or registered legal entity names.
- Avoid mixing English and French within the same language view.

## 7. Technical Requirements

Use vanilla HTML5, CSS3, and JavaScript.

No frontend frameworks or build tools unless absolutely necessary.

### Architecture

Use separate HTML pages for the four website pages, with shared CSS and JavaScript:

- `index.html`
- `who-we-are.html`
- `terms-of-service.html`
- `privacy-policy.html`
- `style.css`
- `app.js`

All pages must reuse the same navigation, footer, typography, color system, and interactive components.

### Responsive design

Ensure excellent rendering on:

- Mobile phones.
- Tablets.
- Desktop screens.
- Large displays.

Use a mobile-first approach.

### Performance

- Optimize video backgrounds and media loading.
- Use appropriate video fallbacks.
- Lazy-load non-critical images.
- Avoid unnecessary JavaScript.
- Prevent layout shifts.
- Respect reduced-motion preferences.
- Keep the website lightweight and fast.


### Accessibility and SEO

• Test every text/background pair with WCAG AA contrast, not just the approximate palette review.
• Use visible keyboard focus states and 44×44 px minimum touch targets.
• Supply meaningful image alternatives; decorative images may use empty alt attributes.
• Avoid any color-only status or error indicator.
• Associate form errors with fields using aria-describedby and aria-live.
• Create unique English/French page titles and descriptions.
• Add og:locale, og:locale:alternate, canonical URLs, and hreflang links.
• Define search-friendly URLs and ensure the language switcher exposes crawlable links.
• Add JSON-LD organization data only for facts explicitly confirmed by BMLG

Performance and media

• Autoplay only muted, inline, noncritical hero videos.
• Preload neither hero video by default; use appropriate poster fallbacks.
• Reuse poster images rather than loading both videos on every page.
• Pause or replace video when prefers-reduced-motion is enabled.
• Add loading="lazy" and explicit dimensions to noncritical images.
• Consider converting the 9–10 MB MP4 files to lighter WebM and lower-bitrate MP4 variants if source quality permits.
• Preload only the primary Manrope Latin subset.
• Avoid analytics or third-party scripts until providers and cookie consent requirements are confirmed.

### Full-Width Hero Video Requirements

Apply these requirements to both the Home and Who We Are hero videos:
The video must occupy 100% of the browser viewport width (100vw), extending edge-to-edge from the left to the right edge of the screen.
The video must not be constrained by a centered content container, max-width, horizontal margins, or parent padding.
The video must use width: 100%, height: 100%, and object-fit: cover.
The hero section must span the entire viewport width, with no visible gaps, borders, or whitespace on either side.
Maintain a visually balanced crop across desktop, tablet, and mobile screen sizes.
Overlay the hero headline and CTA directly over the video, ensuring sufficient contrast and readability.
Keep text content within a separate, responsive inner container so that text remains properly aligned and readable without restricting the video width.
The video must be muted, autoplay where supported, and loop continuously.
Provide a poster-image fallback and respect prefers-reduced-motion.
Prevent horizontal scrolling caused by viewport-width calculations.
Important: Full-width applies to the video background itself, not necessarily to the headline, text, or CTA content.

## 8. Contact Form

Create a professional contact form with:

- Full name.
- Email address.
- Subject or inquiry type.
- Message.

Provide client-side validation and clear success/error feedback.
There is no backend or email service configured.
Use direct email (mailto)

## 9. Development Workflow

Before implementation:

1. Inspect the existing project structure.
2. Read `about.txt`, `terms.txt`, and `policy.txt`.
3. Inspect the available images, videos, logo, and favicon.
4. Review the existing implementation before overwriting files.
5. Identify missing information or inconsistencies.

During implementation:

- Reuse existing assets and project conventions.
- Keep HTML, CSS, and JavaScript separated.
- Write clean, maintainable, reusable code.
- Avoid unnecessary dependencies.
- Do not introduce placeholder business information.

After implementation:

- Verify all navigation links.
- Verify language switching on every page.
- Test mobile and desktop layouts.
- Test contact form validation.
- Check video and image paths.
- Check browser console for errors.
- Verify accessibility basics and SEO metadata.

## 10. Definition of Done

The project is complete when:

- All four pages are implemented.
- English and French versions are functional.
- Branding is consistent across pages.
- Navigation and footer links work correctly.
- Contact form validation works.
- All provided assets are correctly integrated.
- Responsive layouts work properly.
- No invented business or legal information exists.
- No broken links or obvious console errors remain.

Deliver the complete, connected project files. Overwrite existing files when necessary, while preserving unrelated project assets.

At the end, provide a concise summary of implemented features, modified files, and any remaining configuration requirements.