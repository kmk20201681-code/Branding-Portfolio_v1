(() => {
  const header = document.querySelector(".site-header[data-page]");
  const currentPage = header.dataset.page;
  const isHome = currentPage === "home";
  const home = isHome ? "" : "index.html";
  const links = [
    ["home", "HOME", isHome ? "#home" : home],
    ["brand", "BRAND", "about.html"],
    ["record", "RECORD", home + "#record"],
    ["digital", "DIGITAL", isHome ? "#inserts" : "#timelab"],
    ["products", "PRODUCTS", home + "#products"],
    ["shop", "SHOP", home + "#shop"],
  ];
  const menuLinks = links.map(([key, label, href]) => {
    const current = key === currentPage ? ' aria-current="page"' : "";
    return `<a href="${href}" data-menu="${key}"${current}>${label}</a>`;
  });

  header.innerHTML = `
    <a class="header-logo" href="${links[0][2]}">Damori</a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav">메뉴</button>
    <nav id="main-nav" aria-label="주 메뉴">${menuLinks.join("")}</nav>
  `;

  const button = header.querySelector(".menu-toggle");
  const navigation = header.querySelector("#main-nav");

  function setMenu(open) {
    button.setAttribute("aria-expanded", String(open));
    navigation.classList.toggle("is-open", open);
  }

  button.addEventListener("click", () => setMenu(button.getAttribute("aria-expanded") !== "true"));
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      button.focus();
    }
  });
  window.matchMedia("(min-width: 768px)").addEventListener("change", () => setMenu(false));
})();
