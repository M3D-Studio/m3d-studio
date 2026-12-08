// III-Loading 
const hidePreloader = () => {
  const preloader = document.getElementById("preloader");
  if (!preloader || preloader.dataset.closing) return;
  preloader.dataset.closing = "true";

  setTimeout(() => {
    preloader.classList.add("is-hidden");
    preloader.addEventListener(
      "transitionend",
      () => preloader.remove(),
      { once: true }
    );
  }, 400);
};

if (document.readyState === "complete") {
  hidePreloader();
} else {
  window.addEventListener("load", hidePreloader);
}

setTimeout(hidePreloader, 7000);