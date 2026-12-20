const front = document.getElementById("front-pages");
const middle = document.getElementById("middle-pages");
const back = document.getElementById("back-pages");

const frontSection = document.querySelector(
    ".book-section.horizontal:not(.reverse)"
);
const middleSection = document.querySelector(".book-section.vertical");
const backSection = document.querySelector(".book-section.horizontal.reverse");

const bookView = document.getElementById("book-view");

// 화살표
const rightArrow = document.querySelector(".right-arrow");
const frontLeftArrow = document.querySelector(".front-left-arrow");

const startArrow = document.querySelector(".start-arrow");
const endArrow = document.querySelector(".end-arrow");

const backStartArrow = document.querySelector(".back-start-arrow");
const leftArrow = document.querySelector(".left-arrow");
const backRightArrow = document.querySelector(".back-right-arrow");

// 이미지 생성
function addPages(container, start, end, reverse = false) {
    for (
        let i = start;
        reverse ? i >= end : i <= end;
        reverse ? i-- : i++
    ) {
        const img = document.createElement("img");
        img.src = `book/${i}.jpeg`;
        img.alt = `Page ${i}`;
        img.loading = "eager";
        container.appendChild(img);
    }
}

// 초반 1~51
addPages(front, 1, 51);

// 마지막 페이지 52 + 아래 화살표
const lastPageWrap = document.createElement("div");
lastPageWrap.className = "last-page-wrap";

const lastPage = document.createElement("img");
lastPage.src = "book/52.jpeg";
lastPage.alt = "Page 52";
lastPage.loading = "eager";

const downArrow = document.createElement("button");
downArrow.type = "button";
downArrow.className = "book-arrow down-arrow";
downArrow.textContent = "●";

lastPageWrap.appendChild(lastPage);
lastPageWrap.appendChild(downArrow);
front.appendChild(lastPageWrap);

// 중간 53
addPages(middle, 53, 53);

// 뒷부분 시작 페이지 89 + 엔딩 화살표
const endingWrap = document.createElement("div");
endingWrap.className = "ending-wrap";

const endingPage = document.createElement("img");
endingPage.src = "book/89.jpeg";
endingPage.alt = "Page 89";
endingPage.loading = "eager";

const endingDot = document.createElement("button");
endingDot.type = "button";
endingDot.className = "book-arrow ending-dot";
endingDot.textContent = "●";

endingWrap.appendChild(endingPage);
endingWrap.appendChild(endingDot);
back.appendChild(endingWrap);

// 뒷부분 나머지 88~54
addPages(back, 88, 54, true);

// 현재 구역
let currentSection = frontSection;
frontSection.classList.add("active");

// 첫 구간 화살표 위치 저장
let savedArrowX = null;

// 첫 구간 버튼과 이미지 사이 간격
function positionDownArrow() {
    if (!window.matchMedia("(max-width: 704px)").matches) {
        downArrow.style.removeProperty("top");
        downArrow.style.removeProperty("bottom");
        return;
    }

    const imageRect = lastPage.getBoundingClientRect();
    const wrapRect = lastPageWrap.getBoundingClientRect();

    if (!imageRect.height) return;

    downArrow.style.setProperty(
        "top",
        `${imageRect.bottom - wrapRect.top + 20}px`,
        "important"
    );

    downArrow.style.setProperty(
        "bottom",
        "auto",
        "important"
    );
}

function saveDownArrowPosition() {
    positionDownArrow();

    const arrowRect = downArrow.getBoundingClientRect();
    const viewRect = bookView.getBoundingClientRect();

    if (arrowRect.width === 0) return;

    savedArrowX =
        arrowRect.left + arrowRect.width / 2 - viewRect.left;
}

// 중간 구간 세로 화살표 위치
function alignVerticalArrows() {
    if (savedArrowX === null) return;

    startArrow.style.left = `${savedArrowX}px`;
    endArrow.style.left = `${savedArrowX}px`;
}

// 마지막 구간 화살표 위치
function alignBackStartArrow() {
    const leftRect = leftArrow.getBoundingClientRect();

    const parentRect = (
        backStartArrow.offsetParent || bookView
    ).getBoundingClientRect();

    if (!leftRect.width) return;

    backStartArrow.style.left =
        `${leftRect.left - parentRect.left - 8 - backStartArrow.offsetWidth / 2}px`;

    backStartArrow.style.top =
        `${leftRect.top + leftRect.height / 2 - parentRect.top}px`;

    backStartArrow.style.bottom = "auto";
    backStartArrow.style.transform = "translate(-50%, -50%)";
}

