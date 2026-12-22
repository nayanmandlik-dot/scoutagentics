(function () {
            const track = document.getElementById('testimonialsTrack');
            if (!track) return;

            let autoTimer, cardW = 0;

            /* Clone cards once for infinite loop */
            const origCards = Array.from(track.children);
            const count = origCards.length;
            origCards.forEach(c => track.appendChild(c.cloneNode(true)));
            [...origCards].reverse().forEach(c => track.insertBefore(c.cloneNode(true), track.firstChild));

            /* Cached card width — reset on resize */
            function getCardW() {
                if (!cardW) {
                    const c = track.querySelector('.testimonial-card');
                    cardW = c ? c.offsetWidth + 20 : 0;
                }
                return cardW;
            }

            function init() {
                const w = getCardW();
                if (!w) { requestAnimationFrame(init); return; }
                track.scrollLeft = w * count;
            }

            window.addEventListener('load', () => requestAnimationFrame(init));
            window.addEventListener('resize', () => { cardW = 0; requestAnimationFrame(init); }, { passive: true });

            /* Silent boundary reposition */
            track.addEventListener('scroll', () => {
                const w = getCardW(), boundary = w * count;
                if (track.scrollLeft < w)              track.scrollLeft += boundary;
                else if (track.scrollLeft > boundary * 2 - w) track.scrollLeft -= boundary;
            }, { passive: true });

            const step = dir => track.scrollBy({ left: dir * getCardW(), behavior: 'smooth' });

            window.scrollTestimonials = dir => { step(dir); clearInterval(autoTimer); startAuto(); };

            function startAuto() { autoTimer = setInterval(() => step(1), 3000); }

            track.addEventListener('mouseenter', () => clearInterval(autoTimer), { passive: true });
            track.addEventListener('mouseleave', startAuto, { passive: true });

            startAuto();
        })();