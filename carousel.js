document.addEventListener("DOMContentLoaded", () => {
  const carousels = document.querySelectorAll(".carousel");

  carousels.forEach(carousel => {
    const booksContainer = carousel.querySelector(".books");
    const leftBtn = carousel.querySelector(".arrow.left");
    const rightBtn = carousel.querySelector(".arrow.right");
    const viewport = carousel.querySelector(".carousel-viewport");

    const scrollByBooks = 4;
    const bookWidth = 320; // 300px + 20px de gap
    let position = 0;

    const totalBooks = booksContainer.children.length;
    const maxSteps = Math.ceil(totalBooks / scrollByBooks);
    const maxPosition = (maxSteps - 1) * scrollByBooks * bookWidth;

    function scrollTo(positionValue) {
      booksContainer.style.transform = `translateX(-${positionValue}px)`;
    }

    function scrollRight() {
      if (position >= maxPosition) {
        position = 0;
      } else {
        position += scrollByBooks * bookWidth;
      }
      scrollTo(position);
    }

    function scrollLeft() {
      if (position <= 0) {
        position = maxPosition;
      } else {
        position -= scrollByBooks * bookWidth;
      }
      scrollTo(position);
    }

    rightBtn.addEventListener("click", scrollRight);
    leftBtn.addEventListener("click", scrollLeft);

    // Autoplay para cada carrossel
    let autoplay = setInterval(scrollRight, 200000);
    viewport.addEventListener("mouseenter", () => clearInterval(autoplay));
    viewport.addEventListener("mouseleave", () => {
      autoplay = setInterval(scrollRight, 200000);
    });
  });
});
