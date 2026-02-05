const triggers = document.querySelectorAll(".landBtn");

triggers.forEach(trigger => {
  trigger.addEventListener("mouseenter", () => {
    document.body.style.setProperty(
      "--bg-image",
      `url(${trigger.dataset.bg})`
    );

    document.body.style.setProperty(
      "--bg-size",
      trigger.dataset.size
    );

    document.body.style.setProperty(
      "--bg-color",
      trigger.dataset.color
    );

    document.body.classList.add("bg-active");
  });

  trigger.addEventListener("mouseleave", () => {
    if (![...triggers].some(t => t.matches(":hover"))) {
      document.body.classList.remove("bg-active");
    }
  });
});