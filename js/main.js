// 이력서 페이지 인터랙션: 모바일 메뉴, 다크/라이트 전환, 활성 메뉴 강조, 스크롤 등장 효과

(function () {
  const THEME_KEY = "theme";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const themeToggle = document.getElementById("theme-toggle");
  const navLinks = document.querySelectorAll(".nav-link");

  // 모바일 메뉴 열기/닫기
  function setMobileMenuOpen(isOpen) {
    mobileMenu.classList.toggle("hidden", !isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
  }

  menuToggle.addEventListener("click", function () {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMobileMenuOpen(!isOpen);
  });

  // 메뉴 항목을 누르면 모바일 메뉴 닫기
  mobileMenu.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      setMobileMenuOpen(false);
    }
  });

  // 다크 모드 적용 및 localStorage 저장 (아이콘 버튼이므로 aria-pressed로 상태 전달)
  function applyTheme(isDark) {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }

  themeToggle.addEventListener("click", function () {
    const isDark = !document.documentElement.classList.contains("dark");
    applyTheme(isDark);
  });

  // 현재 상태를 버튼의 aria-pressed에 반영 (실제 클래스는 head의 인라인 스크립트가 적용)
  applyTheme(document.documentElement.classList.contains("dark"));

  // 화면에 보이는 섹션에 해당하는 메뉴 링크 강조
  const sections = document.querySelectorAll("main section[id]");

  const navObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const currentId = entry.target.id;
        navLinks.forEach(function (link) {
          const isCurrent = link.getAttribute("href") === "#" + currentId;
          link.setAttribute("aria-current", String(isCurrent));
        });
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach(function (section) {
    navObserver.observe(section);
  });

  // 스크롤 시 나타나는 요소 (data-reveal). 모션 축소 설정이면 바로 표시
  const revealItems = document.querySelectorAll("[data-reveal]");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  }
})();
