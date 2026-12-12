"use strict";


/* ========================================
MOBILE NAVIGATION
======================================== */

const menuButton = document.querySelector("[data-menu-toggle]");
const navigation = document.querySelector("[data-nav]");

if (menuButton && navigation) {

menuButton.addEventListener("click", () => {

    const isOpen =
        menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute(
        "aria-expanded",
        String(!isOpen)
    );

    navigation.classList.toggle(
        "is-open",
        !isOpen
    );
});


navigation.addEventListener("click", (event) => {

    if (event.target.closest("a")) {

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        navigation.classList.remove(
            "is-open"
        );
    }
});
}


/* ========================================
QUOTE FORM
======================================== */

const quoteForm =
document.querySelector("[data-quote-form]");

const formError =
document.querySelector("[data-form-error]");


if (quoteForm && formError) {

quoteForm.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();

        formError.textContent = "";


        const formData =
            new FormData(quoteForm);


        const name =
            String(
                formData.get("name") || ""
            ).trim();


        const phone =
            String(
                formData.get("phone") || ""
            ).trim();


        const service =
            String(
                formData.get("service") || ""
            ).trim();


        const message =
            String(
                formData.get("message") || ""
            ).trim();


        if (
            !name ||
            !phone ||
            !service ||
            !message
        ) {

            formError.textContent =
                "Please complete all fields before continuing.";

            return;
        }


        const whatsappMessage = [
            "Hello TNE Plumbing, I would like to request a quote.",
            `Name: ${name}`,
            `Phone: ${phone}`,
            `Service: ${service}`,
            `Issue: ${message}`,
        ].join("\n");


        /*
          * URLSearchParams safely encodes
          * user-provided information.
          */

        const url =
            new URL(
                "https://api.whatsapp.com/send"
            );


        url.searchParams.set(
            "phone",
            "6585037300"
        );


        url.searchParams.set(
            "text",
            whatsappMessage
        );


        window.open(
            url.toString(),
            "_blank",
            "noopener,noreferrer"
        );
    }
);
}


/* ========================================
GOOGLE REVIEWS
======================================== */

/*
* These are genuine Google reviews selected
* manually from TNE Plumbing's Google listing.
*
* No Google API is used.
* No API key is exposed.
*/

const reviews = [

{
    author: "Richard Chan",
    text: "We had our kitchen sink had a choke prob as the waste water was flooding the kitchen floor , Thong Nian Jack Goh came to assess the prob n reassure us that his staff can solve such prob , at short notice of only two days , his team of staff came n clear the blockage n also did a CCTV scan to ensure the drain are cleared . It was a great relief to have our prob rectify with minimum inconvenient . Highly recommend to anyone who seek a speedy solution to their drainage prob. Richard Chan , Bedok"
},

{
    author: "WY Chong",
    text: "Excellent service! I contacted Jack regarding a choked pipe and he was incredibly swift with his response. His team arrived on time, cleared the choke efficiently, and charged a fair price. Highly recommend Jack and his team~"
},

{
    author: "KingSherDipØ",
    text: "WAH very good company help me alot leh the head contractor himself help do the pipe when chose jetting all very nice to do business with wah even send home"
},

{
    author: "kenneth K",
    text: "Jack responded quickly on WhatsApp and clearly explained the job and pricing. He confirmed everything before starting and completed the work efficiently—replacing an outdoor tap and fixing a bathroom leak. He also cleaned up after. Great workmanship, professional service, and fair pricing."
},

{
    author: "angela wong",
    text: "Jack responded very promptly to my Whatsapp enquiry. He was very clear on what was needed and provided itemised costing for each item. When he arrived, he verified all the works to be done and confirmed the costs before starting. His team took half an afternoon to bypass the water heater tank & drained it as well. Additionally, they installed 2 taps at various locations. Jack was very kind to sweep up the debris from the drilling. Wonderful experience with the team. Workmanship is good, tidy and reasonably priced."
},

{
    author: "keok choon seah",
    text: "Jack and his team of workers were very responsive and responsible. They are a group of very happy workers. Happy workers produce good work. They repaired our leaking toilet bowl and also regrouted the cracks between the tiles."
},

{
    author: "babablacksheep",
    text: "Had a drainage issues in my unit and decided to give thong Nian a try, Jack promptly replied me and assisted me the following day. Smooth and efficient team that got straight to the point. Highly recommend their service!"
},

{
    author: "Jonathan",
    text: "After 3 attempts to rectify my kitchen’s drainage issue, jack n his team finally manage to resolve my drainage issues. Jack ( believe is the boss) is patience in explaining the process and pricing is right. Will engage him for periodic maintenance."
},

{
    author: "Lin Yekai",
    text: "Superb customer service! Efficient and prompt replies to my queries. Despite the complexity of the job they have been very patient and immaculate with the installation. Pricing is very reasonable as well. Overall great experience! Thank you!"
},

{
    author: "Manoj prabhakar",
    text: "I reached out to them for a Plumbing issue. Their price provided is very reasonable comparing to the other ones I received. kudos to this Professional team for delivering such a good service."
}

];


