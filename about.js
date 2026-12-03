const options = document.querySelector(".curator-options");
const purposes = [...options.querySelectorAll('input[name="purpose"]')];
const media = [...options.querySelectorAll('input[name="medium"]')];
const title = document.querySelector("#result-title");
const subtitle = document.querySelector("#result-subtitle");
const copy = document.querySelector("#result-copy");
const image = document.querySelector(".result-image img");
const selection = document.querySelector("#result-selection");
const theme = document.querySelector("#result-theme");
const link = document.querySelector(".result-link");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const resultContent = [title.parentElement, image, theme];
let resultAnimations = [];

function animateRecommendation() {
  resultAnimations.forEach((animation) => animation.cancel());
  resultAnimations = reducedMotion.matches ? [] : resultContent.map((element) => element.animate(
    [{ opacity: 0.55 }, { opacity: 1 }],
    { duration: 180, easing: "ease-out" },
  ));
}

reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) resultAnimations.forEach((animation) => animation.cancel());
});

const monthly = {
  title: "월별 회고 기록 구성",
  copy: "월간 속지와 무지에 한 달의 생각을 정리하고, 인덱스로 다시 찾고 싶은 기록을 표시해 보세요.",
  image: "assets/brand-monthly.png",
  link: "#kit-monthly",
};
const study = {
  title: "학습 기록 다이어리 구성",
  copy: "주간 계획, 학습용 속지와 도트를 한 권에 모아 배운 내용과 복습 일정을 이어가 보세요.",
  image: "assets/brand-study.png",
  link: "#kit-study",
};
const archive = {
  title: "취향 아카이브 속지 조합",
  copy: "무지와 도트에 좋아하는 순간을 기록하고, 작은 종이와 사진은 포켓에 모아 보세요.",
  image: "assets/brand-taste.png",
  link: "#kit-archive",
};

const purposeDisplayOrder = ["0", "5", "1", "2", "3", "4", "6", "7"];

function updateRecommendation() {
  const choices = purposes.filter((input) => input.checked);
  const chosen = new Set(choices.map((input) => input.value));
  const topics = choices.sort((first, second) =>
    purposeDisplayOrder.indexOf(first.value) - purposeDisplayOrder.indexOf(second.value)
  ).map((input) => input.nextElementSibling.textContent);
  const medium = media.find((input) => input.checked).value;
  const paper = chosen.has("6") || chosen.has("1") ? study : chosen.has("4") || chosen.has("2") ? archive : monthly;
  let recommendation;
  if (medium === "paper") {
    recommendation = { ...paper, subtitle: "FOCUS DESK / B6", theme: "손으로 남기는 기록" };
  } else if (medium === "both") {
    recommendation = {
      title: "종이와 화면에 이어가는 기록",
      subtitle: "FOCUS DESK + TIMELAB",
      theme: "종이와 화면의 기록",
      copy: `${paper.title}으로 생각을 손으로 남기고, 일정과 목표는 TimeLab에서도 돌아보세요.`,
      image: "assets/brand-two-ways.png",
      link: "#focus-desk",
    };
  } else {
    recommendation = {
      title: "2027 습관 트래커 다이어리",
      subtitle: "TIMELAB / MONTHLY & HABIT",
      theme: "일상과 성장의 기록",
      copy: "하루의 기록부터 목표와 월별 회고까지, 한 곳에.",
      image: "assets/brand-recommendation.png",
      link: "#timelab-link",
    };
  }
  title.textContent = recommendation.title;
  subtitle.textContent = recommendation.subtitle;
  copy.textContent = recommendation.copy;
  theme.textContent = recommendation.theme;
  selection.textContent = topics.length ? topics.join(" · ") : "선택한 기록 목적이 없어요";
  image.src = recommendation.image;
  image.alt = recommendation.title;
  link.href = recommendation.link;
  animateRecommendation();
}

options.addEventListener("change", updateRecommendation);
document.querySelector(".curator-reset").addEventListener("click", () => {
  purposes.forEach((input) => { input.checked = false; });
  media.forEach((input) => { input.checked = input.value === "digital"; });
  updateRecommendation();
});

const pack = document.querySelector(".about-packs");
const packCovers = [...pack.querySelectorAll(".pack-thumbnails button")];
const packImage = pack.querySelector(".pack-image");
const packCount = pack.querySelector(".pack-count");
const packStatus = pack.querySelector(".pack-status");
const decreaseQuantity = pack.querySelector('[data-quantity="-1"]');
const accessoryList = pack.querySelector(".pack-accessories");
const accessoryButtons = [...accessoryList.querySelectorAll("button")];
const scrollButtons = [...pack.querySelectorAll("[data-scroll]")];
const cart = new Map();

function selectPackCover(cover) {
  packCovers.forEach((button) => button.setAttribute("aria-pressed", String(button === cover)));
  packImage.src = cover.querySelector("img").getAttribute("src");
  packImage.alt = `${cover.getAttribute("aria-label")} 색상 Damori 다이어리`;
}

