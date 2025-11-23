// Floating animation for all gallery and about images
const floatImages = document.querySelectorAll('.animated-img');

floatImages.forEach(img => {
    let direction = 1;
    setInterval(() => {
        img.style.transform = `translateY(${direction * 5}px) rotate(${direction * 2}deg)`;
        direction *= -1;
    }, 1000);
});
