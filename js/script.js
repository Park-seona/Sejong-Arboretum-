// 메인 슬라이드 - 무한 루프 설정
document.addEventListener('DOMContentLoaded', () => {
  const mainSwiperEl = document.querySelector('.mainSwiper');
  if (!mainSwiperEl) return;

  const prevBtn = mainSwiperEl.querySelector('.nav-prev');
  const nextBtn = mainSwiperEl.querySelector('.nav-next');

  const mainSwiper = new Swiper(mainSwiperEl, {
    loop: true,

    /* 🔥 무한루프 안정 핵심 옵션 */
    slidesPerView: 1,
    watchOverflow: false,          // 슬라이드 적어도 loop 유지
    loopAdditionalSlides: 2,       // clone 여유분
    loopPreventsSliding: false,

    /* 커스텀 SVG 네비게이션 */
    navigation: {
      prevEl: prevBtn,
      nextEl: nextBtn,
    },

    /* pagination */
    pagination: {
      el: mainSwiperEl.querySelector('.swiper-pagination'),
      clickable: true,
    },

    /* ⚠️ mousewheel이 loop 막는 주범 */
    mousewheel: {
      forceToAxis: true,
      releaseOnEdges: true,        // ⭐ 이게 중요
    },

    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
  });
});




// 메가 메뉴 - 드롭다운 + 햄버거 + 닫힘 버튼
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.gnb-nav');
  const menuItems = document.querySelectorAll('.gnb-item');

  if (!toggle || !nav) return;

  // 모바일 메뉴 열기 / 닫기
  toggle.addEventListener('click', () => {
    nav.classList.toggle('is-open');
    toggle.classList.toggle('is-open');
  });

  // 모바일 서브메뉴 아코디언
  menuItems.forEach((item) => {
    const link = item.querySelector('.gnb-link');
    const mega = item.querySelector('.mega-menu');

    if (!link || !mega) return;

    link.addEventListener('click', (e) => {
      if (window.innerWidth > 880) return;

      e.preventDefault();

      // 하나만 열리게 하고 싶으면 이 부분 사용
      menuItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove('is-active');
        }
      });

      item.classList.toggle('is-active');
    });
  });

  // 화면 커지면 모바일 상태 초기화
  window.addEventListener('resize', () => {
    if (window.innerWidth > 880) {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-open');

      menuItems.forEach((item) => {
        item.classList.remove('is-active');
      });
    }
  });
});


// 메인 이미지 슬라이드 - 수목원
const slider = document.querySelector(".hero-slider");

const slideTrack = slider.querySelector(".slide-track");
const slides = slider.querySelectorAll(".slide");

const prevBtn = slider.querySelector(".slide-prev");
const nextBtn = slider.querySelector(".slide-next");
const toggleBtn = slider.querySelector(".slide-toggle");

const currentNumber = slider.querySelector(".current-number");
const totalNumber = slider.querySelector(".total-number");
const progressBar = slider.querySelector(".indicator-progress");

const totalSlides = slides.length;

let currentIndex = 0;
let autoSlide;
let isPlaying = true;


// 숫자 두 자리 표기
function formatNumber(number) {
  return String(number).padStart(2, "0");
}


// 전체 슬라이드 개수 표시
totalNumber.textContent = formatNumber(totalSlides);


// 슬라이드 이동 및 인디케이터 업데이트
function updateSlide() {

  slideTrack.style.transform =
    `translateX(-${currentIndex * 100}%)`;

  currentNumber.textContent =
    formatNumber(currentIndex + 1);

  progressBar.style.width =
    `${((currentIndex + 1) / totalSlides) * 100}%`;

  slides.forEach((slide, index) => {
    slide.setAttribute(
      "aria-hidden",
      index !== currentIndex
    );
  });

}


// 다음 슬라이드
function nextSlide() {

  currentIndex = (currentIndex + 1) % totalSlides;

  updateSlide();

}


// 이전 슬라이드
function prevSlide() {

  currentIndex =
    (currentIndex - 1 + totalSlides) % totalSlides;

  updateSlide();

}


// 자동 슬라이드 시작
function startAutoSlide() {

  clearInterval(autoSlide);

  autoSlide = setInterval(nextSlide, 5000);

}


// 자동 슬라이드 정지
function stopAutoSlide() {

  clearInterval(autoSlide);

}


// 자동 슬라이드 재설정
function resetAutoSlide() {

  stopAutoSlide();

  if (isPlaying) {
    startAutoSlide();
  }

}