function selectLinkedCover() {
  const cover = packCovers.find((button) => `#${button.id}` === window.location.hash);
  if (cover) selectPackCover(cover);
}

packCovers.forEach((cover) => cover.addEventListener("click", () => selectPackCover(cover)));
window.addEventListener("hashchange", selectLinkedCover);
link.addEventListener("click", () => {
  const cover = packCovers.find((button) => `#${button.id}` === link.hash);
  if (cover) selectPackCover(cover);
});
selectLinkedCover();

pack.querySelectorAll("[data-quantity]").forEach((button) => {
  button.addEventListener("click", () => {
    const quantity = Math.max(1, Number(packCount.value) + Number(button.dataset.quantity));
    packCount.value = quantity;
    decreaseQuantity.disabled = quantity === 1;
  });
});

function togglePackButton(button, activeSymbol, inactiveSymbol) {
  const active = button.getAttribute("aria-pressed") !== "true";
  button.setAttribute("aria-pressed", String(active));
  button.textContent = active ? activeSymbol : inactiveSymbol;
}

const favorite = pack.querySelector(".pack-favorite");
favorite.addEventListener("click", () => togglePackButton(favorite, "♥", "♡"));
accessoryButtons.forEach((button) => {
  button.addEventListener("click", () => togglePackButton(button, "✓", "+"));
});

pack.querySelector(".pack-add").addEventListener("click", () => {
  const cover = packCovers.find((button) => button.getAttribute("aria-pressed") === "true");
  const color = cover.getAttribute("aria-label");
  const quantity = Number(packCount.value);
  cart.set(color, (cart.get(color) ?? 0) + quantity);
  const selectedAccessories = accessoryButtons.filter((button) => button.getAttribute("aria-pressed") === "true");
  selectedAccessories.forEach((button) => {
    const product = button.closest("li").querySelector("h4").textContent;
    cart.set(product, (cart.get(product) ?? 0) + 1);
    togglePackButton(button, "✓", "+");
  });
  const total = [...cart.values()].reduce((sum, count) => sum + count, 0);
  packStatus.textContent = `${color} 다이어리 ${quantity}개와 액세서리 ${selectedAccessories.length}개를 담았어요. 장바구니 총 ${total}개`;
});

function updateAccessoryControls() {
  scrollButtons[0].disabled = accessoryList.scrollLeft <= 1;
  scrollButtons[1].disabled = accessoryList.scrollLeft + accessoryList.clientWidth >= accessoryList.scrollWidth - 1;
}

scrollButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = accessoryList.firstElementChild.getBoundingClientRect();
    const gap = parseFloat(getComputedStyle(accessoryList).columnGap);
    accessoryList.scrollBy({
      left: Number(button.dataset.scroll) * (card.width + gap),
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
  });
});
accessoryList.addEventListener("scroll", updateAccessoryControls, { passive: true });
new ResizeObserver(updateAccessoryControls).observe(accessoryList);
updateAccessoryControls();

const sectionAnimations = new Set();

function playSectionReveal(element, { distance, duration, delay = 0 }) {
  const offset = window.matchMedia("(max-width: 767px)").matches ? distance / 2 : distance;
  const animation = element.animate(
    [
      { opacity: 0, translate: `0 ${offset}px` },
      { opacity: getComputedStyle(element).opacity, translate: "none" },
    ],
    { duration, delay, easing: "ease-out", fill: "backwards" },
  );
  sectionAnimations.add(animation);
  const forgetAnimation = () => sectionAnimations.delete(animation);
  animation.finished.then(forgetAnimation, forgetAnimation);
}

function sectionHasAnchor(element) {
  const target = document.querySelector(":target");
  return target && element.closest("section").contains(target);
}

if ("IntersectionObserver" in window) {
  const collage = document.querySelector(".origin-collage");
  const timeLabImage = document.querySelector(".about-link-photo");
  const reveals = new Map([
    [collage, () => {
      collage.querySelectorAll("img").forEach((image, index) => {
        playSectionReveal(image, { distance: 8, duration: 320, delay: index * 70 });
      });
    }],
    [timeLabImage, () => playSectionReveal(timeLabImage, { distance: 8, duration: 320 })],
  ]);
  document.querySelectorAll(".about-challenges li > div").forEach((label, index) => {
    reveals.set(label, () => playSectionReveal(label, { distance: 6, duration: 260, delay: index * 50 }));
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ intersectionRatio, target }) => {
      if (intersectionRatio < .2) return;
      observer.unobserve(target);
      if (!reducedMotion.matches && !sectionHasAnchor(target)) reveals.get(target)();
    });
  }, { threshold: .2 });
  reveals.forEach((reveal, element) => observer.observe(element));
}

reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) sectionAnimations.forEach((animation) => animation.cancel());
});
window.addEventListener("hashchange", () => {
  sectionAnimations.forEach((animation) => {
    if (sectionHasAnchor(animation.effect.target)) animation.cancel();
  });
});
