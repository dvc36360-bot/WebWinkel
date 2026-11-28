# WebWinkel 2.0

This is a multi-page website with the client portal at the project root and a separate admin area.

## Structure
- `index.html` — Client Home (the former `client/home.html`). The old public landing page has been replaced.
- `orders.html` — Client packages and orders
- `settings.html` — Client settings
- `login.html` — Client login
- `signup.html` — Client sign up
- `admin/` — Separate admin pages and admin settings
- `assets/` — Logo and other assets
- `js/` — Shared JavaScript
- `config.js` — Supabase configuration

There is no `client/` folder. The client portal pages are at the root. The admin area remains separate in `admin/`.

Each HTML page contains its own CSS inside a `<style>` element. JavaScript is shared in `js/`.


## OneSignal Web Push test
- OneSignal App ID is configured: `2718f23d-0ad5-4c5e-991f-8e1ae39125ea`.
- The OneSignal v16 page SDK is included in all HTML pages.
- `OneSignalSDKWorker.js` is at the project root and configured for the GitHub Pages `/WebWinkel/` path.
- Deploy the contents of this folder to the repository root (not the enclosing ZIP folder).
- Open the deployed site over HTTPS and allow notifications when prompted. Browser support and permission settings affect delivery.

## Supabase setup before backend testing
Open `config.js` and replace both placeholders with the URL and publishable key from the current WebWinkel Supabase project. Do not put a Supabase service-role key in frontend files.

## Important test limitation
This package is a front-end test build. The Supabase database schema and Edge Functions must match the pages before order, product, and admin workflows can be considered fully tested. OneSignal initialization alone does not send transactional notifications; event-triggered sending still needs its secure server-side integration.
