/**
 * R P Tours & Travels — Vanilla JavaScript Interactions & Animations
 * Pure ES6+, zero dependencies, zero framework runtime.
 */
(function () {
  'use strict';

  const PACKAGE_ITINERARIES = {
    'char-dham': {
      meta: '10 Nights / 11 Days · Sacred Pilgrimage · Senior Care',
      title: 'Char Dham & Haridwar Senior Yatra',
      price: 'From ₹44,500 / guest',
      summary:
        'A serene, senior-friendly Char Dham pilgrimage starting from Haridwar with comfortable tempo travellers, satvik vegetarian meals, and assisted darshan support.',
      days: [
        { day: 'Days 01 – 02 · Haridwar to Barkot', text: 'Arrival in Haridwar, evening Ganga Aarti at Har Ki Pauri with reserved seating, scenic drive to Barkot with unhurried tea stops.' },
        { day: 'Days 03 – 04 · Yamunotri & Uttarkashi', text: 'Assisted palki/pony coordination from Janki Chatti for Yamunotri Darshan, followed by rest in Uttarkashi.' },
        { day: 'Days 05 – 06 · Gangotri & Guptkashi', text: 'Morning Gangotri temple darshan along the Bhagirathi river and calm transfer toward Guptkashi.' },
        { day: 'Days 07 – 08 · Kedarnath Darshan', text: 'Helicopter shuttle coordination from Phata/Sirsi (or guided trek support) for peaceful Kedarnath Ji darshan.' },
        { day: 'Days 09 – 11 · Badrinath, Rishikesh & Return', text: 'Badrinath Ji darshan, Mana village visit, Rishikesh Ram Jhula stop, and smooth departure from Haridwar/Dehradun.' }
      ]
    },
    'dwarka-somnath': {
      meta: '4 Nights / 5 Days · Gujarat & Saurashtra · Easy Pace',
      title: 'Dwarka, Somnath & Gir Family Circuit',
      price: 'From ₹16,800 / guest',
      summary:
        'Convenient Rajkot departure covering Gujarat’s revered Jyotirlingas and Gir forest resort stay—ideal for grandparents and grandchildren together.',
      days: [
        { day: 'Day 01 · Rajkot to Dwarka', text: 'Comfortable morning pickup in Rajkot, Jamnagar Lakhota Lake stop, and evening Dwarkadhish Sandhya Aarti.' },
        { day: 'Day 02 · Bet Dwarka & Nageshwar', text: 'Morning boat transfer to Bet Dwarka with senior boarding assistance, Nageshwar Jyotirlinga, and Rukmini Temple.' },
        { day: 'Day 03 · Porbandar to Somnath', text: 'Coastal drive via Kirti Mandir in Porbandar to Somnath Mahadev Temple for evening darshan and Sound & Light show.' },
        { day: 'Day 04 · Somnath to Sasan Gir', text: 'Morning Triveni Sangam visit, short drive to cosy Gir jungle resort, leisure evening and cultural dinner.' },
        { day: 'Day 05 · Morning Safari & Rajkot Drop', text: 'Optional Devalia Gypsy safari suitable for all ages, breakfast, and comfortable return drop in Rajkot.' }
      ]
    },
    'royal-rajasthan': {
      meta: '6 Nights / 7 Days · Family & Heritage · Lift-Equipped Stays',
      title: 'Royal Rajasthan Heritage Escape',
      price: 'From ₹26,900 / guest',
      summary:
        'Explore the lakes of Udaipur, blue lanes of Jodhpur, and pink palaces of Jaipur in unhurried comfort with handpicked heritage stays.',
      days: [
        { day: 'Days 01 – 02 · Udaipur, City of Lakes', text: 'Arrival in Udaipur, ground-floor/lift heritage hotel check-in, Saheliyon Ki Bari stroll, and serene sunset boat ride on Lake Pichola.' },
        { day: 'Days 03 – 04 · Ranakpur & Jodhpur', text: 'En-route visit to peaceful Ranakpur Jain Temple, onward to Jodhpur for Mehrangarh Fort elevator access and Clock Tower market.' },
        { day: 'Days 05 – 06 · Jaipur Heritage & Forts', text: 'Drive to Jaipur, evening Chokhi Dhani traditional dinner, City Palace, Hawa Mahal photo stop, and Amber Fort jeep transfer.' },
        { day: 'Day 07 · Jaipur Departure', text: 'Unhurried breakfast, textile/gemstone bazaar visit, and drop at Jaipur Airport or Railway Station.' }
      ]
    },
    'kerala-backwaters': {
      meta: '5 Nights / 6 Days · Relaxation & Nature · Private Houseboat',
      title: 'Kerala Backwaters & Munnar Retreat',
      price: 'From ₹29,500 / guest',
      summary:
        'Lush misty tea hills, gentle spice plantation walks, and a peaceful private Kerala houseboat stay curated with pure-veg meal options.',
      days: [
        { day: 'Days 01 – 02 · Kochi to Munnar Tea Hills', text: 'Flight arrival at Kochi, scenic drive past Cheeyappara Waterfalls to Munnar resort, Eravikulam view & tea museum.' },
        { day: 'Day 03 · Munnar Leisure & Mattupetty', text: 'Calm morning boat ride at Mattupetty Dam, Echo Point, and unhurried afternoon overlooking mist-covered valleys.' },
        { day: 'Day 04 · Thekkady Spice Groves', text: 'Drive to Thekkady, aromatic spice garden walk on level paths, and peaceful evening Kathakali cultural performance.' },
        { day: 'Days 05 – 06 · Alleppey Houseboat & Return', text: 'Board a private AC wooden houseboat with onboard chef, cruise Vembanad Lake, and depart from Kochi Airport.' }
      ]
    },
    'kashi-ayodhya': {
      meta: '5 Nights / 6 Days · Assisted Darshan · Satvik Meals',
      title: 'Kashi, Ayodhya & Prayagraj Darshan',
      price: 'From ₹24,800 / guest',
      summary:
        'A deeply moving spiritual circuit across Ayodhya Dham, Triveni Sangam, and Kashi Vishwanath with e-cart transfers and reserved Aarti seating.',
      days: [
        { day: 'Days 01 – 02 · Ayodhya Dham Darshan', text: 'Arrival and hotel check-in, Saryu Ji evening Aarti, followed by peaceful morning Ram Janmabhoomi & Hanuman Garhi darshan.' },
        { day: 'Day 03 · Prayagraj Triveni Sangam', text: 'Morning drive to Prayagraj, assisted boat ride to Triveni Sangam, Bade Hanuman Ji, and onward evening transfer to Varanasi.' },
        { day: 'Days 04 – 05 · Kashi Vishwanath & Sarnath', text: 'Morning boat ride along Dashashwamedh Ghat, Kashi Vishwanath Corridor darshan, Annapurna Temple, and calm Sarnath excursion.' },
        { day: 'Day 06 · Morning Blessings & Departure', text: 'Leisurely satvik breakfast and airport/station transfer for your flight home.' }
      ]
    },
    'himachal-retreat': {
      meta: '7 Nights / 8 Days · Hills & Family Comfort · Heated Rooms',
      title: 'Shimla, Manali & Pine Valley Escape',
      price: 'From ₹28,400 / guest',
      summary:
        'Cool pine breezes, level heritage promenades, and cosy mountain lodges designed for families escaping summer heat.',
      days: [
        { day: 'Days 01 – 02 · Chandigarh to Shimla', text: 'Smooth pickup from Chandigarh/Delhi, pine-lined drive to Shimla, evening stroll on level Mall Road & Ridge via lift access.' },
        { day: 'Day 03 · Kufri & Naldehra Pines', text: 'Gentle morning visit to Kufri scenic viewpoints and quiet cedar forest trails in Naldehra.' },
        { day: 'Days 04 – 06 · Kullu Valley & Manali', text: 'Drive along Beas River to Manali, Hadimba Devi cedar temple, Solang Valley cable car option, and Vashisht hot springs.' },
        { day: 'Days 07 – 08 · Return Journey', text: 'Leisurely mountain breakfast, scenic stopover in Chandigarh, and evening departure back home.' }
      ]
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderScroll();
    initMegaMenu();
    initMenuHoverSpans();
    initScrollReveal();
    initParallax();
    initPackageFilters();
    initServicesAccordion();
    initItineraryDrawer();
    initForms();
    prefillPlanPageFromQuery();
  });

  function initHeaderScroll() {
    var header = document.getElementById('header');
    if (!header) return;

    function updateHeader() {
      if (window.scrollY > 36) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  function initMegaMenu() {
    var toggle = document.getElementById('menu-toggle');
    var megaMenu = document.getElementById('mega-menu');
    if (!toggle || !megaMenu) return;

    var rootHtml = document.documentElement;

    function setOpen(open) {
      toggle.classList.toggle('active', open);
      megaMenu.classList.toggle('active', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      megaMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
      rootHtml.classList.toggle('no-scroll', open);
    }

    toggle.addEventListener('click', function () {
      var isOpen = !megaMenu.classList.contains('active');
      setOpen(isOpen);
    });

    // Submenu accordion inside mega-menu
    var parentItems = megaMenu.querySelectorAll('.menu-item-has-children');
    parentItems.forEach(function (item) {
      var btn = item.querySelector('.submenu-toggle');
      if (!btn) return;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var willOpen = !item.classList.contains('is-open');
        parentItems.forEach(function (other) {
          other.classList.remove('is-open');
          var otherBtn = other.querySelector('.submenu-toggle');
          if (otherBtn) otherBtn.classList.remove('active');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });
        item.classList.toggle('is-open', willOpen);
        btn.classList.toggle('active', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });

    // Close mega-menu when clicking any navigation link inside it
    megaMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && megaMenu.classList.contains('active')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initMenuHoverSpans() {
    var links = document.querySelectorAll('#menu-main-menu a');
    links.forEach(function (link) {
      if (link.querySelector('.text-default')) return;
      var label = link.textContent ? link.textContent.trim() : '';
      if (!label) return;

      var defaultSpan = document.createElement('span');
      defaultSpan.className = 'text-default';
      defaultSpan.textContent = label;

      var hoverSpan = document.createElement('span');
      hoverSpan.className = 'text-hover';
      hoverSpan.setAttribute('aria-hidden', 'true');
      hoverSpan.textContent = label;

      link.textContent = '';
      link.appendChild(defaultSpan);
      link.appendChild(hoverSpan);
    });
  }

  function initScrollReveal() {
    var reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });

    // Immediately reveal hero items so first paint feels crisp
    requestAnimationFrame(function () {
      document.querySelectorAll('#inner-hero .reveal, .subpage-hero-banner.reveal').forEach(function (el) {
        el.classList.add('is-visible');
      });
    });
  }

  function initParallax() {
    var items = document.querySelectorAll('[data-parallax]');
    if (!items.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var scrollY = window.scrollY;
        if (scrollY < 900) {
          items.forEach(function (el) {
            var factor = parseFloat(el.getAttribute('data-parallax') || '0');
            if (el.classList.contains('is-visible')) {
              el.style.transform = 'translate3d(0, ' + Math.round(scrollY * factor) + 'px, 0)';
            }
          });
        }
        ticking = false;
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initPackageFilters() {
    var form = document.getElementById('packages-filter-form');
    var list = document.getElementById('travel-packages-list');
    if (!form || !list) return;

    var catSel = document.getElementById('filter-category');
    var styleSel = document.getElementById('filter-style');
    var destSel = document.getElementById('filter-destination');
    var durSel = document.getElementById('filter-duration');
    var resetBtn = document.getElementById('reset-filters-btn');
    var emptyResetBtn = document.getElementById('empty-reset-btn');
    var emptyState = document.getElementById('empty-packages-state');
    var statusBar = document.getElementById('filter-status-bar');
    var cards = Array.prototype.slice.call(list.querySelectorAll('.package-item'));

    function applyFilters(shouldScroll) {
      var cat = catSel ? catSel.value : '';
      var style = styleSel ? styleSel.value : '';
      var dest = destSel ? destSel.value : '';
      var dur = durSel ? durSel.value : '';

      var visibleCount = 0;
      cards.forEach(function (card) {
        var cMatch = !cat || (card.dataset.category || '').split(' ').indexOf(cat) !== -1;
        var sMatch = !style || card.dataset.style === style;
        var dMatch = !dest || card.dataset.destination === dest;
        var tMatch = !dur || card.dataset.duration === dur;

        var show = cMatch && sMatch && dMatch && tMatch;
        card.classList.toggle('is-hidden', !show);
        if (show) {
          visibleCount += 1;
          card.classList.add('is-visible');
        }
      });

      var hasActive = Boolean(cat || style || dest || dur);
      if (resetBtn) resetBtn.hidden = !hasActive;
      if (emptyState) emptyState.hidden = visibleCount > 0;

      if (statusBar) {
        statusBar.textContent =
          visibleCount === cards.length
            ? 'Showing ' + cards.length + ' curated domestic packages from Rajkot & Ahmedabad'
            : 'Showing ' + visibleCount + ' matching ' + (visibleCount === 1 ? 'package' : 'packages');
      }

      if (shouldScroll) {
        var filterSection = document.getElementById('travel-packages-filters');
        if (filterSection) {
          filterSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }

    function resetFilters() {
      if (catSel) catSel.value = '';
      if (styleSel) styleSel.value = '';
      if (destSel) destSel.value = '';
      if (durSel) durSel.value = '';
      applyFilters(false);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      applyFilters(true);
    });

    [catSel, styleSel, destSel, durSel].forEach(function (sel) {
      if (sel) {
        sel.addEventListener('change', function () {
          applyFilters(false);
        });
      }
    });

    if (resetBtn) resetBtn.addEventListener('click', resetFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetFilters);
  }

  function initServicesAccordion() {
    var items = document.querySelectorAll('.service-accordion');
    if (!items.length) return;

    function activateItem(target) {
      items.forEach(function (el) {
        var isTarget = el === target;
        el.classList.toggle('is-active', isTarget);
        el.setAttribute('aria-expanded', isTarget ? 'true' : 'false');
      });
    }

    items.forEach(function (item) {
      item.addEventListener('click', function (e) {
        // Allow inner CTA links to navigate normally without toggling
        if (e.target && e.target.closest && e.target.closest('a')) return;
        activateItem(item);
      });

      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target && e.target.closest && e.target.closest('a')) return;
          e.preventDefault();
          activateItem(item);
        }
      });
    });
  }

  function initItineraryDrawer() {
    var drawer = document.getElementById('itinerary-drawer');
    var backdrop = document.getElementById('itinerary-backdrop');
    var closeBtn = document.getElementById('drawer-close-btn');
    if (!drawer || !backdrop) return;

    var metaEl = document.getElementById('drawer-package-meta');
    var titleEl = document.getElementById('drawer-package-title');
    var summaryEl = document.getElementById('drawer-package-summary');
    var listEl = document.getElementById('drawer-day-list');
    var priceEl = document.getElementById('drawer-package-price');
    var bookLink = document.getElementById('drawer-book-link');

    function closeDrawer() {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      backdrop.setAttribute('aria-hidden', 'true');
      document.documentElement.classList.remove('no-scroll');
    }

    function openDrawer(pkgId) {
      var data = PACKAGE_ITINERARIES[pkgId];
      if (!data) return;

      if (metaEl) metaEl.textContent = data.meta;
      if (titleEl) titleEl.textContent = data.title;
      if (summaryEl) summaryEl.textContent = data.summary;
      if (priceEl) priceEl.textContent = data.price;
      if (bookLink) {
        bookLink.setAttribute('href', './pages/plan-your-trip.html?package=' + encodeURIComponent(data.title));
      }

      if (listEl) {
        listEl.innerHTML = '';
        data.days.forEach(function (step) {
          var li = document.createElement('li');
          li.className = 'drawer-day-item';
          var strong = document.createElement('strong');
          strong.textContent = step.day;
          var p = document.createElement('span');
          p.className = 'text-14';
          p.textContent = step.text;
          li.appendChild(strong);
          li.appendChild(p);
          listEl.appendChild(li);
        });
      }

      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      backdrop.setAttribute('aria-hidden', 'false');
      document.documentElement.classList.add('no-scroll');
      if (closeBtn) closeBtn.focus();
    }

    document.querySelectorAll('.view-itinerary-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openDrawer(btn.getAttribute('data-package'));
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  function initForms() {
    var forms = document.querySelectorAll('.inquiry-form');
    forms.forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var valid = true;

        var fields = form.querySelectorAll('[required]');
        fields.forEach(function (input) {
          var wrapper = input.closest('.form-field');
          var errorEl = wrapper ? wrapper.querySelector('.form-error') : null;
          var val = input.value.trim();
          var message = '';

          if (!val) {
            message = 'Please fill in this field.';
          } else if (input.type === 'tel' && val.replace(/\D/g, '').length < 10) {
            message = 'Please enter a valid 10-digit mobile number.';
          }

          if (errorEl) errorEl.textContent = message;
          if (message) {
            valid = false;
            input.setAttribute('aria-invalid', 'true');
          } else {
            input.removeAttribute('aria-invalid');
          }
        });

        if (!valid) return;

        var nameInput = form.querySelector('[name="name"]');
        var guestName = nameInput ? nameInput.value.trim() : 'Guest';
        var banner = form.querySelector('.form-success-banner');
        if (banner) {
          banner.textContent =
            'Thank you, ' +
            guestName +
            '. Your request has been saved for our Rajkot travel desk—we will follow up shortly with personalized options.';
          banner.classList.add('is-visible');
        }
        form.reset();
      });
    });
  }

  function prefillPlanPageFromQuery() {
    var pkgInput = document.getElementById('plan-package');
    if (!pkgInput) return;
    var params = new URLSearchParams(window.location.search);
    var pkg = params.get('package');
    if (pkg) {
      pkgInput.value = pkg;
    }
  }
})();
