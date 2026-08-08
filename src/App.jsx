import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';

import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Contact from './pages/Contact';
import Team from './pages/Team';
import Testimonial from './pages/Testimonial';

import './styles/bootstrap.min.css';
import './styles/style.css';

function ScrollToTopAndInit() {
  const location = useLocation();
  const navType = useNavigationType();

  // Run only once on mount for WOW.js and other one-time inits
  useEffect(() => {
    if (window.WOW) {
      new window.WOW({ live: true }).init();
    }
  }, []);

  useEffect(() => {
    // Preserve browser native scroll restoration on first load/refresh and back/forward
    if (navType !== 'POP') {
        window.scrollTo(0, 0);
    }

    const $ = window.jQuery;
    if (!$) return;

    // Spinner
    setTimeout(function () {
        if ($('#spinner').length > 0) {
            $('#spinner').removeClass('show');
        }
    }, 1);

    // Sticky Navbar
    $(window).off('scroll.sticky').on('scroll.sticky', function () {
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

    $(window).off("load.dropdown resize.dropdown").on("load.dropdown resize.dropdown", function () {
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
    $(window).off('scroll.b2t').on('scroll.b2t', function () {
        if ($(this).scrollTop() > 300) {
            $('.edunova-back-to-top').fadeIn('slow');
        } else {
            $('.edunova-back-to-top').fadeOut('slow');
        }
    });
    $('.edunova-back-to-top').off('click').on('click', function () {
        $('html, body').animate({ scrollTop: 0 }, 1500, 'easeInOutExpo');
        return false;
    });

    // Destroy existing carousels before re-init to prevent duplication on route change
    if ($.fn.owlCarousel) {
        let $headerCarousel = $(".edunova-header-carousel");
        let $testimonialCarousel = $(".edunova-testimonial-carousel");
        
        if ($headerCarousel.length) {
            $headerCarousel.owlCarousel('destroy');
            $headerCarousel.owlCarousel({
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
        }

        if ($testimonialCarousel.length) {
            $testimonialCarousel.owlCarousel('destroy');
            $testimonialCarousel.owlCarousel({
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
    }

    // Lazy-load and play note videos only when visible
    const videos = document.querySelectorAll('.edunova-note-video-media');
    
    if (videos.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const video = entry.target;
                if (entry.isIntersecting) {
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            });
        }, { threshold: 0.1 });

        videos.forEach(video => {
            observer.observe(video);
            // Optional: add a tiny delay to ensure initial frame loads
            setTimeout(() => {
                if (!video.paused) {
                    // video is playing
                }
            }, 100);
        });
    }

  }, [location.pathname]); // Re-run on route change

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTopAndInit />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/team" element={<Team />} />
        <Route path="/testimonial" element={<Testimonial />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
