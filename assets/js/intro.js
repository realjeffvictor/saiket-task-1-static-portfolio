document.addEventListener("DOMContentLoaded", () => {
  const introStage = document.getElementById("introStage");
  const destination = "portfolio.html";
  let leaving = false;

  const openPortfolio = () => {
    if (leaving) return;
    leaving = true;

    if (introStage) {
      introStage.classList.add("is-fading");
    }

    window.setTimeout(() => {
      window.location.replace(destination);
    }, 650);
  };

  // Stay visible for ~2.6s, then fade out into portfolio.html
  const timer = window.setTimeout(openPortfolio, 2600);

  // Allow tap/click to skip straight into the fade transition
  document.addEventListener("click", () => {
    window.clearTimeout(timer);
    openPortfolio();
  });
});
