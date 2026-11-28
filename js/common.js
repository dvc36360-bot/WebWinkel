
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

const money = n =>
  new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR"
  }).format(Number(n || 0));

const msg = (el, text, bad = false) => {
  if (el) {
    el.textContent = text;
    el.className = "notice " + (bad ? "error" : "success");
  }
};

const getUser = async () => {
  if (!window.sb) {
    throw new Error("Supabase is nie ingestel nie. Kontroleer config.js.");
  }

  const { data, error } = await sb.auth.getUser();

  if (error) throw error;

  return data.user;
};

const requireUser = async (admin = false) => {
  let user;

  try {
    user = await getUser();
  } catch (error) {
    console.error("Login error:", error);
    msg($("#notice"), error.message, true);
    return null;
  }

  if (!user) {
    location.href = "login.html";
    return null;
  }

  if (admin) {
    const { data, error } = await sb.rpc("is_admin");

    alert(
      "ADMIN DIAGNOSTIEK\n\n" +
      "UID: " + user.id + "\n" +
      "E-pos: " + user.email + "\n" +
      "is_admin(): " + data + "\n" +
      "Error: " + (error?.message || "Geen fout")
    );

    if (error) {
      console.error("Admin error:", error);
      msg($("#notice"), error.message, true);
      return null;
    }

    if (data !== true) {
      msg($("#notice"), "Admin-toegang is nie bevestig nie.", true);
      return null;
    }
  }

  return user;
};

const signOut = async () => {
  if (window.sb) {
    await sb.auth.signOut();
  }

  location.href = "login.html";
};

const applyTheme = async () => {
  const saved = localStorage.getItem("ww-theme") || "light";

  document.documentElement.dataset.theme = saved;

  $$("[data-theme-toggle]").forEach(button => {
    button.addEventListener("click", () => {
      const next =
        document.documentElement.dataset.theme === "dark"
          ? "light"
          : "dark";

      document.documentElement.dataset.theme = next;
      localStorage.setItem("ww-theme", next);
    });
  });
};

document.addEventListener("DOMContentLoaded", applyTheme);

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-menu-toggle]").forEach(button => {
    button.addEventListener("click", () => {
      const menu = button.parentElement.querySelector("[data-menu]");

      if (!menu) return;

      const open = menu.classList.toggle("open");

      button.setAttribute("aria-expanded", String(open));

      button.innerHTML = "<span></span><span></span><span></span>";
    });
  });
});
