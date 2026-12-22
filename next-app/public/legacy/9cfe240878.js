$(document).ready(function () {
          const slideContents = [
            {
              title: "Continuous Improvement Cycles",
              description: "Integrates with ITIL methodologies, supporting ongoing service improvements through structured feedback loops."
            },
            {
              title: "Streamline Your Network with Advanced Monitoring",
              description: "Effortlessly manage and monitor your entire IT infrastructure in real time with our intuitive, user-friendly dashboard"
            },
            {
              title: "Seamless Mobile Insights at Your Fingertips",
              description: "Access real-time data and manage your network effortlessly from anywhere with our powerful mobile monitoring tools."
            },
            {
              title: "Real-Time Data, Anytime, Anywhere",
              description: "Empower your business decisions with live analytics and seamless mobile connectivity for on-the-go monitoring."
            },
            {
              title: "Stay Connected to Critical Metrics",
              description: "Gain immediate visibility into performance and data trends through a dynamic, user-friendly interface"
            }
          ];
          $(".slider").slick({
            infinite: true,
            slidesToShow: 3,
            slidesToScroll: 1,
            speed: 500,
            autoplaySpeed: 2000,
            infinite: true,
            autoplay: true ,
            centerMode: true,
            centerPadding: "0",
            pauseOnHover: false,
            pauseOnFocus: false
          });
          $(".slider").on('afterChange', function(event, slick, currentSlide) {
            $("#ai-title").text(slideContents[currentSlide].title);
            $("#ai-description").html(slideContents[currentSlide].description);
          });
        });
  $slider.on('afterChange', function() {
    $slider.slick('slickPlay');
  });