let index = 0;

const images = document.querySelectorAll(".slider img");
const dots = document.querySelectorAll(".dots span");

function showSlide(i) {
  images.forEach(img => img.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));

  images[i].classList.add("active");
  dots[i].classList.add("active");
}

function next() {
  index = (index + 1) % images.length;
  showSlide(index);
}

function prev() {
  index = (index - 1 + images.length) % images.length;
  showSlide(index);
}

function goTo(i) {
  index = i;
  showSlide(index);
}