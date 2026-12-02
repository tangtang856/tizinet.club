(function () {
  var container = document.getElementById("compare-app");
  if (!container || !window.__TIZINET_DATA__) return;

  var rootPrefix = document.documentElement.getAttribute("data-root-prefix") || "";
  var airports = window.__TIZINET_DATA__.airports || [];
  var selectEl = document.getElementById("compare-add-select");
  var addBtn = document.getElementById("compare-add-btn");
  var resetBtn = document.getElementById("compare-reset-btn");
  var chipsEl = document.getElementById("compare-chips");
  var tableHost = document.getElementById("compare-table-host");

  function parseInitialSlugs() {
    var params = new URLSearchParams(window.location.search);
    var raw = params.get("brands");
    if (raw) {
      var list = raw.split(",").filter(function (s) {
        return airports.some(function (a) { return a.slug === s; });
      });
      if (list.length > 0) return list.slice(0, 4);
    }
    return airports.slice(0, 3).map(function (a) { return a.slug; });
  }

  var selectedSlugs = parseInitialSlugs();

  function esc(str) {
    return String(str == null ? "尚未核实" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function statusBadge(status) {
    if (status === "tested") return '<span class="badge badge-green">已实测</span>';
    if (status === "official-data") return '<span class="badge badge-blue">公开/官方参考</span>';
    return '<span class="badge badge-warn">尚未核实</span>';
  }

  function render() {
    if (selectEl) {
      selectEl.innerHTML =
        '<option value="">选择要添加对比的品牌...</option>' +
        airports
          .filter(function (a) { return selectedSlugs.indexOf(a.slug) === -1; })
          .map(function (a) {
            return '<option value="' + esc(a.slug) + '">' + esc(a.name) + "</option>";
          })
          .join("");
    }

    if (chipsEl) {
      chipsEl.innerHTML = selectedSlugs
        .map(function (slug) {
          var item = airports.find(function (a) { return a.slug === slug; });
          if (!item) return "";
          return (
            '<span class="compare-chip">' +
            esc(item.name) +
            ' <button type="button" data-remove-slug="' +
            esc(slug) +
            '" aria-label="移除 ' +
            esc(item.name) +
            '">×</button></span>'
          );
        })
        .join("");

      var removeBtns = chipsEl.querySelectorAll("[data-remove-slug]");
      removeBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var target = btn.getAttribute("data-remove-slug");
          selectedSlugs = selectedSlugs.filter(function (s) { return s !== target; });
          render();
        });
      });
    }

    var chosen = selectedSlugs
      .map(function (s) { return airports.find(function (a) { return a.slug === s; }); })
      .filter(Boolean);

    if (chosen.length < 2) {
      tableHost.innerHTML =
        '<div class="callout callout-warn"><div class="callout-title">至少需要选择 2 家机场进行横向对比</div>请从上方下拉框添加候选品牌（当前已选 ' +
        chosen.length +
        " 家，最多支持 4 家）。</div>";
      return;
    }

    var rows = [
      {
        label: "核验状态",
        fn: function (a) { return statusBadge(a.testStatus) + "<br><small>核验日期：" + esc(a.lastVerified || "尚未核实") + "</small>"; }
      },
      {
        label: "起步价格",
        fn: function (a) { return esc(a.startingPriceDisplay || "尚未核实"); }
      },
      {
        label: "主力套餐与流量",
        fn: function (a) { return esc(a.representativePlanDisplay || "尚未核实"); }
      },
      {
        label: "每 GB 成本（按可核验规则折算）",
        fn: function (a) { return esc(a.perGbDisplay || "尚未核实"); }
      },
      {
        label: "节点地区",
        fn: function (a) { return esc((a.regions || []).join("、") || "尚未核实"); }
      },
      {
        label: "支持协议",
        fn: function (a) { return esc((a.protocols || []).join(" / ") || "尚未核实"); }
      },
      {
        label: "设备限制",
        fn: function (a) { return esc(a.deviceLimit || "尚未核实"); }
      },
      {
        label: "AI 工具支持（公开说明）",
        fn: function (a) { return esc((a.aiSupport || []).join("、") || "尚未核实"); }
      },
      {
        label: "流媒体支持（公开说明）",
        fn: function (a) { return esc((a.streamingSupport || []).join("、") || "尚未核实"); }
      },
      {
        label: "主要优点",
        fn: function (a) {
          return "<ul class='bullet-list'>" + (a.advantages || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
        }
      },
      {
        label: "注意事项 / 缺点",
        fn: function (a) {
          return "<ul class='bullet-list'>" + (a.disadvantages || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
        }
      },
      {
        label: "优惠码",
        fn: function (a) { return a.couponCode ? "<code>" + esc(a.couponCode) + "</code>" : "暂无公开优惠码"; }
      },
      {
        label: "资料、评测与直达入口",
        fn: function (a) {
          var links = '<a class="btn btn-outline btn-sm" href="' + rootPrefix + "airport/" + esc(a.slug) + '/index.html">品牌资料</a>';
          if (a.hasReview) {
            links += ' <a class="btn btn-outline btn-sm" href="' + rootPrefix + "review/" + esc(a.slug) + '/index.html">独立评测</a>';
          }
          if (a.affiliateUrl) {
            links += ' <a class="btn btn-primary btn-sm" href="' + esc(a.affiliateUrl) + '" target="_blank" rel="nofollow sponsored noopener noreferrer">直达官网</a>';
          }
          return links;
        }
      }
    ];

    var thead =
      "<thead><tr><th>对比维度</th>" +
      chosen.map(function (a) { return "<th>" + esc(a.name) + "</th>"; }).join("") +
      "</tr></thead>";

    var tbody =
      "<tbody>" +
      rows
        .map(function (row) {
          return (
            "<tr><th>" +
            esc(row.label) +
            "</th>" +
            chosen.map(function (a) { return "<td>" + row.fn(a) + "</td>"; }).join("") +
            "</tr>"
          );
        })
        .join("") +
      "</tbody>";

    tableHost.innerHTML = '<div class="table-wrap"><table>' + thead + tbody + "</table></div>";
  }

  if (addBtn && selectEl) {
    addBtn.addEventListener("click", function () {
      var val = selectEl.value;
      if (!val || selectedSlugs.length >= 4 || selectedSlugs.indexOf(val) !== -1) return;
      selectedSlugs.push(val);
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      selectedSlugs = airports.slice(0, 3).map(function (a) { return a.slug; });
      render();
    });
  }

  render();
})();
