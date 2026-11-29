/* TrueSquare Digital: where did a buyer of the written review come from?
   No cookies, no outside service, nothing sent anywhere while browsing.
   The page keeps a short label in this tab only (sessionStorage; it is gone
   when the tab closes): the kind of place the visitor arrived from and the
   pages of ours they opened. If they press the buy button, the label rides
   along to Stripe as client_reference_id, so each order shows its source.
   Example label: threads_check_check-review */
(function () {
  try {
    var KEY = "tsq_src";
    var store = window.sessionStorage;
    var path = location.pathname;
    var page = path === "/" ? "home"
      : path.indexOf("/check") === 0 ? "check"
      : path.indexOf("/review/sample") === 0 ? "sample"
      : path.indexOf("/review") === 0 ? "review"
      : path.indexOf("/tt") === 0 ? "tt"
      : path.indexOf("/yt") === 0 ? "yt"
      : path.indexOf("/ig") === 0 ? "ig"
      : "other";
    var data = null;
    try { data = JSON.parse(store.getItem(KEY) || "null"); } catch (e) { data = null; }
    if (!data || !data.s) {
      var ref = document.referrer || "";
      var ua = navigator.userAgent || "";
      var from = (new URLSearchParams(location.search).get("from") || "")
        .toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 20);
      var src;
      if (from) src = from;
      else if (/threads\.(net|com)/i.test(ref) || /Barcelona/i.test(ua)) src = "threads";
      else if (/instagram\.com/i.test(ref) || /Instagram/i.test(ua)) src = "ig";
      else if (/youtube\.com|youtu\.be/i.test(ref)) src = "youtube";
      else if (/tiktok\.com/i.test(ref) || /musical_ly|TikTok|Bytedance/i.test(ua)) src = "tiktok";
      else if (/google\.|bing\.|duckduckgo\./i.test(ref)) src = "search";
      else if (!ref || ref.indexOf(location.host) > -1) src = "direct";
      else src = "other";
      // our own profile-link pages say where the visitor came from
      if ((src === "direct" || src === "other") && page === "tt") src = "tiktok";
      if ((src === "direct" || src === "other") && page === "yt") src = "youtube";
      if ((src === "direct" || src === "other") && page === "ig") src = "ig";
      data = { s: src, l: page, v: [] };
    }
    if (data.v.indexOf(page) < 0 && data.v.length < 6) data.v.push(page);
    store.setItem(KEY, JSON.stringify(data));
    var buy = document.getElementById("buy-link");
    if (buy && /^https:\/\/buy\.stripe\.com\//.test(buy.href)) {
      var label = (data.s + "_" + data.l + "_" + data.v.join("-"))
        .replace(/[^A-Za-z0-9_-]/g, "").slice(0, 80);
      buy.href = buy.href.split("?")[0] + "?client_reference_id=" + label;
    }
  } catch (e) { /* private mode or storage blocked: the buy link stays as it is */ }
})();
