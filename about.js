const wideLayout = window.matchMedia("(min-width: 768px)");

function resizeIcons() {
  const scale = wideLayout.matches ? document.documentElement.clientWidth / 1920 : 1;
  document.documentElement.style.setProperty("--about-icon-scale", String(scale));
}

window.addEventListener("resize", resizeIcons);
resizeIcons();

const options = document.querySelector(".curator-options");
const purposes = [...options.querySelectorAll('input[name="purpose"]')];
const media = [...options.querySelectorAll('input[name="medium"]')];
const title = document.querySelector("#result-title");
const subtitle = document.querySelector("#result-subtitle");
const copy = document.querySelector("#result-copy");
const image = document.querySelector(".result-image img");
const link = document.querySelector(".result-link");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const resultContent = [title.parentElement, image, copy];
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
  image: "assets/about-10627-1.png",
  link: "#kit-monthly",
};
const study = {
  title: "학습 기록 다이어리 구성",
  copy: "주간 계획, 학습용 속지와 도트를 한 권에 모아 배운 내용과 복습 일정을 이어가 보세요.",
  image: "assets/about-10627-2.png",
  link: "#kit-study",
};
const archive = {
  title: "취향 아카이브 속지 조합",
  copy: "무지와 도트에 좋아하는 순간을 기록하고, 작은 종이와 사진은 포켓에 모아 보세요.",
  image: "assets/about-10627-3.png",
  link: "#kit-archive",
};

function updateRecommendation() {
  const choices = purposes.filter((input) => input.checked);
  const chosen = new Set(choices.map((input) => input.value));
  const topics = choices.map((input) => input.nextElementSibling.textContent);
  const medium = media.find((input) => input.checked).value;
  const paper = chosen.has("6") || chosen.has("1") ? study : chosen.has("4") || chosen.has("2") ? archive : monthly;
  let recommendation;
  if (medium === "paper") {
    recommendation = { ...paper, subtitle: "FOCUS DESK | B6 아날로그 기록" };
  } else if (medium === "both") {
    recommendation = {
      title: "종이와 화면에 이어가는 기록",
      subtitle: "FOCUS DESK + TIMELAB",
      copy: `${paper.title}으로 생각을 손으로 남기고, 일정과 목표는 TimeLab에서도 돌아보세요.`,
      image: "assets/about-10428-2.png",
      link: "#focus-desk",
    };
  } else {
    recommendation = {
      title: "간편한 휴대, 디지털로 정리하는 기록",
      subtitle: "TIMELAB | 2027 습관 트래커 다이어리",
      copy: "일정과 습관을 한곳에 정리하고, 시간에 따라 쌓인 일상의 변화를 화면에서 살펴보세요.",
      image: "assets/about-10541-2.png",
      link: "#timelab-link",
    };
  }
  title.textContent = recommendation.title;
  subtitle.textContent = recommendation.subtitle;
  copy.textContent = topics.length ? `${topics.join(" · ")}에 맞춘 구성이에요. ${recommendation.copy}` : recommendation.copy;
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
