import React, { useEffect } from 'react';

import Spinner from '../components/Spinner';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import AboutSection from '../components/AboutSection';
import Banner1 from '../components/Banner1';
import CategoriesSection from '../components/CategoriesSection';
import CoursesSection from '../components/CoursesSection';
import PremiumPlans from '../components/PremiumPlans';
import Footer from '../components/Footer';

export default function LandingPage() {
  useEffect(() => {
    const $ = window.jQuery;
    if (!$) return;

    // Spinner
    setTimeout(function () {
        if ($('#spinner').length > 0) {
            $('#spinner').removeClass('show');
        }
    }, 1);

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
  }, []);

  return (
    <>

    <Spinner />


    <Navbar />


    <HeroSection />


    <FeaturesSection />


    <AboutSection />




    <Banner1 />



    <CategoriesSection />


   <CoursesSection />


    <PremiumPlans />


    <Footer />

    {/*  Back to Top  */}
    <a href="#" className="btn btn-lg btn-primary btn-lg-square edunova-edunova-edunova-back-to-top"><i className="bi bi-arrow-up"></i></a>

    {/*  JavaScript Libraries  */}
    
    </>
  );
}
