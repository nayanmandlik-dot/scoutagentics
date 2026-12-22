// Update image based on accordion click
    document.querySelectorAll('.accordion-button').forEach(button => {
        button.addEventListener('click', function () {
            const imgSrc = this.getAttribute('data-img');
            const imgId = this.getAttribute('data-target-img');
            const img = document.getElementById(imgId);
            if (img && imgSrc) {
                img.src = imgSrc;
            }
        });
    });