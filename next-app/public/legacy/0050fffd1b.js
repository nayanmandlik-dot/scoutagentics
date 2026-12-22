document.addEventListener("DOMContentLoaded", function() {
    var carouselElement = document.getElementById('testimonialCarousel');
    if (!carouselElement) return; // not every page with this script has the carousel
    var carouselInstance = null;

    function toggleCarousel() {
        if (window.innerWidth < 768) {
            if (!carouselInstance) {
                carouselInstance = new bootstrap.Carousel(carouselElement);
            }
        } else {
            if (carouselInstance) {
                carouselInstance.dispose();
                carouselInstance = null;
            }
        }
    }

    // Initialize the carousel based on the current window size
    toggleCarousel();

    // Recheck on window resize
    window.addEventListener('resize', toggleCarousel);
});