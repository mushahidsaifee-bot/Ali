/**
 * Aligarments — Editorial Fashion Showcase Interactions (Vanilla ES6)
 * Handles sticky navigation, mobile menu, scroll reveals,
 * About Us toggle, and client-side form validation.
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =========================================================================
  // 1. Graceful Image Error Fallback
  // =========================================================================
  document.addEventListener(
    'error',
    (event) => {
      const target = event.target;
      if (target && target.tagName === 'IMG') {
        target.style.opacity = '0';
      }
    },
    true
  );

  // =========================================================================
  // 2. Sticky Header & Back-to-Top Controls
  // =========================================================================
  const siteHeader = document.getElementById('site-header');
  const backToTopBtn = document.getElementById('back-to-top');

  const handleScrollUI = () => {
    const y = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', y > 40);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', y > 420);
    }
  };

  window.addEventListener('scroll', handleScrollUI, { passive: true });
  handleScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  // =========================================================================
  // 3. Mobile Navigation Drawer
  // =========================================================================
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-backdrop');
  const mobileClose = document.getElementById('mobile-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const setMobileMenuState = (isOpen) => {
    if (!mobileDrawer || !menuToggle || !mobileBackdrop) return;
    mobileDrawer.classList.toggle('is-open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileBackdrop.hidden = !isOpen;
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isCurrentlyOpen = mobileDrawer?.classList.contains('is-open');
      setMobileMenuState(!isCurrentlyOpen);
    });
  }

  if (mobileClose) {
    mobileClose.addEventListener('click', () => setMobileMenuState(false));
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', () => setMobileMenuState(false));
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenuState(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileDrawer?.classList.contains('is-open')) {
      setMobileMenuState(false);
    }
  });

  // =========================================================================
  // 4. Active Nav Link Highlighting on Scroll
  // =========================================================================
  const sections = document.querySelectorAll('main section[id]');
  const desktopNavLinks = document.querySelectorAll('.primary-nav .nav-link');

  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          desktopNavLinks.forEach((link) => {
            const href = link.getAttribute('href');
            link.classList.toggle('is-active', href === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  // =========================================================================
  // 5. Scroll-Triggered Reveal Animations
  // =========================================================================
  const revealItems = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-revealed'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  // =========================================================================
  // 6. About Us "Know More" Toggle
  // =========================================================================
  const knowMoreBtn = document.getElementById('know-more-btn');
  const aboutExtra = document.getElementById('about-extra');

  if (knowMoreBtn && aboutExtra) {
    knowMoreBtn.addEventListener('click', () => {
      const isExpanded = knowMoreBtn.getAttribute('aria-expanded') === 'true';
      aboutExtra.hidden = isExpanded;
      knowMoreBtn.setAttribute('aria-expanded', String(!isExpanded));
      knowMoreBtn.textContent = isExpanded ? 'Know More' : 'Show Less';
    });
  }

  // =========================================================================
  // 7. Newsletter & Contact Form Validation
  // =========================================================================
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');
  const newsletterFeedback = document.getElementById('newsletter-feedback');

  if (newsletterForm && newsletterEmail && newsletterFeedback) {
    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const value = newsletterEmail.value.trim();

      if (!emailRegex.test(value)) {
        newsletterFeedback.textContent = 'Please enter a valid email address (e.g. name@example.com).';
        newsletterFeedback.className = 'form-feedback is-error';
        newsletterEmail.focus();
        return;
      }

      newsletterFeedback.textContent = `Thank you — ${value} has been registered for our style dispatch preview.`;
      newsletterFeedback.className = 'form-feedback is-success';
      newsletterForm.reset();
    });
  }

  const contactForm = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-feedback');
  const waPreviewBox = document.getElementById('whatsapp-preview-box');
  const waPreviewText = document.getElementById('wa-preview-text');
  const waDirectLink = document.getElementById('wa-direct-link');
  const waCopyBtn = document.getElementById('wa-copy-btn');
  const OWNER_WHATSAPP_NUMBER = '917020005959';

  let lastFormattedWhatsAppMessage = '';

  if (waCopyBtn) {
    waCopyBtn.addEventListener('click', async () => {
      if (!lastFormattedWhatsAppMessage) return;
      try {
        await navigator.clipboard.writeText(lastFormattedWhatsAppMessage);
        const originalText = waCopyBtn.textContent;
        waCopyBtn.textContent = 'Copied';
        window.setTimeout(() => {
          waCopyBtn.textContent = originalText;
        }, 1400);
      } catch {
        if (contactFeedback) {
          contactFeedback.textContent = 'Please copy the formatted text from the box above.';
          contactFeedback.className = 'form-feedback is-error';
        }
      }
    });
  }

  if (contactForm && contactFeedback) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const phoneInput = document.getElementById('contact-phone');
      const emailInput = document.getElementById('contact-email');
      const messageInput = document.getElementById('contact-message');

      const name = nameInput?.value.trim() || '';
      const phone = phoneInput?.value.trim() || '';
      const email = emailInput?.value.trim() || '';
      const message = messageInput?.value.trim() || '';
      const digitsOnly = phone.replace(/\D/g, '');

      if (name.length < 2) {
        contactFeedback.textContent = 'Please enter your full name (at least 2 characters).';
        contactFeedback.className = 'form-feedback is-error';
        nameInput?.focus();
        return;
      }

      if (digitsOnly.length < 10) {
        contactFeedback.textContent = 'Please provide a valid 10-digit phone number.';
        contactFeedback.className = 'form-feedback is-error';
        phoneInput?.focus();
        return;
      }

      if (!emailRegex.test(email)) {
        contactFeedback.textContent = 'Please enter a valid email address.';
        contactFeedback.className = 'form-feedback is-error';
        emailInput?.focus();
        return;
      }

      if (message.length < 8) {
        contactFeedback.textContent = 'Please share a brief message about your inquiry.';
        contactFeedback.className = 'form-feedback is-error';
        messageInput?.focus();
        return;
      }

      const formattedMessage = [
        '*New Store Inquiry — Aligarments*',
        '',
        `*Name:* ${name}`,
        `*Phone:* ${phone}`,
        `*Email:* ${email}`,
        '',
        '*Message:*',
        message,
      ].join('\n');

      const waUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedMessage)}`;
      lastFormattedWhatsAppMessage = formattedMessage;

      if (waPreviewText) waPreviewText.textContent = formattedMessage;
      if (waDirectLink) waDirectLink.setAttribute('href', waUrl);
      if (waPreviewBox) waPreviewBox.hidden = false;

      contactFeedback.textContent = 'Your formatted WhatsApp message is ready for the Aligarments owner.';
      contactFeedback.className = 'form-feedback is-success';

      // Trigger the anchor link directly from user submit without window.open
      if (waDirectLink) {
        waDirectLink.click();
      }

      contactForm.reset();
    });
  }

  // =========================================================================
  // 8. Demo Google Maps Store Hours & Peak Traffic Bar Graph
  // =========================================================================
  const busyChart = document.getElementById('busy-chart');
  const busyReadout = document.getElementById('busy-readout');
  const storeLiveStatus = document.getElementById('store-live-status');
  const summaryOpenHours = document.getElementById('summary-open-hours');
  const summaryPeakWindow = document.getElementById('summary-peak-window');
  const summaryQuietWindow = document.getElementById('summary-quiet-window');
  const dayTabs = document.querySelectorAll('.day-tab');
  const weeklyRows = document.querySelectorAll('.weekly-day');

  if (busyChart) {
    const HOUR_SLOTS = [
      { short: '10a', range: '10:30 AM – 11:00 AM', note: 'Shop opens at 10:30 AM' },
      { short: '11a', range: '11:00 AM – 12:00 PM', note: 'Morning opening hours' },
      { short: '12p', range: '12:00 PM – 1:00 PM', note: 'Midday browsing' },
      { short: '1p', range: '1:00 PM – 2:00 PM', note: 'Early afternoon' },
      { short: '2p', range: '2:00 PM – 3:00 PM', note: 'Afternoon hours' },
      { short: '3p', range: '3:00 PM – 4:00 PM', note: 'Late afternoon' },
      { short: '4p', range: '4:00 PM – 5:00 PM', note: 'Evening shoppers arriving' },
      { short: '5p', range: '5:00 PM – 6:00 PM', note: 'Evening footfall rises' },
      { short: '6p', range: '6:00 PM – 7:00 PM', note: 'Prime evening shopping' },
      { short: '7p', range: '7:00 PM – 8:00 PM', note: 'Highest evening rush' },
      { short: '8p', range: '8:00 PM – 9:00 PM', note: 'Late evening shoppers' },
      { short: '9p', range: '9:00 PM – 9:30 PM', note: 'Closing soon (9:30 PM)' },
      { short: '10p', range: '10:00 PM onwards', note: 'Shop closed after 9:30 PM' },
    ];

    const STORE_SCHEDULE = {
      mon: {
        label: 'Monday',
        openHours: '10:30 AM – 9:30 PM',
        peakWindow: '6:00 PM – 8:30 PM',
        quietWindow: '11:00 AM – 2:30 PM',
        levels: [18, 26, 32, 30, 28, 36, 48, 62, 78, 84, 72, 34, 0],
      },
      tue: {
        label: 'Tuesday',
        openHours: '10:30 AM – 9:30 PM',
        peakWindow: '6:00 PM – 8:30 PM',
        quietWindow: '11:00 AM – 3:00 PM',
        levels: [16, 24, 30, 28, 26, 34, 46, 60, 74, 80, 68, 32, 0],
      },
      wed: {
        label: 'Wednesday',
        openHours: '10:30 AM – 9:30 PM',
        peakWindow: '6:00 PM – 8:30 PM',
        quietWindow: '11:00 AM – 2:30 PM',
        levels: [20, 28, 34, 32, 30, 40, 52, 64, 80, 86, 74, 36, 0],
      },
      thu: {
        label: 'Thursday',
        openHours: '10:30 AM – 9:30 PM',
        peakWindow: '6:00 PM – 8:30 PM',
        quietWindow: '11:00 AM – 2:30 PM',
        levels: [20, 30, 36, 34, 32, 42, 54, 68, 82, 88, 76, 38, 0],
      },
      fri: {
        label: 'Friday',
        openHours: '10:30 AM – 9:30 PM',
        peakWindow: '5:30 PM – 9:00 PM',
        quietWindow: '10:30 AM – 1:30 PM',
        levels: [22, 32, 34, 30, 38, 48, 62, 76, 88, 94, 86, 44, 0],
      },
      sat: {
        label: 'Saturday',
        openHours: '10:30 AM – 9:30 PM',
        peakWindow: '5:00 PM – 9:00 PM',
        quietWindow: '10:30 AM – 1:00 PM',
        levels: [26, 40, 52, 56, 54, 64, 76, 88, 96, 100, 92, 52, 0],
      },
      sun: {
        label: 'Sunday',
        openHours: '10:30 AM – 9:30 PM',
        peakWindow: '5:00 PM – 9:00 PM',
        quietWindow: '10:30 AM – 1:00 PM',
        levels: [28, 42, 56, 60, 58, 66, 78, 90, 95, 98, 88, 48, 0],
      },
    };

    const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    const todayKey = DAY_KEYS[new Date().getDay()] || 'sat';
    let selectedDayKey = todayKey;

    const updateOpenStatusBanner = () => {
      if (!storeLiveStatus) return;
      const now = new Date();
      const minutesNow = now.getHours() * 60 + now.getMinutes();
      const isOpenNow = minutesNow >= 10 * 60 + 30 && minutesNow < 21 * 60 + 30;
      storeLiveStatus.textContent = isOpenNow
        ? 'Currently Open · Closes 9:30 PM (Demo)'
        : 'Currently Closed · Opens 10:30 AM (Demo)';
      storeLiveStatus.classList.toggle('is-closed-now', !isOpenNow);
    };

    const getIntensityState = (pct) => {
      if (pct <= 0) return { cls: 'is-closed', label: 'Closed' };
      if (pct >= 75) return { cls: 'is-peak', label: 'Usually Busiest' };
      if (pct >= 45) return { cls: 'is-moderate', label: 'Moderately Busy' };
      return { cls: 'is-quiet', label: 'Quiet / Easy Visit' };
    };

    const setReadout = (dayLabel, slot, pct, intensityLabel) => {
      if (!busyReadout) return;
      if (pct <= 0) {
        busyReadout.textContent = `${dayLabel} · ${slot.range}: Store Closed (Demo Hours: 10:30 AM – 9:30 PM)`;
        return;
      }
      busyReadout.textContent = `${dayLabel} · ${slot.range}: ${intensityLabel} (~${pct}% demo footfall · ${slot.note})`;
    };

    const renderDayGraph = (dayKey) => {
      const dayData = STORE_SCHEDULE[dayKey];
      if (!dayData) return;
      selectedDayKey = dayKey;

      dayTabs.forEach((tab) => {
        const isCurrent = tab.dataset.day === dayKey;
        tab.classList.toggle('is-active', isCurrent);
        tab.setAttribute('aria-selected', String(isCurrent));
      });

      weeklyRows.forEach((row) => {
        row.classList.toggle('is-active-day', row.dataset.weekDay === dayKey);
      });

      if (summaryOpenHours) summaryOpenHours.textContent = dayData.openHours;
      if (summaryPeakWindow) summaryPeakWindow.textContent = dayData.peakWindow;
      if (summaryQuietWindow) summaryQuietWindow.textContent = dayData.quietWindow;

      let peakIndex = 0;
      let peakValue = -1;
      dayData.levels.forEach((val, idx) => {
        if (val > peakValue) {
          peakValue = val;
          peakIndex = idx;
        }
      });

      busyChart.textContent = '';

      dayData.levels.forEach((pct, index) => {
        const slot = HOUR_SLOTS[index];
        const intensity = getIntensityState(pct);
        const isDefaultSelected = index === peakIndex;

        const barBtn = document.createElement('button');
        barBtn.type = 'button';
        barBtn.className = `busy-bar-btn ${intensity.cls}${isDefaultSelected ? ' is-selected' : ''}`;
        barBtn.setAttribute(
          'aria-label',
          `${dayData.label} ${slot.range}: ${pct > 0 ? `${pct}% crowd (${intensity.label})` : 'Shop closed'}`
        );

        const pctLabel = document.createElement('span');
        pctLabel.className = 'busy-bar-pct';
        pctLabel.textContent = pct > 0 ? `${pct}%` : 'Off';

        const track = document.createElement('span');
        track.className = 'busy-bar-track';

        const fill = document.createElement('span');
        fill.className = `busy-bar-fill ${intensity.cls}`;
        fill.style.setProperty('--bar-scale', pct > 0 ? String(Math.max(pct, 10) / 100) : '0.08');
        track.appendChild(fill);

        const hourLabel = document.createElement('span');
        hourLabel.className = 'busy-bar-hour';
        hourLabel.textContent = slot.short;

        barBtn.appendChild(pctLabel);
        barBtn.appendChild(track);
        barBtn.appendChild(hourLabel);

        const selectHour = () => {
          busyChart.querySelectorAll('.busy-bar-btn').forEach((btn) => btn.classList.remove('is-selected'));
          barBtn.classList.add('is-selected');
          setReadout(dayData.label, slot, pct, intensity.label);
        };

        barBtn.addEventListener('click', selectHour);
        barBtn.addEventListener('mouseenter', selectHour);
        barBtn.addEventListener('focus', selectHour);

        busyChart.appendChild(barBtn);
      });

      const defaultSlot = HOUR_SLOTS[peakIndex];
      const defaultIntensity = getIntensityState(peakValue);
      setReadout(dayData.label, defaultSlot, peakValue, defaultIntensity.label);
    };

    dayTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const dayKey = tab.dataset.day;
        if (dayKey && dayKey !== selectedDayKey) {
          renderDayGraph(dayKey);
        }
      });
    });

    updateOpenStatusBanner();
    renderDayGraph(selectedDayKey);
  }
});
