# NextGen IT Hub

## Current State
Full-featured ICP/Motoko + React platform with E-Commerce, Jobs Portal, Document Hub, AI Chatbot, Zubeen Garg Tribute, and Admin Panel. Backend has true upsert logic and no auth guards on CRUD operations. Admin auth is frontend-only (username/password).

The admin panel save issue persists: data appears to reset and saves fail with "Operation failed".

## Requested Changes (Diff)

### Add
- Nothing new to add

### Modify
- `useActor.ts`: Wrap `_initializeAccessControlWithSecret` in try/catch so anonymous actor always works; only call it when adminToken is present
- `useQueries.ts`: Fix query fallback — use `sessionStorage` flag to track whether backend has ever returned data, so seed data only shows on truly fresh canister; fix mutation error messages to be descriptive
- Ensure after admin saves, query cache is invalidated and fresh data is fetched from backend

### Remove
- Unused `withSeedFallback` helper

## Implementation Plan
1. Fix `useActor.ts` — try/catch around `_initializeAccessControlWithSecret`, skip if no token
2. Fix `useQueries.ts` — sessionStorage-based seed fallback, better error messages in mutations
3. Validate build
4. Deploy
