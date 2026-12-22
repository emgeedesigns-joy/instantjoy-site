const INSTAGRAM_URL = "https://www.instagram.com/instantjoy.ai";
const CONTACT_EMAIL = "instantjoy@emgeedesigns.com";

(function () {
  document.querySelectorAll("[data-instagram-link]").forEach(function (el) {
    el.setAttribute("href", INSTAGRAM_URL);
  });

  document.querySelectorAll("[data-contact-email]").forEach(function (el) {
    el.setAttribute("href", "mailto:" + CONTACT_EMAIL);
    el.textContent = CONTACT_EMAIL;
  });

  var params = new URLSearchParams(window.location.search);
  if (params.get("go") === "ig") {
    var banner = document.getElementById("redirect-notice");
    if (banner) {
      banner.hidden = false;
    }
    window.setTimeout(function () {
      window.location.assign(INSTAGRAM_URL);
    }, 2000);
  }
})();
