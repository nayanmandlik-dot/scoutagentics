document.addEventListener("DOMContentLoaded", function() {
    var carouselElement = document.getElementById('testimonialCarousel');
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
    toggleCarousel();
    window.addEventListener('resize', toggleCarousel);
});