// 다음 버튼 클릭
nextBtn.addEventListener("click", () => {

  nextSlide();
  resetAutoSlide();

});


// 이전 버튼 클릭
prevBtn.addEventListener("click", () => {

  prevSlide();
  resetAutoSlide();

});


// 자동 재생 및 일시정지
toggleBtn.addEventListener("click", () => {

  isPlaying = !isPlaying;

  if (isPlaying) {

    startAutoSlide();

    toggleBtn.textContent = "Ⅱ";
    toggleBtn.setAttribute(
      "aria-label",
      "자동 재생 일시정지"
    );

  } else {

    stopAutoSlide();

    toggleBtn.textContent = "▶";
    toggleBtn.setAttribute(
      "aria-label",
      "슬라이드 자동 재생"
    );

  }

});


// 초기 실행
updateSlide();
startAutoSlide();







document.addEventListener('DOMContentLoaded', () => {
  // ✅ 봄 섹션만 스코프 고정 (추천코스와 완전 분리)
  const springRoot = document.querySelector('.spring-tabs');
  if (!springRoot) return;

  const tablist = springRoot.querySelector('.spring-tablist[role="tablist"]');
  const tabs = springRoot.querySelectorAll('.spring-tab-btn[data-spring-tab]');
  const panels = springRoot.querySelectorAll('.spring-panel[role="tabpanel"]');

  if (!tablist || tabs.length === 0 || panels.length === 0) return;

  function showPanel(key) {
    const keyStr = String(key);

    const btn = Array.from(tabs).find((b) => b.dataset.springTab === keyStr);
    const targetId = btn ? btn.getAttribute('aria-controls') : null;
    if (!targetId) return;

    // 탭 상태 업데이트
    tabs.forEach((b) => {
      const on = b.dataset.springTab === keyStr;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.setAttribute('tabindex', on ? '0' : '-1');
    });

    // 패널 show/hide
    panels.forEach((panel) => {
      const on = panel.id === targetId;
      panel.classList.toggle('active', on);

      if (on) panel.removeAttribute('hidden');
      else panel.setAttribute('hidden', '');
    });
  }

  // 클릭 이벤트
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => showPanel(btn.dataset.springTab));
  });

  // 키보드 조작(← → / Home / End)
  tablist.addEventListener('keydown', (e) => {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (!keys.includes(e.key)) return;

    e.preventDefault();

    const tabArray = Array.from(tabs);
    const currentIndex = tabArray.indexOf(document.activeElement);
    const safeIndex = currentIndex >= 0 ? currentIndex : 0;

    let nextIndex = safeIndex;
    if (e.key === 'ArrowLeft') nextIndex = Math.max(0, safeIndex - 1);
    if (e.key === 'ArrowRight') nextIndex = Math.min(tabArray.length - 1, safeIndex + 1);
    if (e.key === 'Home') nextIndex = 0;
    if (e.key === 'End') nextIndex = tabArray.length - 1;

    const nextTab = tabArray[nextIndex];
    if (!nextTab) return;

    nextTab.focus();
    showPanel(nextTab.dataset.springTab);
  });

  // 초기 상태 보정
  const initial =
    springRoot.querySelector('.spring-tab-btn.active[data-spring-tab]') || tabs[0];

  showPanel(initial.dataset.springTab);
});