// 엔딩 화살표 정렬
function alignEndingDot() {
    if (savedArrowX === null) return;

    const endingRect = endingWrap.getBoundingClientRect();
    const viewRect = bookView.getBoundingClientRect();

    const endingLocalX =
        savedArrowX - (endingRect.left - viewRect.left);

    endingDot.style.left = `${endingLocalX}px`;
    endingDot.style.right = "auto";
    endingDot.style.transform = "translateX(-50%)";
}

// 모든 화살표 숨기기
function hideAllArrows() {
    document.querySelectorAll(".book-arrow").forEach(arrow => {
        arrow.classList.remove("visible");
    });
}

// 마지막 페이지 화살표 표시
function updateDownArrow() {
    const pageRect = lastPageWrap.getBoundingClientRect();
    const sectionRect = frontSection.getBoundingClientRect();

    const visible =
        pageRect.left < sectionRect.right &&
        pageRect.right > sectionRect.left;

    const isActive = currentSection === frontSection;

    downArrow.classList.toggle(
        "visible",
        isActive && visible
    );

    if (isActive && visible) {
        saveDownArrowPosition();
    }
}

// 엔딩 화살표 표시
function updateEndingDot() {
    const atEnd = backSection.scrollLeft <= 2;

    const visible =
        currentSection === backSection && atEnd;

    endingDot.classList.toggle("visible", visible);

    if (visible) {
        alignEndingDot();
    }
}

// 화살표 표시
function updateArrowVisibility() {
    hideAllArrows();

    if (currentSection === frontSection) {
        rightArrow.classList.add("visible");
        frontLeftArrow.classList.add("visible");
        updateDownArrow();
    }

    if (currentSection === middleSection) {
        alignVerticalArrows();

        startArrow.classList.add("visible");
        endArrow.classList.add("visible");
    }

    if (currentSection === backSection) {
        backStartArrow.classList.add("visible");
        leftArrow.classList.add("visible");
        backRightArrow.classList.add("visible");

        requestAnimationFrame(() => {
            alignBackStartArrow();
            updateEndingDot();
        });
    }
}

// 구역 이동
function moveToSection(section) {
    if (currentSection === frontSection) {
        saveDownArrowPosition();
    }

    currentSection.classList.remove("active");
    currentSection = section;
    currentSection.classList.add("active");

    document.getElementById("book-description").style.display =
        currentSection === frontSection ? "block" : "none";

    updateArrowVisibility();
}

// 앞 구간 스크롤 감지
frontSection.addEventListener("scroll", () => {
    if (currentSection === frontSection) {
        updateArrowVisibility();
    }
});

// 뒷부분 스크롤 감지
backSection.addEventListener("scroll", () => {
    if (currentSection === backSection) {
        updateEndingDot();
    }
});

// 뒷부분 오른쪽 끝에서 시작
function setBackStart() {
    backSection.scrollLeft =
        backSection.scrollWidth - backSection.clientWidth;
}

// 로딩
window.addEventListener("load", () => {
    setBackStart();

    requestAnimationFrame(() => {
        if (currentSection === frontSection) {
            saveDownArrowPosition();
        }

        updateArrowVisibility();
    });
});

// 화면 크기 변경
window.addEventListener("resize", () => {
    if (currentSection === frontSection) {
        saveDownArrowPosition();
    }

    updateArrowVisibility();

    if (currentSection === backSection) {
        alignEndingDot();
    }
});

// 모바일 가로 스크롤
const mobileQuery = window.matchMedia("(max-width: 704px)");

function updateScrollMode() {
    frontSection.style.overflowX =
        mobileQuery.matches ? "auto" : "hidden";

    backSection.style.overflowX =
        mobileQuery.matches ? "auto" : "hidden";
}

updateScrollMode();
mobileQuery.addEventListener("change", updateScrollMode);

// 키보드 방향키
document.addEventListener("keydown", e => {
    if (
        e.target.tagName === "INPUT" ||
        e.target.tagName === "TEXTAREA"
    ) return;

    if (
        currentSection === frontSection &&
        frontSection.matches(":hover")
    ) {
        if (e.key === "ArrowRight") {
            e.preventDefault();
            frontSection.scrollLeft += window.innerWidth * 0.3;
        }

        if (e.key === "ArrowLeft") {
            e.preventDefault();
            frontSection.scrollLeft -= window.innerWidth * 0.3;
        }
    }

    if (
        currentSection === backSection &&
        backSection.matches(":hover")
    ) {
        if (e.key === "ArrowLeft") {
            e.preventDefault();
            backSection.scrollLeft -= window.innerWidth * 0.3;
        }

        if (e.key === "ArrowRight") {
            e.preventDefault();
            backSection.scrollLeft += window.innerWidth * 0.3;
        }
    }
});

// 초반 좌우 이동
let firstMove = true;

