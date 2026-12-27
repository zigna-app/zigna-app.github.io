(function ($) {
    "use strict";

    // Preloader (if the #preloader div exists)
    $(window).on('load', function () {
        if ($('#preloader').length) {
            $('#preloader').delay(100).fadeOut('slow', function () {
                $(this).remove();
            });
        }
    });

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({
            scrollTop: 0
        }, 1500, 'easeInOutExpo');
        return false;
    });

    // Header scroll class
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('#header').addClass('header-scrolled');
        } else {
            $('#header').removeClass('header-scrolled');
        }
    });

    if ($(window).scrollTop() > 100) {
        $('#header').addClass('header-scrolled');
    }

    var scrolltoOffset = $('#header').outerHeight() - 21;
    if (window.matchMedia("(max-width: 991px)").matches) {
        scrolltoOffset += 20;
    }
    $(document).on('click', '.main-nav a, .mobile-nav a, .scrollto', function (e) {
        if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
            var target = $(this.hash);
            if (target.length) {
                e.preventDefault();

                var scrollto = target.offset().top - scrolltoOffset;

                if ($(this).attr("href") == '#header') {
                    scrollto = 0;
                }

                $('html, body').animate({
                    scrollTop: scrollto
                }, 1500, 'easeInOutExpo');

                if ($(this).parents('.main-nav, .mobile-nav').length) {
                    $('.main-nav .active, .mobile-nav .active').removeClass('active');
                    $(this).closest('li').addClass('active');
                }

                if ($('body').hasClass('mobile-nav-active')) {
                    $('body').removeClass('mobile-nav-active');
                    $('.mobile-nav-toggle i').toggleClass('fa-times fa-bars');
                    $('.mobile-nav-overly').fadeOut();
                }
                return false;
            }
        }
    });

    // Activate smooth scroll on page load with hash links in the url
    $(document).ready(function () {
        if (window.location.hash) {
            var initial_nav = window.location.hash;
            if ($(initial_nav).length) {
                var scrollto = $(initial_nav).offset().top - scrolltoOffset;
                $('html, body').animate({
                    scrollTop: scrollto
                }, 1500, 'easeInOutExpo');
            }
        }
    });

    // Navigation active state on scroll
    var nav_sections = $('section');
    var main_nav = $('.main-nav, .mobile-nav');

    $(window).on('scroll', function () {
        var cur_pos = $(this).scrollTop() + 200;

        nav_sections.each(function () {
            var top = $(this).offset().top,
                bottom = top + $(this).outerHeight();

            if (cur_pos >= top && cur_pos <= bottom) {
                if (cur_pos <= bottom) {
                    main_nav.find('li').removeClass('active');
                }
                main_nav.find('a[href="#' + $(this).attr('id') + '"]').parent('li').addClass('active');
            }
            if (cur_pos < 300) {
                $(".nav-menu ul:first li:first").addClass('active');
            }
        });
    });

    // Mobile Navigation
    if ($('.main-nav').length) {
        var $mobile_nav = $('.main-nav').clone().prop({
            class: 'mobile-nav d-lg-none'
        });
        $('body').append($mobile_nav);
        $('.header-tools').append('<button type="button" class="mobile-nav-toggle d-lg-none"><i class="fa fa-bars"></i></button>');
        $('body').append('<div class="mobile-nav-overly"></div>');

        $(document).on('click', '.mobile-nav-toggle', function (e) {
            $('body').toggleClass('mobile-nav-active');
            $('.mobile-nav-toggle i').toggleClass('fa-times fa-bars');
            $('.mobile-nav-overly').toggle();
        });

        $(document).on('click', '.mobile-nav .drop-down > a, .tool-list .drop-down > a', function (e) {
            e.preventDefault();
            $(this).next().slideToggle(300);
            $(this).parent().toggleClass('active');
        });

        $(document).click(function (e) {
            var container = $(".mobile-nav, .mobile-nav-toggle");
            if (!container.is(e.target) && container.has(e.target).length === 0) {
                if ($('body').hasClass('mobile-nav-active')) {
                    $('body').removeClass('mobile-nav-active');
                    $('.mobile-nav-toggle i').toggleClass('fa-times fa-bars');
                    $('.mobile-nav-overly').fadeOut();
                }
            }
        });
    } else if ($(".mobile-nav, .mobile-nav-toggle").length) {
        $(".mobile-nav, .mobile-nav-toggle").hide();
    }

    // Init AOS
    function aos_init() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 1000,
                once: true
            });
        }
    }
    $(window).on('load', function () {
        aos_init();
    });

    // Theme Toggle Logic
    $(document).ready(function () {
        const themeToggle = $('.theme-toggle');
        const iconMoon = themeToggle.find('.theme-icon-moon');
        const iconSun = themeToggle.find('.theme-icon-sun');
        const logoImg = $('.logo img');
        const currentTheme = localStorage.getItem('theme');

        // Path detection for logo
        const currentSrc = logoImg.attr('src');
        const basePath = currentSrc ? currentSrc.substring(0, currentSrc.lastIndexOf('/')) : '';

        function setTheme(theme) {
            if (theme === 'light') {
                $('body').addClass('light-mode');
                iconSun.hide();
                iconMoon.show();
                if (logoImg.length) logoImg.attr('src', basePath + '/logo-light.svg');
            } else {
                $('body').removeClass('light-mode');
                iconMoon.hide();
                iconSun.show();
                if (logoImg.length) logoImg.attr('src', basePath + '/logo-dark.svg');
            }
        }

        if (currentTheme === 'light') {
            setTheme('light');
        }

        $(document).on('click', '.theme-toggle', function (e) {
            e.preventDefault();
            const isLight = $('body').hasClass('light-mode');
            const newTheme = isLight ? 'dark' : 'light';
            setTheme(newTheme);
            localStorage.setItem('theme', newTheme);
        });

        // Billing Cycle Toggle (Monthly / Annual)
        const billingToggle = $('#billing-toggle');
        const monthlyLabel = $('.billing-cycle-label.monthly');
        const annualLabel = $('.billing-cycle-label.annual');

        function updateBillingCycle(isAnnual) {
            if (isAnnual) {
                monthlyLabel.removeClass('active');
                annualLabel.addClass('active');

                $('.pricing-card').each(function () {
                    const card = $(this);
                    const originalEl = card.find('.price-original');
                    const originalPrice = originalEl.attr('data-original');
                    if (originalPrice) {
                        originalEl.text(originalPrice).fadeIn(180);
                    }

                    const priceEl = card.find('.price-val');
                    const annualPrice = priceEl.attr('data-annual');
                    if (annualPrice) {
                        priceEl.text(annualPrice);
                    }

                    const hintEl = card.find('.annual-billed-hint');
                    const annualHint = hintEl.attr('data-annual-hint');
                    if (annualHint) {
                        hintEl.text(annualHint).slideDown(200);
                    }

                    const btn = card.find('.btn-pricing');
                    const baseHref = btn.attr('data-base-href');
                    if (baseHref) {
                        btn.attr('href', baseHref + '&billing=annual');
                    }
                });
            } else {
                annualLabel.removeClass('active');
                monthlyLabel.addClass('active');

                $('.pricing-card').each(function () {
                    const card = $(this);
                    const originalEl = card.find('.price-original');
                    originalEl.fadeOut(150);

                    const priceEl = card.find('.price-val');
                    const monthlyPrice = priceEl.attr('data-monthly');
                    if (monthlyPrice) {
                        priceEl.text(monthlyPrice);
                    }

                    const hintEl = card.find('.annual-billed-hint');
                    hintEl.slideUp(200, function () {
                        $(this).text('');
                    });

                    const btn = card.find('.btn-pricing');
                    const baseHref = btn.attr('data-base-href');
                    if (baseHref) {
                        btn.attr('href', baseHref);
                    }
                });
            }
        }

        billingToggle.on('change', function () {
            updateBillingCycle($(this).is(':checked'));
        });

        monthlyLabel.on('click', function () {
            if (billingToggle.is(':checked')) {
                billingToggle.prop('checked', false).trigger('change');
            }
        });

        annualLabel.on('click', function () {
            if (!billingToggle.is(':checked')) {
                billingToggle.prop('checked', true).trigger('change');
            }
        });
    });

})(jQuery);

