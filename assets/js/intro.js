// Wait until the intro page DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  const introStage = document.getElementById("introStage");
  const targetUrl = "index.html";
  let isNavigating = false;

  // Fade out the standalone page, then navigate to the portfolio
  const goToPortfolio = () => {
    if (isNavigating) return;
    isNavigating = true;

    if (introStage) {
      introStage.classList.add("is-fading");
    }

    window.setTimeout(() => {
      window.location.assign(targetUrl);
    }, 550);
  };

  // Auto-transition after a brief pause so the ember glow reads clearly
  const autoTimer = window.setTimeout(goToPortfolio, 2200);

  // Allow clicking anywhere or pressing Enter/Space to enter immediately
  document.addEventListener("click", () => {
    window.clearTimeout(autoTimer);
    goToPortfolio();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      window.clearTimeout(autoTimer);
      goToPortfolio();
    }
  });
});
