// STUDIO Z home page interactions (no dependencies).
(function () {
    'use strict';

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var desktop = window.matchMedia('(min-width: 1001px) and (hover: hover)');

    /* ---------- Cards tilt toward the pointer in 3D ---------- */
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-tilt]'));
    var pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    function clamp(v, lo, hi) {
        return Math.max(lo, Math.min(hi, v));
    }

    function tilt() {
        cards.forEach(function (card) {
            if (!desktop.matches || reduceMotion) {
                card.style.setProperty('--rx', '0deg');
                card.style.setProperty('--ry', '0deg');
                return;
            }
            var r = card.getBoundingClientRect();
            var dx = (pointer.x - (r.left + r.width / 2)) / window.innerWidth;
            var dy = (pointer.y - (r.top + r.height / 2)) / window.innerHeight;
            card.style.setProperty('--ry', clamp(dx * 27, -20, 20).toFixed(2) + 'deg');
            card.style.setProperty('--rx', clamp(-dy * 32, -16, 16).toFixed(2) + 'deg');
        });
    }

    /* ---------- Mascots drift as the page scrolls ---------- */
    var drifters = Array.prototype.slice.call(document.querySelectorAll('.parallax'));

    function drift() {
        drifters.forEach(function (el) {
            if (reduceMotion || !desktop.matches) {
                el.style.setProperty('--py', '0px');
                return;
            }
            // Measure the untransformed position via offsetTop chain.
            var top = 0;
            for (var n = el; n; n = n.offsetParent) top += n.offsetTop;
            var centre = top - window.scrollY + el.offsetHeight / 2;
            var d = window.innerHeight / 2 - centre;
            var speed = parseFloat(el.dataset.speed) || 0.2;
            var offset = parseFloat(el.dataset.offset) || 0;
            var py = clamp(speed * d + offset, parseFloat(el.dataset.min), parseFloat(el.dataset.max));
            el.style.setProperty('--py', py.toFixed(1) + 'px');
        });
    }

    var queued = false;
    function update() {
        if (queued) return;
        queued = true;
        window.requestAnimationFrame(function () {
            queued = false;
            tilt();
            drift();
        });
    }

    window.addEventListener('pointermove', function (e) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        update();
    }, { passive: true });
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();

    /* ---------- Phone menu ---------- */
    var toggle = document.querySelector('.menu-toggle');
    var menu = document.getElementById('mobile-menu');
    var backdrop = document.querySelector('.menu-backdrop');
    var closeBtn = document.querySelector('.menu-close');

    function setMenu(open) {
        menu.hidden = !open;
        backdrop.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
        (open ? closeBtn : toggle).focus();
    }

    if (toggle && menu) {
        toggle.addEventListener('click', function () { setMenu(true); });
        closeBtn.addEventListener('click', function () { setMenu(false); });
        backdrop.addEventListener('click', function () { setMenu(false); });
        menu.addEventListener('click', function (e) {
            if (e.target.closest('a')) setMenu(false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && !menu.hidden) setMenu(false);
        });
    }

    /* ---------- Search icon on phones opens the Wix search page ---------- */
    var search = document.querySelector('.search');
    if (search) {
        search.addEventListener('submit', function (e) {
            var q = search.querySelector('input');
            if (desktop.matches && !q.value.trim()) {
                e.preventDefault();
                q.focus();
            }
        });
    }

    /* ---------- Newsletter: no server on GitHub Pages, so it opens an email ---------- */
    var form = document.querySelector('.newsletter');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var email = form.elements.email;
            var consent = form.elements.consent;
            var msg = form.querySelector('.form-msg');
            msg.classList.add('is-error');
            if (!email.value.trim() || !email.checkValidity()) {
                msg.textContent = 'Please enter a valid email address.';
                email.focus();
                return;
            }
            if (!consent.checked) {
                msg.textContent = 'Please tick the box to subscribe.';
                consent.focus();
                return;
            }
            msg.classList.remove('is-error');
            msg.textContent = 'Opening your email app to finish subscribing…';
            window.location.href = 'mailto:' + form.dataset.mailto +
                '?subject=' + encodeURIComponent('Newsletter signup') +
                '&body=' + encodeURIComponent('Please subscribe ' + email.value.trim() + ' to the STUDIO Z newsletter.');
        });
    }
})();
