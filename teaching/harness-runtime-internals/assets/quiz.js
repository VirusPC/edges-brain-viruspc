/**
 * 选择题组件（立即反馈）。
 * 用法：<div class="quiz" data-quiz='{"question":"…","choices":["…","…"],"answer":0,"ok":"…","bad":"…"}'></div>
 * choices 第 answer 项为正确答案；渲染时打乱顺序。选项应等长，避免靠格式猜答案（构建脚本会检查）。
 */
(function () {
  function mount(el) {
    var cfg;
    try { cfg = JSON.parse(el.getAttribute("data-quiz")); } catch (e) { el.textContent = "测验配置有误"; return; }
    var lens = cfg.choices.map(function (c) { return [...c].length; });
    if (Math.min.apply(null, lens) !== Math.max.apply(null, lens)) console.warn("quiz: 选项长度不一致", cfg.question, lens);
    el.innerHTML = '<div class="q"></div><div class="choices"></div><div class="feedback" aria-live="polite"></div>';
    el.querySelector(".q").textContent = cfg.question;
    var box = el.querySelector(".choices"), fb = el.querySelector(".feedback");
    var order = cfg.choices.map(function (_, i) { return i; }).sort(function () { return Math.random() - 0.5; });
    order.forEach(function (i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "choice"; b.textContent = cfg.choices[i]; b.dataset.i = i;
      b.addEventListener("click", function () {
        box.querySelectorAll("button").forEach(function (x) {
          x.disabled = true;
          if (+x.dataset.i === cfg.answer) x.classList.add("correct");
        });
        var ok = i === cfg.answer;
        if (!ok) b.classList.add("wrong");
        fb.className = "feedback " + (ok ? "ok" : "bad");
        fb.textContent = (ok ? "对。" : "不对。") + (ok ? cfg.ok : cfg.bad);
      });
      box.appendChild(b);
    });
  }
  document.querySelectorAll(".quiz[data-quiz]").forEach(mount);
})();
