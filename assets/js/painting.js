
const images = Array.from(
    document.querySelectorAll(".painting-img")
);

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

let currentIndex = 0;


// 이미지 확대
function showImage(index) {

    currentIndex = (index + images.length) % images.length;

    const currentImage = images[currentIndex];

    lightboxImg.src = currentImage.src;

    // 해당 이미지 아래 캡션 가져오기
    const caption = currentImage.parentElement.querySelector(
        ".painting-caption"
    );

    lightboxCaption.textContent = caption
        ? caption.textContent
        : "";

    lightbox.style.display = "flex";

    document.body.style.overflow = "hidden";
}


// 이미지 닫기
function closeLightbox() {

    lightbox.style.display = "none";

    document.body.style.overflow = "";
}


// 이미지 클릭
images.forEach((img, index) => {

    img.addEventListener("click", () => {
        showImage(index);
    });

});


// 이전 이미지
document.getElementById("prev-btn").addEventListener("click", () => {
    showImage(currentIndex - 1);
});


// 다음 이미지
document.getElementById("next-btn").addEventListener("click", () => {
    showImage(currentIndex + 1);
});


// 닫기 버튼
document.getElementById("close-btn").addEventListener("click", closeLightbox);


// 배경 클릭하면 닫기
lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {
        closeLightbox();
    }

});


// 키보드 조작
document.addEventListener("keydown", (e) => {

    if (lightbox.style.display !== "flex") return;

    if (e.key === "ArrowRight") {
        showImage(currentIndex + 1);
    }

    if (e.key === "ArrowLeft") {
        showImage(currentIndex - 1);
    }

    if (e.key === "Escape") {
        closeLightbox();
    }

});
