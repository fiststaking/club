/* 返回主页按钮
 * 仅在「作为子目录站点部署」时显示（例如 https://…/club/slg/），
 * 独立预览（站点根路径，如 http://localhost:8080/）时隐藏，避免指向自身首页造成误导。
 *
 * 判定方式：取当前路径的目录部分。
 *   /slg/            -> /slg/   （显示）
 *   /slg/stake.html  -> /slg/   （显示）
 *   /stake.html      -> /       （隐藏）
 * 不依赖脚本时按钮保持 hidden，不会误显示。
 */
(function () {
  "use strict";
  var el = document.getElementById("back-home");
  if (!el) return;
  var dir = location.pathname.replace(/[^/]*$/, "");
  var nested = dir !== "" && dir !== "/";
  if (nested) {
    el.hidden = false;
    el.removeAttribute("hidden");
  } else {
    el.hidden = true;
    el.setAttribute("hidden", "");
  }
})();
