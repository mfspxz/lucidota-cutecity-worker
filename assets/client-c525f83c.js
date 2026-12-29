/* Cute City — rebuilt client script (2026-11-23).
   The original vinext/RSC hydration bundle is unrecoverable. This vanilla
   script restores the interactions the public pages actually need:
   mobile nav, the /city district filter, aria-current marking, and the
   City Mail newsletter form — using the exact POST /api/newsletter
   contract recovered from the compiled client chunk
   (ssr/assets/city-experience: {email, consent, company, source, t}). */

(function () {
  "use strict";

  /* aria-current on the nav link for this page */
  var path = window.location.pathname.replace(/\/+$/, "") || "/";
  document.querySelectorAll(".site-nav a, .footer-inner nav a").forEach(function (a) {
    var href = a.getAttribute("href");
    if (!href) return;
    var target = href.replace(/\/+$/, "") || "/";
    if (target === path || (target !== "/" && path.indexOf(target + "/") === 0)) {
      a.setAttribute("aria-current", "page");
    }
  });

  /* mobile nav toggle */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* /city district filter */
  var filterRow = document.querySelector(".filter-row");
  if (filterRow) {
    var buttons = filterRow.querySelectorAll("button[data-filter]");
    var cards = document.querySelectorAll("[data-state]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var want = btn.getAttribute("data-filter");
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        btn.setAttribute("aria-pressed", "true");
        cards.forEach(function (card) {
          var show = want === "all" || card.getAttribute("data-state") === want;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  /* homepage scene hotspots — boots zoom + field journal dialogs.
     Native <dialog>: Escape closes, focus returns to the hotspot button.
     (Restored 2026-11-23 from the recovered SSR scene markup; the original
     city-experience bundle that wired these buttons is unrecoverable.) */
  document.querySelectorAll("[data-scene-dialog]").forEach(function (btn) {
    var dlg = document.getElementById(btn.getAttribute("data-scene-dialog"));
    if (!dlg) return;
    btn.addEventListener("click", function () {
      if (typeof dlg.showModal === "function") dlg.showModal();
      else dlg.setAttribute("open", "");
    });
  });
  document.querySelectorAll(".scene-dialog").forEach(function (dlg) {
    dlg.querySelectorAll("[data-scene-close]").forEach(function (btn) {
      btn.addEventListener("click", function () { dlg.close(); });
    });
    dlg.addEventListener("click", function (event) {
      if (event.target === dlg) dlg.close();
    });
  });

  /* OG journal window tabs + release picker (restored 2026-11-24 with
     the OG Noter window: ENTRY / DOWNLOADS / SOURCE panels; the release
     states mirror the OG bundle's default release ledger). */
  var journalDialog = document.getElementById("journal-dialog");
  if (journalDialog) {
    var jwReleases = {
      "android": ["Android · APK", "PACKAGING"],
      "linux-x64": ["Linux · x86_64", "PACKAGING"],
      "linux-arm64": ["Linux · ARM64", "PLANNED"],
      "windows": ["Windows · EXE", "PLANNED"],
      "macos": ["macOS · universal", "PLANNED"],
      "ios": ["iOS", "EXPLORING"]
    };
    journalDialog.querySelectorAll("[data-jw-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-jw-tab");
        journalDialog.querySelectorAll("[data-jw-panel]").forEach(function (panel) {
          panel.hidden = panel.getAttribute("data-jw-panel") !== target;
        });
        journalDialog.querySelectorAll(".jw-tabs [data-jw-tab]").forEach(function (tab) {
          tab.classList.toggle("active", tab.getAttribute("data-jw-tab") === target);
        });
      });
    });
    var jwSelect = journalDialog.querySelector("[data-jw-release]");
    if (jwSelect) {
      jwSelect.addEventListener("change", function () {
        var row = jwReleases[jwSelect.value];
        if (!row) return;
        journalDialog.querySelector("[data-jw-platform]").textContent = row[0];
        journalDialog.querySelector("[data-jw-status]").textContent = row[1];
      });
    }
  }

  /* OG Miss Information Boots window (restored 2026-11-24, CC-25):
     the boot-menu plates and the civic tabs both switch the Boot
     Office panels; the City Mail signup keeps the OG consent-gated
     submit and form-note states on the same POST /api/newsletter
     contract as the page form. */
  var bootsDialog = document.getElementById("boots-dialog");
  if (bootsDialog) {
    var bwOpenedAt = Date.now();
    bootsDialog.querySelectorAll("[data-bw-page]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-bw-page");
        bootsDialog.querySelectorAll("[data-bw-panel]").forEach(function (panel) {
          panel.hidden = panel.getAttribute("data-bw-panel") !== target;
        });
        bootsDialog.querySelectorAll("[data-bw-page]").forEach(function (tab) {
          tab.classList.toggle("active", tab.getAttribute("data-bw-page") === target);
        });
      });
    });
    var bwForm = document.getElementById("boots-signup-form");
    if (bwForm) {
      var bwEmail = bwForm.querySelector('input[name="email"]');
      var bwConsent = bwForm.querySelector('input[name="consent"]');
      var bwCompany = bwForm.querySelector('input[name="company"]');
      var bwSubmit = bwForm.querySelector('button[type="submit"]');
      var bwNote = bwForm.querySelector(".form-note");
      var bwIdleNote = "One address. A consent timestamp. Nothing clever hidden underneath.";
      var bwSyncSubmit = function () {
        bwSubmit.disabled = !bwConsent.checked;
      };
      bwConsent.addEventListener("change", bwSyncSubmit);
      bwSyncSubmit();
      bwForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var email = bwEmail.value.trim();
        if (!email || !bwConsent.checked) {
          bwNote.textContent = bwIdleNote;
          bwNote.className = "form-note error";
          if (!email) bwNote.textContent = "The boot office needs an address first.";
          return;
        }
        bwSubmit.disabled = true;
        bwSubmit.textContent = "STAMPING…";
        bwNote.textContent = "";
        bwNote.className = "form-note";
        fetch("/api/newsletter", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            email: email,
            consent: bwConsent.checked,
            company: bwCompany ? bwCompany.value : "",
            source: "miss-information-boots",
            t: Date.now() - bwOpenedAt
          })
        }).then(function (res) {
          if (!res.ok) throw new Error("rejected");
          bwNote.textContent = "Address received. The fog now knows where to write.";
          bwNote.className = "form-note saved";
          bwForm.reset();
          bwSubmit.textContent = "ENTER CITY MAIL →";
          bwSyncSubmit();
        }).catch(function () {
          bwNote.textContent = "The boot office jammed. Please try again in a moment.";
          bwNote.className = "form-note error";
          bwSubmit.textContent = "ENTER CITY MAIL →";
          bwSyncSubmit();
        });
      });
    }
  }

  /* first-timers welcome popup (CC-24, 2026-11-23) — homepage only.
     One time per visitor: shows only when the localStorage flag is
     absent, and sets the flag on first show AND again on dismiss
     (one-time means one-time). Click anywhere, Escape, or the close
     button dismisses it — it is a statement, not a trap. The markup
     ships hidden, so returning visitors, crawlers and no-JS clients
     are never blocked by it. */
  var welcome = document.getElementById("welcome-popup");
  if (welcome) {
    var WELCOME_KEY = "cc-welcome-seen";
    var welcomeSeen = false;
    try { welcomeSeen = window.localStorage.getItem(WELCOME_KEY) === "1"; } catch (err) { welcomeSeen = false; }
    if (!welcomeSeen) {
      var markWelcomeSeen = function () {
        try { window.localStorage.setItem(WELCOME_KEY, "1"); } catch (err) { /* storage unavailable: this page view only */ }
      };
      markWelcomeSeen();
      welcome.hidden = false;
      document.body.classList.add("welcome-open");
      var welcomeClose = welcome.querySelector("[data-welcome-close]");
      if (welcomeClose) welcomeClose.focus();
      var dismissWelcome = function () {
        markWelcomeSeen();
        welcome.hidden = true;
        document.body.classList.remove("welcome-open");
        document.removeEventListener("keydown", welcomeKeys);
      };
      var welcomeKeys = function (event) {
        if (event.key === "Escape" || event.key === "Esc") dismissWelcome();
      };
      document.addEventListener("keydown", welcomeKeys);
      welcome.addEventListener("click", dismissWelcome);
    }
  }

  /* City Mail newsletter form — same contract as the lost client chunk */
  var form = document.getElementById("newsletter-form");
  if (form) {
    var openedAt = Date.now();
    var status = form.querySelector(".form-status");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = form.querySelector('input[name="email"]').value.trim();
      var consent = form.querySelector('input[name="consent"]').checked;
      var companyEl = form.querySelector('input[name="company"]');
      var company = companyEl ? companyEl.value : "";
      if (!email || !consent) {
        status.textContent = "Add your email and tick the consent box — Boots needs both.";
        return;
      }
      status.textContent = "Filing it…";
      fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email: email,
          consent: consent,
          company: company,
          source: "miss-information-boots",
          t: Date.now() - openedAt
        })
      }).then(function (res) {
        if (!res.ok) throw new Error("rejected");
        status.textContent = "Filed. Miss Information Boots has your address — and nothing else.";
        form.reset();
      }).catch(function () {
        status.textContent = "The mail desk refused that one. Check the address and try again.";
      });
    });
  }
})();
