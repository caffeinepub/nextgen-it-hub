# NextGen IT Hub — Version 13

## Current State
- Full e-commerce store with cart and multi-step checkout (CartPanel.tsx)
- Jobs portal with sector tabs (all/government/private) and job detail popups
- All pages (Store, Jobs, Documents, Services, Contact, Zubeen Garg) open in new tabs
- Admin panel with full CRUD, orders management, site/theme/footer/auth certs settings
- Each page has Header + Footer with premium golden footer design
- Orders stored in localStorage, app settings stored in localStorage
- No promo code functionality exists yet
- Jobs page (/jobs) has sector filter tabs but NO navigation bar at top (no sub-navigation)
- No NextGen IT Hub banner/poster strip below header on any page

## Requested Changes (Diff)

### Add
1. **Promo Code system** — In CartPanel checkout step, add promo code input field with Apply button. User enters code, gets discount applied. Admin can manage promo codes (code, discount %, active/inactive) in Admin Panel under a new "Promo Codes" tab.
2. **Jobs page sub-navigation** — On the /jobs page, add a highlighted navigation bar directly below the header with quick links: All Jobs | Government | Private Sector | Latest | Urgent Openings — styled like tabs with teal highlight.
3. **NextGen IT Hub banner strip** — A visually prominent banner/poster strip that appears below the main header on every page (Store, Jobs, Documents, Services, Contact, Home). Shows NextGen IT Hub branding, tagline, and a promotional message. Use golden gradient styling consistent with the brand. This should appear just below the fixed header (after the 16px top padding), as a non-sticky announcement bar.

### Modify
- CartPanel checkout: integrate promo code logic — show discount line in order summary when a valid promo is applied, update grand total accordingly.
- Admin Panel: add "Promo Codes" tab with CRUD for promo codes.
- All page wrappers (StorePage, JobsPage, DocumentsPage, ServicesPage, ContactPage, MainApp): add NextGenBanner component below Header.
- Jobs page (/jobs): add JobsNavBar component above the JobsSection.

### Remove
- Nothing removed — all existing functionality preserved.

## Implementation Plan
1. Add promo code storage to `localData.ts` (PromoCode type, localStorage CRUD functions).
2. Add promo code hooks to `useQueries.ts` (useGetAllPromoCodes, useSavePromoCode, useDeletePromoCode, useValidatePromoCode).
3. Create `NextGenBanner` component — a sticky/fixed announcement strip below header with golden gradient, "NextGen IT Hub" branding, and rotating promotional messages.
4. Update `CartPanel.tsx` — add promo code input/apply in checkout step, show discount in order summary.
5. Add "Promo Codes" tab in `AdminPanel.tsx` with CRUD UI.
6. Update `App.tsx` — add NextGenBanner in every page wrapper (StorePage, JobsPage, DocumentsPage, ServicesPage, ContactPage, MainApp) and add JobsSubNav to JobsPage.
7. Add Jobs sub-navigation bar in `JobsSection.tsx` or as a wrapper in the jobs page — with All Jobs, Government, Private Sector tabs highlighted.
