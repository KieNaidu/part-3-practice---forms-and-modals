// accordion.js
document.addEventListener('DOMContentLoaded', function () {
  const accButtons = document.querySelectorAll('.accordion');

  accButtons.forEach(btn => {
    btn.addEventListener('click', function () {
      this.classList.toggle('active');
      const panel = this.nextElementSibling;

      // If open, collapse
      if (panel.style.maxHeight) {
        panel.style.maxHeight = null;
      } else {
        // open (set to scrollHeight so it grows to fit content)
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });
});
