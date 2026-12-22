const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const accordionItem = header.parentElement;
      const accordionContent = accordionItem.querySelector('.accordion-content');

      // Close all accordion items
      accordionHeaders.forEach(header => {
        const item = header.parentElement;
        const content = item.querySelector('.accordion-content');
        if (content !== accordionContent && window.getComputedStyle(content).display === 'block') {
          content.style.display = 'none';
          header.querySelector('.dropdown-icon').style.transform = 'rotate(0deg)';
        }
      });

      // Toggle accordion content visibility
      if (window.getComputedStyle(accordionContent).display === 'none') {
        accordionContent.style.display = 'block';
        header.querySelector('.dropdown-icon').style.transform = 'rotate(180deg)';
      } else {
        accordionContent.style.display = 'none';
        header.querySelector('.dropdown-icon').style.transform = 'rotate(0deg)';
      }
    });
  });