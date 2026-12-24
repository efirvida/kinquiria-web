(() => {
  const root = document.documentElement;
  const storageKey = "kinquiria-theme";
  const toggle = document.querySelector(".theme-toggle");
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  const storedTheme = () => {
    try {
      const value = localStorage.getItem(storageKey);
      return value === "dark" || value === "light" ? value : null;
    } catch {
      return null;
    }
  };

  const currentTheme = () => root.dataset.theme || (media.matches ? "dark" : "light");

  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem(storageKey, next);
      } catch {
        /* storage is optional */
      }
    });
  }

  const onSystemChange = (event) => {
    if (storedTheme()) return;
    root.dataset.theme = event.matches ? "dark" : "light";
  };

  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", onSystemChange);
  }

  // On a small screen the list of the help is closed until it is asked for.
  if (window.matchMedia("(max-width: 960px)").matches) document.querySelector(".side details")?.removeAttribute("open");

  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");

  if (navToggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
    };

    navToggle.addEventListener("click", () => {
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        navToggle.focus();
      }
    });
  }
})();
