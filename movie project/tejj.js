// Hero Slider
const homeImg = document.getElementById('homeimg');
const images = [
  "https://www.masala.com/wp-content/uploads/cloud/2025/05/08/Ishaan-Khatter-The-Royals-scaled.jpg",
  "https://4kwallpapers.com/images/walls/thumbs_3t/11504.jpg",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1950&q=80"
];
let currentIndex = 0;
homeImg.style.backgroundImage = `url("${images[currentIndex]}")`;

document.querySelector('.left-btn').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  homeImg.style.backgroundImage = `url("${images[currentIndex]}")`;
});

document.querySelector('.right-btn').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  homeImg.style.backgroundImage = `url("${images[currentIndex]}")`;
});

// Movie-row horizontal scroll
document.querySelectorAll('.movie-slider').forEach(slider => {
  const row = slider.querySelector('.movie-row');
  const leftBtn = slider.querySelector('.row-btn.left');
  const rightBtn = slider.querySelector('.row-btn.right');

  leftBtn.addEventListener('click', () => {
    row.scrollBy({ left: -300, behavior: 'smooth' });
  });

  rightBtn.addEventListener('click', () => {
    row.scrollBy({ left: 300, behavior: 'smooth' });
  });
});