// Google Forms submission (no server-side backend on GitHub Pages)
function sendFormData() {
    let clientIp = 'Pending';
    fetch('https://api64.ipify.org?format=json')
      .then(res => {
        if (res.ok) return res.json();
        throw new Error('api64 failed');
      })
      .then(data => { clientIp = data.ip; })
      .catch(() => {
        fetch('https://api.ipify.org?format=json')
          .then(res => res.json())
          .then(data => { clientIp = data.ip; })
          .catch(() => { clientIp = 'Unavailable'; });
      });

    function restoreButtonState(form) {
        var button = $('button[type=submit]', form);
        button.prop('disabled', false);
        $('.fa-inactive', form).removeClass('fa-active');
    }

    function postForm(form) {
        var URL = "https://docs.google.com/forms/d/19xLCeYSAt8ic1ZOSy8LGr_6hQMKYgemImvX2RLOJfGs/formResponse";
        var thanks = window.I18N.thanks;

        var email = $("input#email", form).val();
        var name = $("input#nombre", form).val();
        var messageInput = $("#message", form).val();
        const source = "zigna.app";
        var href = window.location.href;
        var lang = window.I18N.lang || "en";

        if (email == "") {
            alert(window.I18N.emailError);
            restoreButtonState(form);
            return false;
        }
        if (!ValidateEmail(email)) {
            restoreButtonState(form);
            return false;
        }
        if (URL == "") {
            alert(window.I18N.formError);
            restoreButtonState(form);
            return false;
        }

        const screenRes = `${window.screen.width}x${window.screen.height}`;
        const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown';
        const clientLang = navigator.language || 'Unknown';
        const clientTime = new Date().toLocaleString();

        var message = `
            ${messageInput}
            <br><hr>---
            <p><b>Reference</b>: ${href}</p>
            <p><b>Source</b>: ${source}</p>
            <p><b>Language</b>: ${lang}</p>
            <p><b>Client Lang</b>: ${clientLang}</p>
            <p><b>IP</b>: ${clientIp}</p>
            <p><b>Timezone</b>: ${userTimeZone}</p>
            <p><b>Screen</b>: ${screenRes}</p>
            <p><b>Submitted</b>: ${clientTime}</p>
            <p><b>UA</b>: ${navigator.userAgent}</p>
        `;

        var formData = new URLSearchParams({
            "entry.1155430950": email,
            "entry.545860963": name,
            "entry.1997542075": message
        });

        $('.fa-inactive', form).addClass('fa-active');
        $('button[type=submit]', form).prop('disabled', true);
        $('.error-message', form).hide();

        // Google Forms does not return CORS headers for cross-origin POSTs,
        // so mode: 'no-cors' yields an opaque response whose HTTP status cannot
        // be verified by the browser. We only surface an error on network failure.
        fetch(URL, {
            method: "POST",
            mode: "no-cors",
            body: formData
        })
            .then(function () {
                $("#contact .form").empty().append($('<p>', { class: 'nea-form-sent', text: thanks }));
            })
            .catch(function () {
                restoreButtonState(form);
                $('.error-message', form).text(window.I18N.formError).show();
            });
    }

    $('.contact-form').on('submit', function (e) {
        e.preventDefault();
        postForm(this);
    });
}
sendFormData();

