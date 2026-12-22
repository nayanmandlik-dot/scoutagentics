function goToSlide(index) {
            const carousel = bootstrap.Carousel.getOrCreateInstance(document.getElementById('successCarousel'));
            carousel.to(index);
        }
        document.getElementById('successCarousel').addEventListener('slid.bs.carousel', function (e) {
            document.querySelectorAll('.success-dot').forEach((d, i) => d.classList.toggle('active', i === e.to));
        });