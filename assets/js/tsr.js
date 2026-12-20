
const front = document.getElementById("front-pages");
const middle = document.getElementById("middle-pages");
const back = document.getElementById("back-pages");

const frontSection = document.querySelector(
    ".book-section.horizontal:not(.reverse)"
);
const middleSection = document.querySelector(".book-section.vertical");
const backSection = document.querySelector(".book-section.horizontal.reverse");

const bookView = document.getElementById("book-view");

const mobileQuery = window.matchMedia("(max-width: 704px)");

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

// 마지막 페이지 52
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

// 마지막 페이지 89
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

// 뒷부분 88~54
addPages(back, 88, 54, true);

// 현재 구역
let currentSection = frontSection;
frontSection.classList.add("active");

// 첫 구간 버튼의 상대적 위치 저장
let savedArrowRatio = null;

// A → B 버튼 위치
function positionDownArrow() {
    const wrapRect = lastPageWrap.getBoundingClientRect();
    const horizontalArrowRect = rightArrow.getBoundingClientRect();

    if (!wrapRect.width || !horizontalArrowRect.height) return;

    const centerY =
        horizontalArrowRect.top +
        horizontalArrowRect.height / 2;

    const top = centerY - wrapRect.top;

    downArrow.style.top = `${top}px`;
    downArrow.style.bottom = "auto";
    downArrow.style.left = "50%";
    downArrow.style.transform = "translate(-50%, -50%)";
}

// 첫 구간 버튼 위치 저장
function saveDownArrowPosition() {
    const arrowRect = downArrow.getBoundingClientRect();
    const viewRect = bookView.getBoundingClientRect();

    if (!arrowRect.width || !viewRect.width) return;

    const centerX = arrowRect.left + arrowRect.width / 2;
    const relativeX = centerX - viewRect.left;

    if (
        relativeX < arrowRect.width / 2 ||
        relativeX > viewRect.width - arrowRect.width / 2
    ) return;

    savedArrowRatio = relativeX / viewRect.width;
}

// 중간 구간 버튼 정렬
function alignVerticalArrows() {
    if (savedArrowRatio === null) return;

    const viewRect = bookView.getBoundingClientRect();
    const x = savedArrowRatio * viewRect.width;

    [startArrow, endArrow].forEach(arrow => {
        const parentRect = (
            arrow.offsetParent || bookView
        ).getBoundingClientRect();

        arrow.style.left =
            `${viewRect.left + x - parentRect.left}px`;
    });
}

// C 구역 첫 페이지(54번) 가져오기
function getFirstBackPage() {
    return back.querySelector('img[alt="Page 54"]');
}

// C → B 버튼 정렬
// 54번 페이지 중앙에 배치하고 C 구역 좌우 버튼과 같은 높이로 맞춤
function alignBackStartArrow() {
    if (currentSection !== backSection) return;

    const firstPage = getFirstBackPage();

    if (!firstPage) return;

    const pageRect = firstPage.getBoundingClientRect();
    const horizontalArrowRect = backRightArrow.getBoundingClientRect();

    const parentRect = (
        backStartArrow.offsetParent || bookView
    ).getBoundingClientRect();

    if (!pageRect.width || !horizontalArrowRect.height) return;

    const centerX =
        pageRect.left +
        pageRect.width / 2;

    const centerY =
        horizontalArrowRect.top +
        horizontalArrowRect.height / 2;

    backStartArrow.style.left =
        `${centerX - parentRect.left}px`;

    backStartArrow.style.top =
        `${centerY - parentRect.top}px`;

    backStartArrow.style.bottom = "auto";
    backStartArrow.style.transform =
        "translate(-50%, -50%)";
}

// C → B 버튼은 C 시작 위치에서만 표시
function updateBackStartArrow() {
    const maxScroll =
        backSection.scrollWidth -
        backSection.clientWidth;

    const atStart =
        backSection.scrollLeft >= maxScroll - 2;

    const visible =
        currentSection === backSection && atStart;

    backStartArrow.classList.toggle("visible", visible);

    if (visible) {
        alignBackStartArrow();
    }
}