function ValidateEmail(email) {
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
        return (true)
    }
    alert(window.I18N.emailError + " '" + email + "'");

    return false;
}

// WhatsApp Entry Choice Modal (Hero & Floating CTA only)
(function initWhatsAppChoiceModal() {
    let lastTrigger = null;

    function getModal() {
        return document.getElementById('waChoiceModal');
    }

    function openModal(trigger) {
        const modal = getModal();
        if (!modal) return;
        lastTrigger = trigger || null;
        modal.hidden = false;
        document.body.classList.add('wa-modal-open');
        const primaryAction = modal.querySelector('.wa-choice-btn-primary');
        if (primaryAction) {
            primaryAction.focus();
        }
    }

    function closeModal(restoreFocus) {
        const modal = getModal();
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.body.classList.remove('wa-modal-open');
        if (restoreFocus && lastTrigger && typeof lastTrigger.focus === 'function') {
            lastTrigger.focus();
        }
    }

    document.addEventListener('click', function (e) {
        const trigger = e.target.closest('[data-wa-modal-trigger]');
        if (trigger) {
            e.preventDefault();
            e.stopPropagation();
            openModal(trigger);
            return;
        }

        const closeEl = e.target.closest('[data-wa-modal-close]');
        if (closeEl && closeEl.closest('#waChoiceModal')) {
            const isLink = closeEl.tagName === 'A';
            closeModal(!isLink);
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeModal(true);
            return;
        }
        if (e.key === 'Tab') {
            const modal = getModal();
            if (!modal || modal.hidden) return;
            const focusable = modal.querySelectorAll('a[href], button:not([disabled])');
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });
})();
