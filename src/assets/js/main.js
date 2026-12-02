(function () {
  var rootPrefix = document.documentElement.getAttribute("data-root-prefix") || "";
  var menuBtn = document.getElementById("mobile-menu-toggle");
  var mobileDrawer = document.getElementById("mobile-drawer");
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", function () {
      var expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
      mobileDrawer.classList.toggle("is-open", !expanded);
    });
  }

  var searchModal = document.getElementById("search-modal");
  var searchOpenBtn = document.getElementById("search-open-btn");
  var searchCloseBtn = document.getElementById("search-close-btn");
  var searchInput = document.getElementById("site-search-input");
  var searchResults = document.getElementById("site-search-results");

  function closeSearch() {
    if (searchModal) {
      searchModal.classList.remove("is-open");
      searchModal.setAttribute("aria-hidden", "true");
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderResults(query) {
    if (!searchResults) return;
    var index = (window.__TIZINET_DATA__ && window.__TIZINET_DATA__.searchIndex) || [];
    var q = (query || "").trim().toLowerCase();
    var matches = q
      ? index.filter(function (item) {
          return (
            item.title.toLowerCase().indexOf(q) !== -1 ||
            item.summary.toLowerCase().indexOf(q) !== -1 ||
            item.category.toLowerCase().indexOf(q) !== -1
          );
        })
      : index.slice(0, 10);

    if (matches.length === 0) {
      searchResults.innerHTML =
        '<div style="padding:1rem;color:#62726a;">未找到匹配内容，请尝试其他关键词（如：性价比、IEPL、小火箭、微风网络、隐形人）。</div>';
      return;
    }

    searchResults.innerHTML = matches
      .slice(0, 12)
      .map(function (item) {
        var href = rootPrefix + item.relPath;
        return (
          '<a class="search-result-item" href="' +
          href +
          '"><strong>' +
          escapeHtml(item.title) +
          "</strong><small>" +
          escapeHtml(item.category) +
          " · " +
          escapeHtml(item.summary) +
          "</small></a>"
        );
      })
      .join("");
  }

  if (searchOpenBtn && searchModal) {
    searchOpenBtn.addEventListener("click", function () {
      searchModal.classList.add("is-open");
      searchModal.setAttribute("aria-hidden", "false");
      renderResults(searchInput ? searchInput.value : "");
      if (searchInput) searchInput.focus();
    });
  }

  if (searchCloseBtn) {
    searchCloseBtn.addEventListener("click", closeSearch);
  }

  if (searchModal) {
    searchModal.addEventListener("click", function (e) {
      if (e.target === searchModal) closeSearch();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeSearch();
      closeContact();
    }
  });

  var contactModal = document.getElementById("contact-modal");
  var contactOpenBtn = document.getElementById("contact-open-btn");
  var mobileContactBtn = document.getElementById("mobile-contact-btn");
  var contactCloseBtn = document.getElementById("contact-close-btn");

  function openContact() {
    closeSearch();
    if (mobileDrawer && menuBtn) {
      mobileDrawer.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
    if (contactModal) {
      contactModal.classList.add("is-open");
      contactModal.setAttribute("aria-hidden", "false");
    }
  }

  function closeContact() {
    if (contactModal) {
      contactModal.classList.remove("is-open");
      contactModal.setAttribute("aria-hidden", "true");
    }
  }

  if (contactOpenBtn) {
    contactOpenBtn.addEventListener("click", openContact);
  }
  if (mobileContactBtn) {
    mobileContactBtn.addEventListener("click", openContact);
  }
  if (contactCloseBtn) {
    contactCloseBtn.addEventListener("click", closeContact);
  }
  if (contactModal) {
    contactModal.addEventListener("click", function (e) {
      if (e.target === contactModal) closeContact();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderResults(searchInput.value);
    });
  }

  // Homepage brand filter tabs (supports multi-tag data-brand-tags)
  var brandTabBtns = document.querySelectorAll("[data-brand-filter]");
  if (brandTabBtns.length > 0) {
    var brandCards = document.querySelectorAll("[data-brand-tags]");
    brandTabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tag = btn.getAttribute("data-brand-filter");
        brandTabBtns.forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");
        brandCards.forEach(function (card) {
          var tags = (card.getAttribute("data-brand-tags") || "").split(",");
          card.style.display = tag === "all" || tags.indexOf(tag) !== -1 ? "" : "none";
        });
      });
    });
  }

  // Blog / Guides category + keyword combined filter
  var filterBtns = document.querySelectorAll("[data-filter-btn]");
  var hubSearchInput = document.getElementById("hub-filter-input");
  var currentCat = "all";

  function applyHubFilter() {
    var q = hubSearchInput ? hubSearchInput.value.trim().toLowerCase() : "";
    var filterCards = document.querySelectorAll("[data-filter-card]");
    filterCards.forEach(function (card) {
      var cardCat = card.getAttribute("data-filter-card");
      var text = (card.textContent || "").toLowerCase();
      var matchCat = currentCat === "all" || cardCat === currentCat;
      var matchQuery = !q || text.indexOf(q) !== -1;
      card.style.display = matchCat && matchQuery ? "" : "none";
    });
  }

  if (filterBtns.length > 0) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentCat = btn.getAttribute("data-filter-btn") || "all";
        filterBtns.forEach(function (b) {
          b.classList.remove("btn-primary", "is-active");
          b.classList.add("btn-outline");
        });
        btn.classList.remove("btn-outline");
        btn.classList.add("btn-primary", "is-active");
        applyHubFilter();
      });
    });
  }

  if (hubSearchInput) {
    hubSearchInput.addEventListener("input", applyHubFilter);
  }

  // Click-to-copy coupon code pills
  var couponBtns = document.querySelectorAll("[data-copy-code]");
  couponBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var code = btn.getAttribute("data-copy-code");
      if (!code) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(function () {
          var orig = btn.textContent;
          btn.textContent = "已复制: " + code;
          setTimeout(function () {
            btn.textContent = orig;
          }, 1600);
        });
      }
    });
  });
})();