rightArrow.addEventListener("click", () => {
    const moveAmount = firstMove
        ? window.innerWidth
        : window.innerWidth * 0.5;

    frontSection.scrollBy({
        left: moveAmount,
        behavior: "smooth"
    });

    firstMove = false;
});

frontLeftArrow.addEventListener("click", () => {
    const currentPosition = frontSection.scrollLeft;

    if (currentPosition <= window.innerWidth) {
        frontSection.scrollTo({
            left: 0,
            behavior: "smooth"
        });

        firstMove = true;
    } else {
        frontSection.scrollBy({
            left: -window.innerWidth * 0.5,
            behavior: "smooth"
        });
    }
});

// 초반 → 중간
downArrow.addEventListener("click", () => {
    saveDownArrowPosition();
    moveToSection(middleSection);
});

// 중간 → 초반
startArrow.addEventListener("click", () => {
    moveToSection(frontSection);
});

// 중간 → 뒷부분
endArrow.addEventListener("click", () => {
    moveToSection(backSection);

    requestAnimationFrame(() => {
        setBackStart();
        updateEndingDot();
    });
});

// 뒷부분 → 중간
backStartArrow.addEventListener("click", () => {
    moveToSection(middleSection);
});

// 뒷부분 좌우 이동
leftArrow.addEventListener("click", () => {
    backSection.scrollBy({
        left: -window.innerWidth * 0.5,
        behavior: "smooth"
    });
});

backRightArrow.addEventListener("click", () => {
    backSection.scrollBy({
        left: window.innerWidth * 0.5,
        behavior: "smooth"
    });
});

// 엔딩 → 처음 표지
endingDot.addEventListener("click", () => {
    moveToSection(frontSection);

    requestAnimationFrame(() => {
        frontSection.scrollTo({
            left: 0,
            behavior: "instant"
        });

        requestAnimationFrame(() => {
            frontSection.scrollLeft = 0;
            updateArrowVisibility();
        });
    });
});

// 버튼 공통 크기 및 모바일 여백
const buttonStyles = document.createElement("style");

buttonStyles.textContent = `
.book-arrow {
    font-size: 14px !important;
    line-height: 1 !important;
    padding: 8px !important;
}

@media screen and (max-width: 704px) {

    .book-arrow.visible {
        display: block !important;
        visibility: visible !important;
    }

    .last-page-wrap img {
        max-height: calc(100% - 110px);
    }

    .last-page-wrap .down-arrow {
        transform: translateX(-50%) !important;
    }

    .last-page-wrap .down-arrow:not(.visible),
    .ending-dot:not(.visible) {
        visibility: hidden !important;
    }
}
`;

document.head.appendChild(buttonStyles);

lastPage.addEventListener("load", updateDownArrow);

// 최초 표시
updateArrowVisibility();

// 책 설명 움직임
const bookDescription = document.querySelector(".book-description");

frontSection.addEventListener("scroll", () => {
    const distance = frontSection.scrollLeft;

    bookDescription.style.transform =
        `translateX(-${distance * 0.4}px)`;
});

/* =====================================
   모바일 전용 터치 스크롤
===================================== */

const mobileTouchQuery = window.matchMedia("(max-width: 704px)");

let swipeStartX = 0;
let swipeStartY = 0;

bookView.addEventListener("touchstart", function(e) {
    if (!mobileTouchQuery.matches) return;

    swipeStartX = e.touches[0].clientX;
    swipeStartY = e.touches[0].clientY;

}, { passive: true, capture: true });

bookView.addEventListener("touchend", function(e) {
    if (!mobileTouchQuery.matches) return;
    if (!e.changedTouches.length) return;

    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;

    const moveX = endX - swipeStartX;
    const moveY = endY - swipeStartY;

    if (Math.abs(moveY) < 50) return;

    if (Math.abs(moveX) > Math.abs(moveY)) return;

    // 위로 스와이프
    if (moveY < 0) {

        // 앞부분 → 중간 페이지
        if (currentSection === frontSection) {
            const maxScroll =
                frontSection.scrollWidth - frontSection.clientWidth;

            const isLast =
                frontSection.scrollLeft >= maxScroll - 80;

            if (isLast) {
                moveToSection(middleSection);
            }
        }

        // 중간 페이지 → 뒷부분
        else if (currentSection === middleSection) {
            moveToSection(backSection);

            requestAnimationFrame(() => {
                setBackStart();
                updateEndingDot();
            });
        }
    }

    // 아래로 스와이프
    else if (moveY > 0) {

        // 중간 페이지 → 앞부분
        if (currentSection === middleSection) {
            moveToSection(frontSection);
        }

        // 뒷부분 → 중간 페이지
        else if (currentSection === backSection) {
            moveToSection(middleSection);
        }
    }

}, { passive: true, capture: true });