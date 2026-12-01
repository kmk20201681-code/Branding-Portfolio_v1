const filters = [...document.querySelectorAll("[data-filter]")];
const productCards = [...document.querySelectorAll("[data-product]")];
const productNote = document.querySelector(".product-note");
const filterCopy = [
  "큰 일정부터 하루의 계획까지 이어서 정리하고 싶을 때",
  "생각과 아이디어를 나에게 맞는 레이아웃에 담고 싶을 때",
  "매일의 계획과 목표를 한곳에 정리하고 싶을 때",
  "속지와 액세서리를 골라 내 방식대로 구성하고 싶을 때",
];
const featuredProducts = [[], [1], [0, 1], [2, 3]];

filters.forEach((filter, index) => {
  filter.addEventListener("click", () => {
    filters.forEach((button) => button.setAttribute("aria-pressed", String(button === filter)));
    productCards.forEach((card, cardIndex) => {
      card.classList.toggle("is-highlighted", featuredProducts[index].includes(cardIndex));
    });
    productNote.textContent = filterCopy[index];
  });
});

const slides = [
  {
    label: "01 / START",
    title: "처음 시작하는 기록",
    description: ["무엇부터 준비할지 고민된다면", "바인더와 기본 속지로 시작해보세요"],
    image: "assets/section-10206-2.png",
    alt: "바인더와 기본 속지 구성",
    link: "#inserts",
  },
  {
    label: "02 / PERSONALIZE",
    title: "나에게 맞는 기록",
    description: ["일정과 생각을 정리하는 속지를 골라", "나에게 맞는 페이지를 구성해보세요"],
    image: "assets/section-10141-3.png",
    alt: "다양한 레이아웃의 기록용 속지",
    link: "#products",
  },
  {
    label: "03 / CONTINUE",
    title: "기록을 이어가는 도구",
    description: ["손에 닿는 색과 소재를 골라", "내 일상에 맞는 기록을 이어가보세요"],
    image: "assets/section-10128-5.png",
    alt: "세 가지 색의 패브릭 다이어리",
    link: "#shop",
  },
];
const slideControls = document.querySelector(".slide-controls");
const slideButtons = [...slideControls.querySelectorAll("button")];
const slideIndex = document.querySelector(".slide-index");
const slideTitle = document.querySelector("#recommendation-title");
const slideCopy = document.querySelector(".slide-copy");
const slideImage = document.querySelector(".recommendation-photo");
const slideLink = document.querySelector(".slide-link");

slideButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    const slide = slides[index];
    slideIndex.textContent = slide.label;
    slideTitle.textContent = slide.title;
    slideCopy.replaceChildren(slide.description[0], document.createElement("br"), slide.description[1]);
    slideImage.src = slide.image;
    slideImage.alt = slide.alt;
    slideLink.href = slide.link;
    slideControls.classList.toggle("is-custom", index !== 0);
    slideButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
  });
});

const desktop = window.matchMedia("(min-width: 768px)");

const scrollCue = document.querySelector(".scroll-link");

function stopScrollCue() {
  if (window.scrollY <= 0) return;
  scrollCue.classList.add("has-scrolled");
  window.removeEventListener("scroll", stopScrollCue);
}

window.addEventListener("scroll", stopScrollCue, { passive: true });
stopScrollCue();

function resizeIcons() {
  const scale = desktop.matches ? document.documentElement.clientWidth / 1920 : 1;
  document.documentElement.style.setProperty("--icon-scale", String(scale));
}

window.addEventListener("resize", resizeIcons);
resizeIcons();

const textures = document.querySelector(".texture-stack");
if (desktop.matches) {
  textures.scrollTop = (textures.scrollHeight - textures.clientHeight) / 2;
}

function updateTextureEdges() {
  const remaining = textures.scrollHeight - textures.clientHeight - textures.scrollTop;
  textures.toggleAttribute("data-more-above", textures.scrollTop > 1);
  textures.toggleAttribute("data-more-below", remaining > 1);
}

textures.addEventListener("scroll", updateTextureEdges, { passive: true });
window.addEventListener("resize", updateTextureEdges);
updateTextureEdges();

const weeklyToggle = document.querySelector("#weekly-toggle");
const weeklyInsert = document.querySelector("#weekly-insert");

weeklyToggle.addEventListener("click", () => {
  weeklyInsert.hidden = !weeklyInsert.hidden;
  weeklyToggle.setAttribute("aria-expanded", String(!weeklyInsert.hidden));
});
