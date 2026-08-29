/* 한국공간비즈니스협회 KSBA — 사이트 스크립트 */
(function () {
  "use strict";

  /* 모바일 메뉴 */
  var toggle = document.getElementById("navtoggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 스크롤 등장 */
  var items = document.querySelectorAll(".rv");
  if (!("IntersectionObserver" in window) || reduce) {
    for (var i = 0; i < items.length; i++) items[i].classList.add("in");
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* 히어로 치수선 */
  var dim = document.getElementById("dimline");
  if (dim && !reduce) {
    dim.style.transform = "scaleX(0)";
    requestAnimationFrame(function () {
      dim.style.transition = "transform .9s cubic-bezier(.22,.61,.36,1)";
      dim.style.transform = "scaleX(1)";
    });
  }

  /* 신청서 — 메일 작성 / 복사 */
  var submitBtn = document.getElementById("submit-btn");
  var copyBtn = document.getElementById("copy-btn");
  var status = document.getElementById("form-status");
  var MAIL = "spaceblank0100@gmail.com";

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  function interests() {
    var out = [];
    ["c1", "c2", "c3", "c4", "c5", "c6"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.checked) out.push(el.value);
    });
    return out.length ? out.join(", ") : "선택 없음";
  }

  function compose() {
    return [
      "한국공간비즈니스협회(KSBA) 창립회원 신청",
      "",
      "담당자: " + val("f-name"),
      "회사·브랜드: " + val("f-company"),
      "연락처: " + val("f-contact"),
      "희망 등급: " + val("f-grade"),
      "운영 분야: " + val("f-field"),
      "운영 공간 수: " + val("f-count"),
      "관심 활동: " + interests(),
      "",
      "내용:",
      val("f-msg"),
    ].join("\n");
  }

  function validate() {
    if (!val("f-name") || !val("f-contact")) {
      if (status) status.textContent = "이름과 연락처를 입력해 주세요.";
      var missing = !val("f-name") ? "f-name" : "f-contact";
      var el = document.getElementById(missing);
      if (el) el.focus();
      return false;
    }
    var agree = document.getElementById("agree");
    if (agree && !agree.checked) {
      if (status) status.textContent = "개인정보 확인·연락 동의에 체크해 주세요.";
      agree.focus();
      return false;
    }
    return true;
  }

  if (submitBtn) {
    submitBtn.addEventListener("click", function () {
      if (!validate()) return;
      var subject = "[KSBA 창립회원 신청] " + (val("f-company") || val("f-name"));
      window.location.href =
        "mailto:" + MAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(compose());
      if (status) status.textContent = "메일 앱이 열리지 않으면 '내용 복사'를 눌러 " + MAIL + " 으로 보내주세요.";
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = compose();
      function done() { if (status) status.textContent = "복사했습니다. " + MAIL + " 으로 붙여넣어 보내주세요."; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); }
        catch (e) { if (status) status.textContent = "복사에 실패했습니다. 내용을 직접 선택해 복사해 주세요."; }
        document.body.removeChild(ta);
      }
    });
  }
})();
