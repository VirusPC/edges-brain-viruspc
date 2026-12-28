/**
 * 先写再看：默写框 + 揭示参考答案。草稿存在本浏览器 localStorage，不上传。
 * 用法：<div class="recall" data-key="唯一键"><div class="prompt">题目</div><div class="answer">参考答案 HTML</div></div>
 */
(function () {
  document.querySelectorAll(".recall[data-key]").forEach(function (el) {
    var key = "hri:" + el.getAttribute("data-key");
    var ta = document.createElement("textarea");
    ta.placeholder = "先凭记忆写，再点「对照参考」。";
    ta.value = localStorage.getItem(key) || "";
    ta.addEventListener("input", function () { localStorage.setItem(key, ta.value); });
    var btn = document.createElement("button");
    btn.type = "button"; btn.textContent = "对照参考";
    btn.addEventListener("click", function () { el.classList.toggle("revealed"); btn.textContent = el.classList.contains("revealed") ? "收起参考" : "对照参考"; });
    var ans = el.querySelector(".answer");
    el.insertBefore(ta, ans); el.insertBefore(btn, ans);
  });
})();
