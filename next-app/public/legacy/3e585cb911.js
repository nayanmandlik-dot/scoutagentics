function activateFeature(clickedFeature) 
       {
             document.querySelectorAll('.feature-box').forEach(box => 
            {
                box.classList.remove('active'); 
            }
            );
             clickedFeature.classList.add('active');
       }
             function navigateToFeature(sectionId) 
       {
             document.querySelector(sectionId).scrollIntoView({ behavior: 'smooth' }); 
       }