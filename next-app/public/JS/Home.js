function showFeature(featureNumber, element, containerId) {
    var container = document.getElementById(containerId);
    var features = container.querySelectorAll('.feature');
    features.forEach(function (feature) {
       feature.classList.remove('active');
    });
    container.querySelector('#' + containerId + '-feature' + featureNumber).classList.add('active');
    var links = container.querySelectorAll('.feature-links a');
    links.forEach(function (link) {
       link.classList.remove('active-link');
    });
    element.classList.add('active-link');
 }


 /*
   document.addEventListener('mouseout', function(event) {
       if (!event.toElement && !event.relatedTarget && event.clientY <= 0) {
           document.getElementById('exitPopup').style.display = 'flex';
       }
   });
 
   document.getElementById('exitPopup').addEventListener('click', function(event) {
       if (event.target === this) {
           this.style.display = 'none';
       }
   });
  */
 
 //scroll top 
 
 document.addEventListener("DOMContentLoaded", function () {
    var gotoTop = document.getElementById("gotoTop");
 
    window.addEventListener("scroll", function () {
       if (window.scrollY > 300) {
          gotoTop.classList.add("show");
       } else {
          gotoTop.classList.remove("show");
       }
    });
 
    gotoTop.addEventListener("click", function () {
       window.scrollTo({
          top: 0,
          behavior: "smooth"
       });
    });
 });