/* Browse three genuine reviews at a time, without automatic rotation or resizing. */
const notesBoard = document.querySelector('[data-review-notes]');
if (notesBoard) {
  let start = 0;
  const status = document.querySelector('[data-review-status]');
  const fitNotes = () => {
    notesBoard.querySelectorAll('.review-note blockquote').forEach(quote => {
      let size = 18;
      quote.style.fontSize = `${size}px`;
      while (quote.scrollHeight > quote.clientHeight + 1 && size > 14) {
        size -= 0.5;
        quote.style.fontSize = `${size}px`;
      }
      // Keep exceptionally long text accessible without making it too small.
      if (quote.scrollHeight > quote.clientHeight + 1) {
        quote.tabIndex = 0;
        quote.setAttribute('aria-label', 'Full review, scroll to read');
      } else {
        quote.removeAttribute('tabindex');
        quote.removeAttribute('aria-label');
      }
    });
  };
  const renderNotes = () => {
    const fragment = document.createDocumentFragment();
    for (let slot = 0; slot < 3; slot++) {
      const review = reviews[(start + slot) % reviews.length];
      const note = document.createElement('article');
      note.className = 'review-note';
      const stars = document.createElement('div');
      stars.className = 'note-stars'; stars.textContent = '★★★★★'; stars.setAttribute('aria-label', '5 out of 5 stars');
      const quote = document.createElement('blockquote'); quote.textContent = review.text;
      const footer = document.createElement('footer');
      const author = document.createElement('strong'); author.textContent = review.author;
      const source = document.createElement('span'); source.textContent = 'Google review';
      footer.append(author, source); note.append(stars, quote, footer); fragment.append(note);
    }
    notesBoard.replaceChildren(fragment);
    fitNotes();
    status.textContent = `Reviews ${[0, 1, 2].map(i => (start + i) % reviews.length + 1).join(', ')} of ${reviews.length}`;
  };
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let busy = false;
  const enterNotes = (wait = false) => {
    if (motion.matches) return;
    [...notesBoard.children].forEach((note, index) => {
      note.style.setProperty('--note-delay', `${index * 110}ms`);
      note.classList.add('note-enter');
      if (wait) note.classList.add('note-waiting');
      note.addEventListener('animationend', () => note.classList.remove('note-enter'), { once: true });
    });
  };
  const changeNotes = async direction => {
    if (busy) return;
    busy = true;
    // Preserve space so the navigation does not jump as shorter reviews arrive.
    notesBoard.style.minHeight = `${notesBoard.getBoundingClientRect().height}px`;
    if (!motion.matches && notesBoard.animate) {
      const fade = notesBoard.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' });
      await fade.finished.catch(() => {});
      start = (start + direction * 3 + reviews.length) % reviews.length;
      renderNotes();
      enterNotes();
      fade.cancel();
    } else {
      start = (start + direction * 3 + reviews.length) % reviews.length;
      renderNotes();
    }
    busy = false;
  };
  document.querySelector('[data-review-prev]').addEventListener('click', () => changeNotes(-1));
  document.querySelector('[data-review-next]').addEventListener('click', () => changeNotes(1));
  renderNotes();
  if ('IntersectionObserver' in window && !motion.matches) {
    enterNotes(true);
    const notesObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('note-waiting');
          notesObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px 40px 0px' });
    [...notesBoard.children].forEach(note => notesObserver.observe(note));
    motion.addEventListener('change', () => {
      if (motion.matches) {
        notesObserver.disconnect();
        notesBoard.querySelectorAll('.note-enter').forEach(note => note.classList.remove('note-enter', 'note-waiting'));
      }
    });
  }
  window.addEventListener('resize', () => { notesBoard.style.minHeight = ''; fitNotes(); });
  if (document.fonts) document.fonts.ready.then(fitNotes);
}

