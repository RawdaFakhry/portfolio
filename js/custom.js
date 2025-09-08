// Fade-in animation for sections on scroll
document.addEventListener('DOMContentLoaded', function() {
  function revealSections() {
    var sections = document.querySelectorAll('.fade-section');
    var windowHeight = window.innerHeight;
    sections.forEach(function(section) {
      var sectionTop = section.getBoundingClientRect().top;
      if (sectionTop < windowHeight - 60) {
        section.classList.add('visible');
      }
    });
  }
  window.addEventListener('scroll', revealSections);
  revealSections();
});
(function ($) {

  "use strict";

  // COLOR MODE (يدعم الزر الثابت الجديد)
  $('.color-mode, .color-mode-fixed').click(function(){
    $('.color-mode-icon').toggleClass('active')
    $('body').toggleClass('dark-mode')
  })

    // HEADER
    $(".navbar").headroom();

    // PROJECT CAROUSEL
    $('.owl-carousel').owlCarousel({
    	items: 1,
	    loop:true,
	    margin:10,
	    nav:true
	});

    // SMOOTHSCROLL
    $(function() {
      $('.nav-link, .custom-btn-link').on('click', function(event) {
        var $anchor = $(this);
        $('html, body').stop().animate({
            scrollTop: $($anchor.attr('href')).offset().top - 49
        }, 1000);
        event.preventDefault();
      });
    });  

    // TOOLTIP
    $('.social-links a').tooltip();

})(jQuery);
