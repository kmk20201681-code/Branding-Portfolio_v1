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
