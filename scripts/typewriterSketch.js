document.addEventListener("DOMContentLoaded", () => {
  const elements = Array.from(document.querySelectorAll(".typewriter"));
  const buttons = document.querySelectorAll(".landBtn");

  function typeElement(el, speed = 40) {
    return new Promise(resolve => {
      const text = el.innerHTML; // preserves <br>
      el.innerHTML = "";
      el.classList.add("active");
      let i = 0;

      function type() {
        if (i < text.length) {
          el.innerHTML += text.charAt(i);
          i++;
          setTimeout(type, 80);
        } else {
          resolve();
        }
      }

      type();
    });
  }

  async function startTyping() {
    for (const el of elements) {
      const speed = el.dataset.speed || 40;
      await typeElement(el, speed);
    }

// This reveals the buttons after the typewriter finishes
    if (buttons) {
      buttons.forEach(btn => btn.classList.add("show"));
    }
  }

  startTyping();
});
