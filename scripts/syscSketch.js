
const triggers = document.querySelectorAll(".cowbub");
const video = document.getElementById("bg-video");

triggers.forEach(trigger => {
  trigger.addEventListener("mouseenter", () => {
  
    if (trigger.dataset.color) {
    document.body.style.setProperty(
      "--bg-color",
      trigger.dataset.color
    );
  }

  if (trigger.dataset.video) {
    video.src = trigger.dataset.video;
    video.currentTime = 0
    video.play();

    document.body.classList.add("video-active");
    document.body.classList.remove("bg-active");
  }
  
  else if (trigger.dataset.bg) {
    document.body.style.setProperty(
      "--bg-image",
      `url(${trigger.dataset.bg})`
    );

    document.body.classList.add("bg-active");
    document.body.classList.remove("video-active");
  }
  });

  trigger.addEventListener("mouseleave", () => {
    if (![...triggers].some(t => t.matches(":hover"))) {
      video.pause();
      document.body.classList.remove("bg-active", "video-active");
    }
  });
});