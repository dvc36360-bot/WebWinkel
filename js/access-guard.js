
/* WebWinkel route protection.
   Supabase RLS remains the real data-security boundary. */

(async () => {
  const path = location.pathname;
  const isAdmin = path.includes("/admin/");
  const file = path.split("/").pop().toLowerCase();

  const publicPages = isAdmin
    ? ["login.html"]
    : ["index.html", "signup.html", "login.html"];

  if (publicPages.includes(file)) return;

  if (!window.sb) {
    console.error("Supabase client not ready");
    return;
  }

  try {
    const {
      data: { user },
      error
    } = await sb.auth.getUser();

    if (error || !user) {
      location.replace(isAdmin ? "login.html" : "login.html");
      return;
    }

    if (isAdmin) {
      const { data, error: adminError } = await sb
        .rpc("is_admin");

      if (adminError) {
        console.error("Admin verification error:", adminError);
        alert("Could not verify admin access.");
        return;
      }

      if (data !== true) {
        await sb.auth.signOut();
        location.replace("login.html");
        return;
      }
    }

    if (!isAdmin && file === "settings.html") {
      const back = document.querySelector("[data-settings-back]");

      if (back) {
        back.addEventListener("click", () => {
          const fallback = "home.html";
          const previous = sessionStorage.getItem(
            "ww-client-settings-from"
          );

          location.href =
            previous && previous !== location.href
              ? previous
              : fallback;
        });
      }
    }

  } catch (error) {
    console.error("Access guard error:", error);
  }
})();