// C → 표지 버튼 정렬
// 89번 페이지 중앙에 배치하고 C 구역 좌우 버튼과 같은 높이로 맞춤
function alignEndingDot() {
    const horizontalArrowRect = backRightArrow.getBoundingClientRect();
    const endingRect = endingWrap.getBoundingClientRect();

    if (!horizontalArrowRect.height || !endingRect.width) return;

    const centerY =
        horizontalArrowRect.top +
        horizontalArrowRect.height / 2;

    endingDot.style.left = `${endingRect.width / 2}px`;
    endingDot.style.right = "auto";
    endingDot.style.top = `${centerY - endingRect.top}px`;
    endingDot.style.bottom = "auto";
    endingDot.style.transform = "translate(-50%, -50%)";
}

// 모든 화살표 숨기기
function hideAllArrows() {
    document.querySelectorAll(".book-arrow").forEach(arrow => {
        arrow.classList.remove("visible");
    });
}

// 첫 구간 마지막 페이지 버튼
function updateDownArrow() {
    positionDownArrow();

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

// 엔딩 버튼 표시
function updateEndingDot() {
    const atEnd = backSection.scrollLeft <= 2;

    const visible =
        currentSection === backSection && atEnd;

    endingDot.classList.toggle("visible", visible);

    if (visible) {
        alignEndingDot();
    }
}

// 구역별 버튼 표시
function updateArrowVisibility() {
    hideAllArrows();

    if (currentSection === frontSection) {
        rightArrow.classList.add("visible");
        frontLeftArrow.classList.add("visible");

        updateDownArrow();
    }

    if (currentSection === middleSection) {
        startArrow.classList.add("visible");
        endArrow.classList.add("visible");

        alignVerticalArrows();
    }

    if (currentSection === backSection) {
        leftArrow.classList.add("visible");
        backRightArrow.classList.add("visible");

        requestAnimationFrame(() => {
            updateBackStartArrow();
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

    const description =
        document.getElementById("book-description");

    if (description) {
        description.style.display =
            currentSection === frontSection
                ? "block"
                : "none";
    }

    updateArrowVisibility();
}

// 앞 구간 스크롤
frontSection.addEventListener("scroll", () => {
    if (currentSection === frontSection) {
        updateDownArrow();
    }
});

// 뒷부분 스크롤
backSection.addEventListener("scroll", () => {
    if (currentSection === backSection) {
        updateBackStartArrow();
        updateEndingDot();
    }
});

// 뒷부분 오른쪽 끝에서 시작
function setBackStart() {
    backSection.scrollLeft =
        backSection.scrollWidth -
        backSection.clientWidth;

    requestAnimationFrame(() => {
        updateBackStartArrow();
        alignBackStartArrow();
        updateEndingDot();
    });
}

// 로딩
window.addEventListener("load", () => {
    requestAnimationFrame(() => {
        positionDownArrow();
        updateArrowVisibility();
    });
});

// 화면 크기 변경
window.addEventListener("resize", () => {
    positionDownArrow();

    if (currentSection === frontSection) {
        updateDownArrow();
    }

    if (currentSection === backSection) {
        alignBackStartArrow();
        alignEndingDot();
    }

    updateArrowVisibility();
});

// 모바일 가로 스크롤
function updateScrollMode() {
    frontSection.style.overflowX =
        mobileQuery.matches ? "auto" : "hidden";

    backSection.style.overflowX =
        mobileQuery.matches ? "auto" : "hidden";

    positionDownArrow();
    updateArrowVisibility();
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

            frontSection.scrollLeft +=
                window.innerWidth * 0.3;
        }

        if (e.key === "ArrowLeft") {
            e.preventDefault();

            frontSection.scrollLeft -=
                window.innerWidth * 0.3;
        }
    }

    if (
        currentSection === backSection &&
        backSection.matches(":hover")
    ) {
        if (e.key === "ArrowLeft") {
            e.preventDefault();

            backSection.scrollLeft -=
                window.innerWidth * 0.3;
        }

        if (e.key === "ArrowRight") {
            e.preventDefault();

            backSection.scrollLeft +=
                window.innerWidth * 0.3;
        }
    }
});

// 초반 좌우 이동
rightArrow.addEventListener("click", () => {
    const moveAmount =
        frontSection.scrollLeft <= 2
            ? frontSection.clientWidth
            : frontSection.clientWidth * 0.5;

    frontSection.scrollBy({
        left: moveAmount,
        behavior: "smooth"
    });
});

frontLeftArrow.addEventListener("click", () => {
    const currentPosition = frontSection.scrollLeft;

    if (currentPosition <= frontSection.clientWidth) {
        frontSection.scrollTo({
            left: 0,
            behavior: "smooth"
        });
    } else {
        frontSection.scrollBy({
            left: -frontSection.clientWidth * 0.5,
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
    });
});

// 뒷부분 → 중간
backStartArrow.addEventListener("click", () => {
    moveToSection(middleSection);
});

// 뒷부분 좌우 이동
leftArrow.addEventListener("click", () => {
    backSection.scrollBy({
        left: -backSection.clientWidth * 0.5,
        behavior: "smooth"
    });
});

backRightArrow.addEventListener("click", () => {
    backSection.scrollBy({
        left: backSection.clientWidth * 0.5,
        behavior: "smooth"
    });
});

// 엔딩 → 처음 표지
endingDot.addEventListener("click", () => {
    moveToSection(frontSection);

    requestAnimationFrame(() => {
        frontSection.scrollLeft = 0;

        updateArrowVisibility();
    });
});

// 이미지 로딩 후 버튼 위치 확인
lastPage.addEventListener("load", () => {
    positionDownArrow();
    updateDownArrow();
});

endingPage.addEventListener("load", updateEndingDot);

// 최초 표시
positionDownArrow();
updateArrowVisibility();

// 책 설명 움직임
const bookDescription =
    document.querySelector(".book-description");

frontSection.addEventListener("scroll", () => {
    if (!bookDescription) return;

    const distance = frontSection.scrollLeft;

    bookDescription.style.transform =
        `translateX(-${distance * 0.4}px)`;
});

/* =====================================
   모바일 전용 터치 스크롤
===================================== */

let swipeStartX = 0;
let swipeStartY = 0;

bookView.addEventListener("touchstart", function(e) {
    if (!mobileQuery.matches) return;

    swipeStartX = e.touches[0].clientX;
    swipeStartY = e.touches[0].clientY;

}, { passive: true, capture: true });

bookView.addEventListener("touchend", function(e) {
    if (!mobileQuery.matches) return;
    if (!e.changedTouches.length) return;

    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;

    const moveX = endX - swipeStartX;
    const moveY = endY - swipeStartY;

    if (Math.abs(moveY) < 50) return;
    if (Math.abs(moveX) > Math.abs(moveY)) return;

    // 위로 스와이프
    if (moveY < 0) {

        // 앞부분 → 중간
        if (currentSection === frontSection) {
            const maxScroll =
                frontSection.scrollWidth -
                frontSection.clientWidth;

            const isLast =
                frontSection.scrollLeft >= maxScroll - 80;

            if (isLast) {
                moveToSection(middleSection);
            }
        }

        // 중간 → 뒷부분
        else if (currentSection === middleSection) {
            moveToSection(backSection);

            requestAnimationFrame(() => {
                setBackStart();
            });
        }
    }

    // 아래로 스와이프
    else if (moveY > 0) {

        // 중간 → 앞부분
        if (currentSection === middleSection) {
            moveToSection(frontSection);
        }

        // 뒷부분 → 중간
        else if (currentSection === backSection) {
            moveToSection(middleSection);
        }
    }

}, { passive: true, capture: true });
