# NextGen IT Hub — Design System

## Visual Direction
Premium e-commerce + service portal with dual theme system: **light Flipkart-style** for main commerce & jobs, **dark navy + golden** for Document Hub. Bold typography, high contrast, accessible interactive elements.

## Color Palette

### Light Theme (Primary)
| Token | Value | Purpose |
|-------|-------|---------|
| Primary | #2874F0 | Flipkart blue, CTA buttons |
| Secondary | #FB641B | Orange accents, urgency |
| Background | #F5F7FA | Neutral light surface |
| Foreground | #212121 | Dark text |

### Dark Theme (Document Hub)
| Token | Value | Purpose |
|-------|-------|---------|
| Background | #0B1F2E | Deep navy primary surface |
| Headline | #D4AF37 | Golden accents, section titles |
| Accent | #FB641B | Orange action buttons, active states |
| Card | #FFFFFF | White information containers |
| Border | #E8E8E8 | Subtle card/input edges |
| Secondary Text | #A0A0A0 | Muted text, descriptions |

## Typography
| Type | Font | Usage |
|------|------|-------|
| Display | Bricolage Grotesque | Headlines, hero text (6 weights) |
| Body | Plus Jakarta Sans | Content, labels, UI copy |
| Mono | System monospace | Code, technical details |

## Structural Zones

### Light Theme Pages (Store, Jobs, Home)
- **Header**: White bg, primary blue navigation, Flipkart-style branding
- **Content**: Light gray background, white cards with subtle shadows
- **Footer**: Dark navy with golden accents, premium brand messaging

### Document Hub (Dark Theme)
- **Header**: Dark navy with golden hero title, horizontal navigation line accent
- **Content**: Dark navy background, white card containers, scrollable category pills
- **Search**: Dark input field with white text, golden icons
- **Buttons**: Orange primary actions (Apply, Download), hover states with enhanced shadow

## Component Patterns
- **Cards**: White rounded containers with subtle borders, hover shadow elevation
- **Category Pills**: Dark navy background, orange active state, smooth transitions
- **Search Bar**: Dark input, golden text cursor, real-time filtering
- **Buttons**: Orange primary, dark secondary, consistent 4px radius
- **Modals**: Full viewport popups with hero section (golden headline), tabbed navigation

## Motion
- Smooth transitions: `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)`
- Card hover: Subtle shadow elevation, no scale
- Category pill active: Instant color swap + bold text
- Modal open: Fade-in, slide-up at 0.4s

## Elevation & Depth
| Layer | Shadow | Purpose |
|-------|--------|---------|
| Card | `0 2px 16px rgba(0,0,0,0.10)` | Standard surface |
| Card Hover | `0 8px 32px rgba(0,0,0,0.15)` | Interactive lift |
| Navigation | `0 2px 20px rgba(0,0,0,0.18)` | Header prominence |

## Spacing Rhythm
- Base unit: 4px (Tailwind default)
- Section padding: 1.5rem (6 units)
- Card gap: 1rem (4 units)
- Type leading: 1.5 (body), 1.2 (headline)

## Differentiation
**Golden accents on dark navy backdrop** — premium Government/Official aesthetic for Document Hub, distinct from light commerce UI. White cards provide data clarity. Orange action elements ensure accessibility and intent clarity.

## Anti-Patterns Avoided
- ✗ Uniform shadows everywhere
- ✗ Rainbow palettes
- ✗ Generic gray body text
- ✗ Inconsistent border radius
- ✓ Intentional theme separation per feature area
- ✓ High contrast for accessibility
- ✓ Semantic color meaning (orange = action, golden = premium/official)

## Special Services Tab
| Feature | Implementation |
|---------|-----------------|
| Hero | "Manash PC World" (golden), "Project NextGen A Digital Revolution" (secondary text) |
| Navigation | Horizontal golden gradient line below hero |
| Service Cards | White containers with icon, title (golden), description, "Apply Now" (orange), "Get Guidance" (golden outline) buttons |
| Search | Dark input with golden cursor, real-time filter across service cards |
| Detail Pages | Hero section with service title, nav tabs (New Certificate, Correction, Download), form fields, contact section |
| Theme | Reuses Document Hub dark navy (#0B1F2E), golden (#D4AF37), orange (#FB641B) palette |
| Typography | Bricolage Grotesque (headers), Plus Jakarta Sans (body) |

## Service Card Patterns
- Icon + Title (golden) + Description (secondary) + Two action buttons
- Hover: Shadow elevation, smooth transition
- Buttons: Primary orange (Apply), Secondary golden outline (Guidance)
- Grid: 1 col mobile, 2-3 cols desktop, 1.5rem gap

## Service Detail Page Layout
- Hero section: Service-specific title, subtitle, navigation tabs
- Form section: Fieldset groups, golden labels, dark inputs with focus ring
- Contact section: Dark background panel with contact info display
- All elements themed with Document Hub dark navy + golden accents
