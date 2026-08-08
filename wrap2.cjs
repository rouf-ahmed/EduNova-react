const fs = require('fs');

let jsx = fs.readFileSync('src/components/raw_jsx.jsx', 'utf8');

const content = `import React, { useEffect } from 'react';

const LandingPage = () => {
  useEffect(() => {
    const $ = window.jQuery;
    if (!$) return;

    // Spinner
    const spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();

    // Initiate the wowjs
    if (window.WOW) {
        new window.WOW().init();
    }

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').css('top', '0px');
        } else {
            $('.sticky-top').css('top', '-100px');
        }
    });

    // Dropdown on mouse hover
    const $dropdown = $(".dropdown");
    const $dropdownToggle = $(".dropdown-toggle");
    const $dropdownMenu = $(".dropdown-menu");
    const showClass = "show";

    $(window).on("load resize", function () {
        if (this.matchMedia("(min-width: 992px)").matches) {
            $dropdown.hover(
                function () {
                    const $this = $(this);
                    $this.addClass(showClass);
                    $this.find($dropdownToggle).attr("aria-expanded", "true");
                    $this.find($dropdownMenu).addClass(showClass);
                },
                function () {
                    const $this = $(this);
                    $this.removeClass(showClass);
                    $this.find($dropdownToggle).attr("aria-expanded", "false");
                    $this.find($dropdownMenu).removeClass(showClass);
                }
            );
        } else {
            $dropdown.off("mouseenter mouseleave");
        }
    });

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.edunova-back-to-top').fadeIn('slow');
        } else {
            $('.edunova-back-to-top').fadeOut('slow');
        }
    });
    $('.edunova-back-to-top').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 1500, 'easeInOutExpo');
        return false;
    });

    // Header carousel
    if ($.fn.owlCarousel) {
        $(".edunova-header-carousel").owlCarousel({
            autoplay: true,
            smartSpeed: 1500,
            items: 1,
            dots: false,
            loop: true,
            nav: true,
            navText: [
                '<i class="bi bi-chevron-left"></i>',
                '<i class="bi bi-chevron-right"></i>'
            ]
        });

        // Testimonials carousel
        $(".edunova-testimonial-carousel").owlCarousel({
            autoplay: true,
            smartSpeed: 1000,
            center: true,
            margin: 24,
            dots: true,
            loop: true,
            nav: false,
            responsive: {
                0: { items: 1 },
                768: { items: 2 },
                992: { items: 3 }
            }
        });
    }

    // Video observer logic
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.play().catch(e => console.log('Autoplay prevented:', e));
            } else {
                entry.target.pause();
            }
        });
    }, { threshold: 0.5 });
    
    const videos = document.querySelectorAll('.edunova-note-video-media');
    videos.forEach(video => {
        video.pause();
        observer.observe(video);
    });

  }, []);

  return (
    <>
      ${jsx}
    </>
  );
};

export default LandingPage;`;

fs.writeFileSync('src/pages/LandingPage.jsx', content);
console.log('LandingPage.jsx rebuilt.');
