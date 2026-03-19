# Waitlist Migration Report

Date: 2026-03-19
Project: EduAI
Method: Prepared from the current project workspace state.

## 1. Context

1. Waitlist implementation is newly created.
2. The flow was initially attempted in Next.js route handlers.
3. Due to failure in the Next.js path, the submission flow was shifted to Supabase Edge Function.
4. This report reflects that transition and the resulting code state.

## 2. Workspace File Snapshot

1. `lib/supabase.js` removed.
2. `tsconfig.json` updated.
3. `package-lock.json` updated.
4. `.vscode/extensions.json` added.
5. `.vscode/settings.json` added.
6. `app/api/waitlist/route.ts` added.
7. `app/waitlist/page.js` added.
8. `components/waitlist/WaitlistSection.jsx` added.
9. `db-migrations/create-waitlist-table.sql` added.
10. `lib/supabase.ts` added.
11. `supabase/.gitignore` added.
12. `supabase/config.toml` added.
13. `supabase/functions/join-waitlist/.npmrc` added.
14. `supabase/functions/join-waitlist/deno.json` added.
15. `supabase/functions/join-waitlist/index.ts` added.
16. `reports/waitlist-migration-report-2026-03-19.md` added.

## 3. Migration Timeline (What Happened)

1. Waitlist feature scaffolding was created from scratch:
   - page, component, DB migration, and API route.
2. Next.js API route path exists in repository:
   - `app/api/waitlist/route.ts`
3. Submission was moved to Supabase Edge Function:
   - `supabase/functions/join-waitlist/index.ts`
4. Frontend now calls Edge Function endpoint directly:
   - in `components/waitlist/WaitlistSection.jsx`
5. Edge auth/cors/invocation issues were fixed during migration.
6. Referral branch was made resilient so referral counter failures do not block signup.

## 4. Current Architecture

1. Active submit path:
   - UI -> `${SUPABASE_CONFIG.URL}/functions/v1/join-waitlist`
2. Edge Function auth mode:
   - `verify_jwt = false` in `supabase/config.toml`
3. Legacy/alternate server path still present but not primary:
   - `app/api/waitlist/route.ts`
4. Next build compatibility fix in place:
   - `tsconfig.json` excludes `supabase/functions/**/*`

## 5. Implemented Edge Function Behavior

In `supabase/functions/join-waitlist/index.ts`:
1. Handles OPTIONS and POST with CORS headers for browser requests.
2. Validates JSON body, required fields, and email format.
3. Normalizes email and supports duplicate-email idempotency.
4. Supports referral code validation.
5. Generates unique referral code for new users.
6. Computes and returns waitlist position.
7. Uses best-effort referral count increment to avoid blocking signup.

## 6. UI State After Migration

In `components/waitlist/WaitlistSection.jsx`:
1. Uses Supabase publishable key with `apikey` header.
2. Sends payload `{ name, email, referredBy }` to Edge Function.
3. Shows success state with referral code and position.
4. Restyled to match home page tone (warm light gradient and slate/orange palette).

## 7. Non-Waitlist Supporting Changes

1. `lib/supabase.js` removed.
2. `lib/supabase.ts` introduced as typed config source.
3. `package-lock.json` updated from dependency/tooling operations.
4. VS Code Deno settings added for Edge Function development.

## 8. Status

1. Migration goal achieved: waitlist submit path now runs through Supabase Edge Function.
2. Next.js API implementation remains in tree as a leftover path and can be removed later if no longer needed.
3. Current workspace state is consistent with the migration objective.

## 9. Optional Cleanup

1. Remove `app/api/waitlist/route.ts` if fully deprecated.
2. Keep only one waitlist backend path to avoid drift.
3. Add integration tests for new signup, duplicate signup, and referral signup.
