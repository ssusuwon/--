/*
 * 공통 레이아웃 (헤더 + 왼쪽 사이드바 + 푸터)
 * 팀원 페이지에서도 아래 3줄만 넣으면 같은 레이아웃을 쓸 수 있습니다.
 *
 *   <link rel="stylesheet" href="../common/layout.css">
 *   <script src="../common/config.js"></script>
 *   <script src="../common/layout.js" data-root="../"></script>
 *
 * 그리고 본문은 <main id="content"> ... </main> 안에 작성하세요.
 * (메인 페이지는 data-root="./" 를 씁니다)
 */
(function () {
  const script = document.currentScript;
  const ROOT = (script && script.dataset.root) || "./";

  // 링크 주소 만들기 (http로 시작하면 그대로, 아니면 루트 기준 상대경로)
  function moodHref(mood) {
    if (!mood.url) return "#";
    return /^https?:\/\//.test(mood.url) ? mood.url : ROOT + mood.url;
  }
  window.moodHref = moodHref;

  // ---------- 헤더 ----------
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <button class="menu-toggle" aria-label="메뉴 열기">☰</button>
    <a class="logo" href="${ROOT}index.html">🎬 ${SITE_CONFIG.siteName}</a>
    <nav class="top-nav">
      <a href="${ROOT}index.html">홈</a>
      ${SITE_CONFIG.moods
        .map((m) => `<a href="${moodHref(m)}" data-mood="${m.id}">${m.title}</a>`)
        .join("")}
    </nav>`;

  // ---------- 왼쪽 사이드바 ----------
  const sidebar = document.createElement("aside");
  sidebar.className = "sidebar";
  sidebar.innerHTML = `
    <section class="side-box">
      <h3>🔍 검색</h3>
      <form id="search-form" class="search-form">
        <input type="text" id="search-input" placeholder="예: 슬픔, 공포">
        <button type="submit">검색</button>
      </form>
      <ul id="search-result" class="search-result"></ul>
    </section>

    <section class="side-box" id="login-box">
      <h3>🔐 로그인</h3>
      <form id="login-form">
        <input type="text" id="login-id" placeholder="아이디" required>
        <input type="password" placeholder="비밀번호" required>
        <button type="submit" class="btn-primary">로그인</button>
      </form>
      <div class="side-links">
        <a href="#" data-open="signup-modal">회원가입</a> ·
        <a href="#" data-open="inquiry-modal">고객문의</a>
      </div>
    </section>

    <section class="side-box">
      <h3>😊 기분 바로가기</h3>
      <ul class="side-menu">
        ${SITE_CONFIG.moods
          .map((m) => `<li><a href="${moodHref(m)}" data-mood="${m.id}">${m.emoji} ${m.title}</a></li>`)
          .join("")}
      </ul>
    </section>`;

  // ---------- 회원가입 / 고객문의 팝업 ----------
  const modals = document.createElement("div");
  modals.innerHTML = `
    <div class="modal" id="signup-modal">
      <div class="modal-box">
        <button class="modal-close">×</button>
        <h2>회원가입</h2>
        <form class="modal-form">
          <input type="text" placeholder="아이디" required>
          <input type="password" placeholder="비밀번호" required>
          <input type="email" placeholder="이메일" required>
          <button type="submit" class="btn-primary">가입하기</button>
        </form>
      </div>
    </div>
    <div class="modal" id="inquiry-modal">
      <div class="modal-box">
        <button class="modal-close">×</button>
        <h2>고객문의</h2>
        <form class="modal-form">
          <input type="text" placeholder="이름" required>
          <input type="email" placeholder="답변 받을 이메일" required>
          <textarea rows="5" placeholder="문의 내용을 적어주세요" required></textarea>
          <button type="submit" class="btn-primary">보내기</button>
        </form>
      </div>
    </div>
    <div class="toast" id="toast"></div>`;

  // ---------- 푸터 ----------
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `© 2026 ${SITE_CONFIG.siteName} · 오픈소스 팀 프로젝트`;

  // ---------- 페이지에 붙이기 ----------
  document.addEventListener("DOMContentLoaded", function () {
    const main = document.getElementById("content") || document.querySelector("main");
    const wrap = document.createElement("div");
    wrap.className = "layout";
    main.parentNode.insertBefore(wrap, main);
    wrap.appendChild(sidebar);
    wrap.appendChild(main);
    document.body.insertBefore(header, wrap);
    document.body.appendChild(footer);
    document.body.appendChild(modals);
    bindEvents();
  });

  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2200);
  }
  window.showToast = toast;

  function bindEvents() {
    // 모바일 메뉴 열고 닫기
    header.querySelector(".menu-toggle").onclick = () => sidebar.classList.toggle("open");

    // 아직 링크가 없는 기분 카테고리 → 준비 중 안내
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[data-mood]");
      if (a && a.getAttribute("href") === "#") {
        e.preventDefault();
        toast("이 페이지는 아직 준비 중이에요 🙏");
      }
    });

    // 팝업 열기/닫기
    document.querySelectorAll("[data-open]").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById(a.dataset.open).classList.add("show");
      })
    );
    document.querySelectorAll(".modal").forEach((m) =>
      m.addEventListener("click", (e) => {
        if (e.target === m || e.target.classList.contains("modal-close")) m.classList.remove("show");
      })
    );
    document.querySelectorAll(".modal-form").forEach((f) =>
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        f.closest(".modal").classList.remove("show");
        f.reset();
        toast("접수되었습니다! (데모 기능)");
      })
    );

    // 로그인 (서버가 없으므로 브라우저에만 이름 저장하는 데모)
    const loginBox = document.getElementById("login-box");
    function renderLogin() {
      const user = localStorage.getItem("moodUser");
      if (!user) return;
      loginBox.innerHTML = `<h3>👋 환영합니다</h3>
        <p><b id="user-name"></b>님, 오늘 기분은 어떠세요?</p>
        <button id="logout" class="btn-primary">로그아웃</button>`;
      document.getElementById("user-name").textContent = user;
      document.getElementById("logout").onclick = () => {
        localStorage.removeItem("moodUser");
        location.reload();
      };
    }
    document.getElementById("login-form").addEventListener("submit", (e) => {
      e.preventDefault();
      localStorage.setItem("moodUser", document.getElementById("login-id").value);
      renderLogin();
      toast("로그인되었습니다!");
    });
    renderLogin();

    // 검색: 입력한 단어가 들어간 기분 카테고리 찾기
    document.getElementById("search-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const q = document.getElementById("search-input").value.trim();
      const list = document.getElementById("search-result");
      if (!q) { list.innerHTML = ""; return; }
      const found = SITE_CONFIG.moods.filter(
        (m) => m.title.includes(q) || m.keywords.some((k) => k.includes(q) || q.includes(k))
      );
      list.innerHTML = found.length
        ? found.map((m) => `<li><a href="${moodHref(m)}" data-mood="${m.id}">${m.emoji} ${m.title}</a></li>`).join("")
        : "<li>검색 결과가 없어요</li>";
    });
  }
})();
