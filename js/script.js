const container = document.getElementById("arena-images");
const channel = container.dataset.channel;

const url = `https://api.are.na/v3/channels/${channel}/contents?per=100&sort=position_asc`;

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

let images = [];
let currentIndex = 0;


// 이미지 확대하기
function showImage(index) {

    currentIndex = (index + images.length) % images.length;

    lightboxImg.src = images[currentIndex].src;

    lightbox.style.display = "flex";

    document.body.style.overflow = "hidden";
}


// 이미지 닫기
function closeLightbox() {

    lightbox.style.display = "none";

    document.body.style.overflow = "";
}


// Are.na 이미지 불러오기
fetch(url)
    .then(response => response.json())
    .then(data => {

        data.data.forEach(block => {

            if (block.type !== "Image") return;

            const item = document.createElement("div");
            item.className = "arena-item";

            const img = document.createElement("img");

            img.src = block.image.large.src || block.image.src;
            img.alt = block.title || "";
            img.loading = "lazy";
            img.decoding = "async";

            item.appendChild(img);
            container.appendChild(item);

            // 이미지 목록 저장
            images.push({
                src: img.src
            });

            // 이미지 클릭하면 확대
            const index = images.length - 1;

            img.addEventListener("click", () => {
                showImage(index);
            });


            // 벽돌식 배치
            function resizeItem() {

                const rowHeight = 8;
                const gap = 15;

                const height = img.getBoundingClientRect().height;

                if (!height) return;

                const span = Math.ceil(
                    (height + gap) / (rowHeight + gap)
                );

                item.style.gridRowEnd = `span ${span}`;
            }

            img.addEventListener("load", resizeItem);

            if (img.complete && img.naturalHeight > 0) {
                resizeItem();
            }

            window.addEventListener("resize", resizeItem);

        });

    })
    .catch(error => console.log("Are.na 오류:", error));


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






