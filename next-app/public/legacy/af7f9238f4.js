// Select all accordion buttons
        const accordionButtons = document.querySelectorAll('.accordion-button');

        // Add an event listener for each accordion button
        accordionButtons.forEach(button => {
            button.addEventListener('click', function() {
                const imageUrl = this.getAttribute('data-img');
                const imageElement = document.getElementById('location-img');

                // Change the image src to the corresponding one
                imageElement.src = imageUrl;
            });
        });