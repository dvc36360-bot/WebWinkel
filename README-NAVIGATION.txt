WEBWINKEL 2.0 NAVIGATION UPDATE

Client flow: index.html -> signup.html <-> login.html -> home.html.
Client protected pages: home, orders, websites, payments, notifications, profile, settings.
Admin flow: /admin/*.html checks Supabase login AND admin_users membership; otherwise redirects to admin/login.html.
Admin landing: admin/dashboard.html (admin/index.html redirects there).
Settings is a separate gear button; Back returns to the previous page in the same area.
OneSignal App ID: 79ebffbe-5728-4b47-a902-add0c7d25714. Worker: OneSignalSDKWorker.js.
Supabase URL and publishable key are in config.js. Publishable keys are designed for browser use; never put service_role keys in this file.

IMPORTANT: Some newly added pages are navigation-ready placeholders, not finished database modules. Supabase RLS must protect all private data. Configure OneSignal's GitHub Pages worker path/scope and allowed origin in the OneSignal dashboard before expecting push delivery. Email/Edge Functions also require deployment and server-side secrets.