// 추천코스 - 위치 인터렉션
document.addEventListener('DOMContentLoaded', () => {

    // 추천 코스 영역만 선택
    const courseRoot = document.querySelector('#course');

    if (!courseRoot) return;

    const panels = courseRoot.querySelectorAll('.course-panel');


    panels.forEach((panel) => {

        // 지도 위치 아이콘
        const points = panel.querySelectorAll(
            '.route-point[data-spot]'
        );

        // 하단 전시원 카드
        const cards = panel.querySelectorAll(
            '.pick-card[data-spot]'
        );

        const items = [...points, ...cards];


        // 해당 위치 및 카드 활성화
        function activateSpot(spot) {

            items.forEach((item) => {

                item.classList.toggle(
                    'is-linked',
                    item.dataset.spot === spot
                );

            });

        }


        // 활성화 해제
        function resetSpot() {

            items.forEach((item) => {

                item.classList.remove('is-linked');

            });

        }


        // 위치 아이콘 및 카드 연동
        items.forEach((item) => {

            item.addEventListener('pointerenter', (e) => {

                if (e.pointerType === 'touch') return;

                activateSpot(item.dataset.spot);

            });


            item.addEventListener('pointerleave', (e) => {

                if (e.pointerType === 'touch') return;

                const focused = items.find(
                    (el) => el === document.activeElement
                );

                if (focused) {
                    activateSpot(focused.dataset.spot);
                } else {
                    resetSpot();
                }

            });


            // 키보드 포커스
            item.addEventListener('focus', () => {

                activateSpot(item.dataset.spot);

            });

            item.addEventListener('blur', () => {

                resetSpot();

            });

        });


        // 모바일 위치 버튼 터치
        points.forEach((point) => {

            point.addEventListener('click', () => {

                activateSpot(point.dataset.spot);

            });

        });

    });


    // 코스 변경 시 활성화 상태 초기화
    const courseBtns = courseRoot.querySelectorAll('.course-btn');

    courseBtns.forEach((btn) => {

        btn.addEventListener('click', () => {

            courseRoot.querySelectorAll('.is-linked')
                .forEach((item) => {

                    item.classList.remove('is-linked');

                });

        });

    });

});



// 경로 인터렉션 - 마우스 호버 유도하기
document.addEventListener('DOMContentLoaded', () => {

    const section = document.querySelector('.pick_con');

    if (!section) return;

    // 모션 감소 설정 시 자동 효과 생략
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    let startTimer;
    let resetTimer;
    let demoItems = [];
    let hasInteracted = false;

    // 실제 사용자 조작 시 자동 효과 중단
    function stopDemo() {

        hasInteracted = true;

        clearTimeout(startTimer);
        clearTimeout(resetTimer);

        demoItems.forEach((item) => {
            item.classList.remove('is-linked');
        });

        demoItems = [];

        observer.disconnect();

        section.removeEventListener('pointerover', stopDemo, true);
        section.removeEventListener('focusin', stopDemo, true);
        section.removeEventListener('pointerdown', stopDemo, true);

    }

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting || hasInteracted) return;

            const activePanel = section.querySelector(
                '.course-panel.active'
            );

            if (!activePanel) return;

            const firstCard = activePanel.querySelector(
                '.pick-card[data-spot]'
            );

            if (!firstCard) return;

            const spot = firstCard.dataset.spot;

            const firstPoint = Array.from(
                activePanel.querySelectorAll('.route-point[data-spot]')
            ).find((point) => point.dataset.spot === spot);

            if (!firstPoint) return;

            // 섹션 진입 0.5초 후 자동 활성화
            startTimer = setTimeout(() => {

                if (hasInteracted) return;

                demoItems = [firstCard, firstPoint];

                demoItems.forEach((item) => {
                    item.classList.add('is-linked');
                });

                // 1.8초 유지 후 원래 상태로 복귀
                resetTimer = setTimeout(() => {

                    demoItems.forEach((item) => {
                        item.classList.remove('is-linked');
                    });

                    demoItems = [];

                }, 1800);

            }, 500);

            // 최초 진입 시 한 번만 실행
            observer.unobserve(section);

        });

    }, {
        threshold: 0.4
    });

    section.addEventListener('pointerover', stopDemo, true);
    section.addEventListener('focusin', stopDemo, true);
    section.addEventListener('pointerdown', stopDemo, true);

    observer.observe(section);

});







