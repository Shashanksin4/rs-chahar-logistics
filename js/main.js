(function () {
  const slides = document.querySelectorAll(".slide");
  const dotsWrap = document.querySelector(".dots");
  let index = 0;
  let timer;

  function show(next) {
    if (!slides.length) return;
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === index));
    if (!dotsWrap) return;
    dotsWrap.querySelectorAll("button").forEach((dot, i) => {
      dot.classList.toggle("is-active", i === index);
      dot.setAttribute("aria-current", i === index ? "true" : "false");
    });
  }

  function start() {
    clearInterval(timer);
    timer = setInterval(() => show(index + 1), 6500);
  }

  if (slides.length && dotsWrap) {
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", "Show slide " + (i + 1));
      dot.addEventListener("click", () => {
        show(i);
        start();
      });
      dotsWrap.appendChild(dot);
    });
    show(0);
    start();
    document.querySelector(".hero-prev")?.addEventListener("click", () => {
      show(index - 1);
      start();
    });
    document.querySelector(".hero-next")?.addEventListener("click", () => {
      show(index + 1);
      start();
    });
  }

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  const form = document.querySelector(".enquiry-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const message = String(data.get("message") || "").trim();
    const note = form.querySelector(".form-note");
    if (!name || !email || !message) {
      note.textContent = "Add your name, email, and message.";
      return;
    }
    const body = encodeURIComponent(
      "Name: " + name + "\nEmail: " + email + "\nPhone: " + phone + "\n\n" + message
    );
    window.location.href =
      "mailto:info@rschaharlogistics.com?subject=" +
      encodeURIComponent("Shipment enquiry from " + name) +
      "&body=" +
      body;
    note.textContent = "Your email app should open with this enquiry.";
  });

  const calc = document.querySelector(".cbm-form");
  calc?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(calc);
    const length = Number(data.get("length"));
    const width = Number(data.get("width"));
    const height = Number(data.get("height"));
    const qty = Number(data.get("qty") || 1);
    const result = calc.querySelector(".cbm-result");
    if (![length, width, height, qty].every((n) => n > 0)) {
      result.textContent = "Enter length, width, height, and quantity greater than zero.";
      return;
    }
    const cbm = length * width * height * qty;
    result.textContent = "Estimated volume: " + cbm.toFixed(3) + " CBM.";
  });
})();
