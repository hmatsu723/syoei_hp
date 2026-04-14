(function () {
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  var side = document.querySelector(".side");
  var menuToggle = document.querySelector(".menu-toggle");
  var sideLinks = document.querySelectorAll(".side-nav a");

  function setMenuState(open) {
    if (!side || !menuToggle) return;
    side.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (menuToggle && side) {
    menuToggle.addEventListener("click", function () {
      var open = !side.classList.contains("menu-open");
      setMenuState(open);
    });

    sideLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 1100px)").matches) {
          setMenuState(false);
        }
      });
    });
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("shown");
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll(".reveal").forEach(function (el) {
      io.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("shown");
    });
  }

  var lightboxLinks = document.querySelectorAll("a[data-lightbox]");
  if (lightboxLinks.length) {
    var lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.innerHTML =
      '<figure class="lightbox-content">' +
      '<button class="lightbox-close" type="button" aria-label="拡大画像を閉じる">×</button>' +
      '<img src="" alt="" />' +
      "<figcaption></figcaption>" +
      "</figure>";
    document.body.appendChild(lightbox);

    var lightboxImg = lightbox.querySelector("img");
    var lightboxCap = lightbox.querySelector("figcaption");
    var closeButton = lightbox.querySelector(".lightbox-close");

    function closeLightbox() {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    lightboxLinks.forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        lightboxImg.src = link.getAttribute("href");
        lightboxImg.alt = link.querySelector("img") ? link.querySelector("img").alt : "";
        lightboxCap.textContent = link.getAttribute("data-caption") || "";
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      });
    });

    closeButton.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  var accordionToggles = document.querySelectorAll(".accordion-toggle");
  accordionToggles.forEach(function (toggle) {
    toggle.addEventListener("click", function () {
      var panelId = toggle.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", isOpen ? "false" : "true");
      toggle.textContent = isOpen ? "認可証画像を表示" : "認可証画像を閉じる";
      panel.hidden = isOpen;
    });
  });
})();