// 전시 및 행사 (섹션 3)
// 클래스명 변경 후, 스크롤바 위치가 바뀜 (문제점 : 상단으로 조금 올라감)
document.addEventListener('DOMContentLoaded', () => {
  const swiperEl = document.querySelector('.exhibitSwiper');
  if (!swiperEl) return;

  const toggleBtn = document.querySelector('.event-toggle');
  if (!toggleBtn) return;

  // ✅ SVG 아이콘
  const PLAY_ICON = `
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="8,6 18,12 8,18"
               fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    </svg>
  `;
  const PAUSE_ICON = `
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <line x1="9" y1="6" x2="9" y2="18"
            stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="15" y1="6" x2="15" y2="18"
            stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `;

  let isPlaying = true;        // autoplay 상태
  let pausedByHover = false;  // hover로 멈춘 건지

  const swiper = new Swiper('.exhibitSwiper', {
    slidesPerView: 4,
    slidesPerGroup: 1,
    spaceBetween: 46,
    centeredSlides: false,
    loop: true,

    autoplay: {
      delay: 2700,
      disableOnInteraction: false,
    },

    navigation: {
      nextEl: '.event-next',
      prevEl: '.event-prev',
    },

    scrollbar: {
      el: '.exhibit-scrollbar',
      draggable: true,
      hide: false,
    },

    breakpoints: {
      0: { slidesPerView: 1.4, spaceBetween: 16 },
      640: { slidesPerView: 2, spaceBetween: 24 },
      1024: { slidesPerView: 3, spaceBetween: 36 },
      1280: { slidesPerView: 4, spaceBetween: 46 },
    },
  });

  /* ===== 토글 UI ===== */
  function setToggleUI(playing) {
    toggleBtn.innerHTML = playing ? PAUSE_ICON : PLAY_ICON;
    toggleBtn.setAttribute(
      'aria-label',
      playing ? '자동 재생 정지' : '자동 재생 시작'
    );
    toggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
  }

  // Swiper 실제 autoplay 상태로 초기 UI 동기화
  isPlaying = !!(swiper.autoplay && swiper.autoplay.running);
  setToggleUI(isPlaying);

  /* ===== 토글 클릭 ===== */
  toggleBtn.addEventListener('click', () => {
    if (isPlaying) {
      swiper.autoplay.stop();
      isPlaying = false;
      pausedByHover = false; // 사용자가 직접 멈춤
      setToggleUI(false);
    } else {
      swiper.autoplay.start();
      isPlaying = true;
      setToggleUI(true);
    }
  });

  /* ===== autoplay 이벤트 동기화 ===== */
  swiper.on('autoplayStart', () => {
    isPlaying = true;
    setToggleUI(true);
  });

  swiper.on('autoplayStop', () => {
    isPlaying = false;
    setToggleUI(false);
  });

  /* ===== hover 시 stop / leave 시 start (hover로 멈춘 경우만) ===== */
  swiperEl.addEventListener('mouseenter', () => {
    if (isPlaying) {
      pausedByHover = true;
      swiper.autoplay.stop();
    }
  });

  swiperEl.addEventListener('mouseleave', () => {
    if (pausedByHover) {
      pausedByHover = false;
      swiper.autoplay.start();
    }
  });

  /* ===== (선택) 마우스 움직일 때만 활성 상태 ===== */
  let hideTimer;
  swiperEl.addEventListener('mousemove', () => {
    swiperEl.classList.add('is-active');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      swiperEl.classList.remove('is-active');
    }, 1200);
  });
});




// 추천 코스 - 토글 버튼
document.addEventListener('DOMContentLoaded', () => {
  const tablist = document.querySelector('.course-toggle[role="tablist"]');
  const tabs = document.querySelectorAll('.course-toggle .course-btn[data-course]');
  const panels = document.querySelectorAll('.course-panel[role="tabpanel"], .course-panel');

  if (!tablist || tabs.length === 0 || panels.length === 0) return;

  function showPanel(course) {
    const courseStr = String(course);
    const targetId = `course-panel-${courseStr}`;

    // 탭 상태 업데이트
    tabs.forEach((btn) => {
      const on = btn.dataset.course === courseStr;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.setAttribute('tabindex', on ? '0' : '-1');
    });

    // 패널 show/hide (안정적으로)
    panels.forEach((panel) => {
      const on = panel.id === targetId;
      panel.classList.toggle('active', on);

      if (on) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', '');
      }
    });
  }

  // 클릭 이벤트
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => showPanel(btn.dataset.course));
  });

  // ✅ 키보드 조작(← → / Home / End)
  tablist.addEventListener('keydown', (e) => {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (!keys.includes(e.key)) return;

    e.preventDefault();

    const tabArray = Array.from(tabs);
    const currentIndex = tabArray.indexOf(document.activeElement);

    let nextIndex = currentIndex;

    if (e.key === 'ArrowLeft') nextIndex = Math.max(0, currentIndex - 1);
    if (e.key === 'ArrowRight') nextIndex = Math.min(tabArray.length - 1, currentIndex + 1);
    if (e.key === 'Home') nextIndex = 0;
    if (e.key === 'End') nextIndex = tabArray.length - 1;

    const nextTab = tabArray[nextIndex];
    if (!nextTab) return;

    nextTab.focus();
    showPanel(nextTab.dataset.course);
  });

  // 초기 상태 보정
  const initial = document.querySelector('.course-toggle .course-btn.active[data-course]') || tabs[0];
  showPanel(initial.dataset.course);
});