/* Prepare off-screen entrances before scrolling; never hide already-visible content. */
(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const active = new Map();
  const prepare = (element, delay = 0) => {
    if (element.contains(document.activeElement)) return null;
    const animation = element.animate([
      { opacity: 0, transform: 'translateY(24px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], { duration: 900, delay, easing: 'cubic-bezier(.2, .65, .3, 1)', fill: 'backwards' });
    animation.pause();
    animation.currentTime = 0;
    active.set(element, animation);
    animation.onfinish = animation.oncancel = () => active.delete(element);
    return animation;
  };
  document.querySelectorAll('.hero-content, .service-hero-text').forEach(group => {
    [...group.children].forEach((element, index) => prepare(element, index * 110)?.play());
  });
  const observer = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach((entry, index) => {
      const animation = active.get(entry.target);
      if (animation) {
        animation.effect.updateTiming({ delay: Math.min(index % 3, 2) * 130 });
        animation.play();
      }
      observer.unobserve(entry.target);
    });
  }, { threshold: 0, rootMargin: '0px 0px 40px 0px' });
  document.querySelectorAll('.section-heading, .trust-grid > div, .service-card, .process-image-wrap, .process-content, .industry-grid > article, .testimonial-intro, .quote-copy, .quote-form, .service-hero-photo, .service-article > section, .service-enquiry, .service-related').forEach(element => {
    const rect = element.getBoundingClientRect();
    if (rect.top < innerHeight && rect.bottom > 0) return;
    if (prepare(element)) observer.observe(element);
  });
  document.addEventListener('focusin', event => {
    active.forEach((animation, element) => {
      if (element.contains(event.target)) {
        observer.unobserve(element);
        animation.cancel();
      }
    });
  });
  const showAll = () => {
    observer.disconnect();
    active.forEach(animation => animation.cancel());
  };
  preference.addEventListener('change', () => { if (preference.matches) showAll(); });
  window.addEventListener('beforeprint', showAll);
  window.addEventListener('pagehide', showAll);
})();

/* Mobile-only service browsing; desktop remains a full grid. */
(() => {
  const grid = document.querySelector('.service-grid');
  const controls = document.querySelector('.mobile-service-controls');
  if (!grid || !controls) return;
  const mobile = matchMedia('(max-width: 620px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const cards = [...grid.querySelectorAll('.service-card')];
  const prev = controls.querySelector('[data-service-prev]');
  const next = controls.querySelector('[data-service-next]');
  const status = controls.querySelector('[data-service-status]');
  const step = () => cards[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(grid).columnGap) || 0);
  const index = () => Math.max(0, Math.min(cards.length - 1, Math.round(grid.scrollLeft / step())));
  const update = () => {
    controls.hidden = !mobile.matches;
    if (mobile.matches) {
      grid.tabIndex = 0;
      grid.setAttribute('aria-label', 'Plumbing services. Swipe or use arrow keys to browse.');
    } else {
      grid.removeAttribute('tabindex');
      grid.removeAttribute('aria-label');
    }
    const current = index();
    prev.disabled = current === 0;
    next.disabled = current === cards.length - 1;
    status.textContent = `Service ${current + 1} of ${cards.length}`;
  };
  const move = direction => grid.scrollTo({left: Math.max(0, Math.min(cards.length - 1, index() + direction)) * step(), behavior: reduced.matches ? 'instant' : 'smooth'});
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  grid.addEventListener('keydown', event => {
    if (mobile.matches && event.target === grid && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  let timer;
  grid.addEventListener('scroll', () => { clearTimeout(timer); timer = setTimeout(update, 100); }, {passive: true});
  mobile.addEventListener('change', () => { grid.scrollLeft = 0; update(); });
  new ResizeObserver(update).observe(grid);
  update();
})();
