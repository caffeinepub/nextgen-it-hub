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

## Bill Payment Hub — PhonePe-Style Design

### Visual Direction
Immersive FinTech experience with vibrant purple-to-blue gradient primary accent. Dark navy deep background (#0a0e27) with premium interaction chrome. Bilingual UI (English/हिंदी), promo codes + cashback badges on every transaction.

### Bill Payment Color Palette
| Token | Value | Purpose |
|-------|-------|---------|
| Background | #0a0e27 | Deep dark base |
| Surface | #151b3a | Card/section background |
| Foreground | #ffffff | Primary text |
| Secondary Text | #b0b8d4 | Muted labels |
| Primary Gradient | #5f259f → #003087 | Purple-to-blue, button gradient |
| Accent | #00d4ff | Cyan highlights, active state |
| Success | #10b981 | Payment success, checkmark |
| Cashback | #f97316 | Promo badge, urgency |
| Border | #2a3250 | Card/input edges |
| Input Bg | #0f1428 | Form field background |

### Bill Payment Components
| Component | Style |
|-----------|-------|
| Window Chrome | Close, Minimize, Resize buttons; gradient title; surface header |
| Navigation Tabs | Utility Bills \| Recharge; active gradient + cyan underline |
| Service Cards | Mobile Recharge, DTH, WiFi, Electricity; icon + label; hover border glow |
| Provider Cards | Carrier logos (Jio, Airtel, Vi, BSNL); selectable state with gradient border |
| Plan Cards | Amount (cyan), description, data/validity/talktime badges; selected = gradient fill |
| Dropdown | Dark input, cyan focus ring, placeholder secondary text |
| Wallet | Large balance display, Add Money button, transaction list |
| Success Screen | Checkmark (green), receipt details, transaction ID, close button |
| Buttons | Primary = gradient purple-to-blue, Secondary = outlined cyan |
| Bilingual | Toggle between English / हिंदी in top-right corner |
| Cashback Badge | Orange (#f97316) in top-right of plan cards, "₹50 Cashback" |

### Motion
- Tab switch: 0.2s fade + slide-up
- Card hover: Shadow elevation, border color transition to cyan
- Button click: Gradient brightness increase, shadow expansion
- Modal open/close: Smooth fade, window chrome animation

### Layout Flow
**Profile Registration** → Name, Address, Mobile, Email (admin-verified credentials) → **Wallet Screen** → Balance, Add Money (UPI app direct link), Transaction history → **Service Selection** → Choose between Utility Bills / Recharge tab → **Provider Selection** → Select telecom/DTH/utility provider with logos → **Circle/Region Selection** → Dropdown select → **Plan Selection** → Browse data/validity options with cashback badges → **Payment** → Confirm, choose payment method (Wallet / Demo) → **Receipt** → Success screen with transaction details, option to share

### Structural Zones
- **Header**: Dark surface with gradient title, language toggle, close button
- **Tab Navigation**: Horizontal tabs (Utility Bills | Recharge) with active gradient highlight
- **Content Area**: Dark background, white/surface-colored cards, smooth scrolling
- **Footer**: Action buttons (Confirm, Cancel) with gradient primary action

### Responsive Behavior
- Mobile: Full-screen modal, single column plan grid, large touch targets
- Tablet: Side-by-side provider + plan selection
- Desktop: Resizable floating window, multi-column plan grid, compact provider carousel

### Differentiation
PhonePe-inspired gradient immersion creates distinctive FinTech aesthetic distinct from Flipkart commerce UI. Cyan accents + purple-blue gradient vs. Flipkart's flat blue. Dark deep background conveys premium, secure financial context. Bilingual support + promo badges on every transaction reinforce user value proposition.

## Zubeen Garg Tribute — iOS/Apple Music Style

### Visual Direction
Premium Apple Music-inspired tribute with glassmorphic popups, box-view square album art (0px radius), light red accent navigation, golden dividers. Dark navy base, smooth micro-interactions, admin-editable hero.

### Zubeen Color Palette
| Token | Value | Purpose |
|-------|-------|---------|
| Background | #0B1F2E | Deep navy primary surface |
| Accent Red | #FF6B6B | Active tab underlines, action buttons |
| Golden | #D4AF37 | Dividers, labels, premium accents |
| Text | #FFFFFF | Primary text, song titles |
| Text Muted | #B0B0B0 | Subtitles, metadata |

### Zubeen Typography
| Type | Font | Usage |
|------|------|-------|
| Hero Title | Bricolage Grotesque Bold | Main heading (admin-editable) |
| Song Title | Plus Jakarta Sans Bold | Card overlays, 18-20px |
| Lyrics | Fraunces (Serif) | Assamese lyrics popup, 28-32px |
| Metadata | Plus Jakarta Sans Regular | Duration, artist info, 14-16px |

### Zubeen Components
| Component | Style |
|-----------|-------|
| Song Card | Box-view 1:1 square, 0px radius, golden border, gradient overlay, hover lift |
| Nav Tab | Light red underline on active, muted gray default, golden bottom border |
| Like Button | Circular, light red outline → filled on like |
| Comment | White text, golden author, left golden border |
| Action Button | Light red solid (#FF6B6B), white text |
| Popup | Glassmorphic overlay, backdrop blur 16px, golden border |

### Zubeen Motion
- Tab switch: 0.2s fade, light red underline slide
- Card hover: Shadow elevation
- Like: Scale +10%, 0.3s
- Popup open: Fade-in + slide-up, 0.4s

### Zubeen Responsive
- Mobile: 1-2 col grid, large touch targets
- Tablet: 2-3 col grid
- Desktop: 3-4 col, resizable popups

### Zubeen Differentiation
Light red + golden on dark navy ≠ main Flipkart blue or Documents orange. Box-view squares (0px) vs. rounded cards. Fraunces serif for Assamese cultural distinctiveness. Glassmorphism creates iOS-premium isolation.
