const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.style.background = '#e0b36b';
    header.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
  } else {
    header.style.background = '#eac37d';
    header.style.boxShadow = 'none';
  }
});
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('small');
    } else {
        navbar.classList.remove('small');
    }
});
// Open modal
const imgs = document.querySelectorAll(".gallery-img");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const closeModal = document.querySelector(".modal-close");

imgs.forEach(img => {
    img.addEventListener("click", () => {
        modal.style.display = "flex";
        modalImg.src = img.src;
    });
});

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

// Close when clicking outside
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
});

