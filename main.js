/* ============================================================
   BIOSENSOR PROPOSAL — main.js
   Scroll animations, floating nav, and interactions
   ============================================================ */

(function () {
  'use strict';

  // ── Floating Nav ──────────────────────────────────────────
  const navBtns  = document.querySelectorAll('.fnav__btn');
  const sections = document.querySelectorAll('.page[id]');

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Highlight active nav dot
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navBtns.forEach(b => b.classList.remove('active'));
        const active = document.querySelector(`[data-target="${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => navObserver.observe(s));

  // ── Fade-in Animations ────────────────────────────────────
  const fadeEls = [
    '.stat-card',
    '.toc__item',
    '.problem-item',
    '.obj-item',
    '.method-phase',
    '.outcome-card',
    '.tool-card',
    '.references-list li',
  ].join(', ');

  document.querySelectorAll(fadeEls).forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = `${(i % 6) * 80}ms`;
  });

  const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

  // ── TOC Item Click Scroll ─────────────────────────────────
  const sectionIds = [
    'page-toc',        // Introduction
    'page-problem',    // Problem + Objectives
    'page-problem',
    'page-methodology',
    'page-outcomes',
    'page-references',
  ];

  document.querySelectorAll('.toc__item').forEach((item, i) => {
    item.style.cursor = 'pointer';
    item.addEventListener('click', () => {
      const target = document.getElementById(sectionIds[i]);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ── Cover Title Parallax (subtle) ─────────────────────────
  const coverCenter = document.querySelector('.cover__center');
  if (coverCenter) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        coverCenter.style.transform = `translateY(${scrollY * 0.25}px)`;
        coverCenter.style.opacity = 1 - scrollY / (window.innerHeight * 0.75);
      }
    }, { passive: true });
  }

  // ── Orb Mouse Follow ──────────────────────────────────────
  const orb3 = document.querySelector('.orb--3');
  if (orb3) {
    document.addEventListener('mousemove', e => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      orb3.style.transform = `translate(${x}px, ${y}px)`;
    }, { passive: true });
  }

  // ── Stat Counter Animation ─────────────────────────────────
  const statNums = document.querySelectorAll('.stat-card__num');
  let statsAnimated = false;

  const statsObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !statsAnimated) {
      statsAnimated = true;
      statNums.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        setTimeout(() => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, 100 + Math.random() * 200);
      });
    }
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.intro__stats');
  if (statsSection) statsObserver.observe(statsSection);

  // ── Tool Cards Hover Ripple ───────────────────────────────
  document.querySelectorAll('.tool-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'background 0.2s ease, transform 0.2s ease';
    });
  });

  // ── Print Prep ────────────────────────────────────────────
  window.addEventListener('beforeprint', () => {
    document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
  });

  // ── Keyboard Navigation ───────────────────────────────────
  const pageList = Array.from(sections);
  document.addEventListener('keydown', e => {
    const current = pageList.findIndex(p => {
      const rect = p.getBoundingClientRect();
      return rect.top >= -100 && rect.top < window.innerHeight / 2;
    });

    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      const next = pageList[current + 1];
      if (next) next.scrollIntoView({ behavior: 'smooth' });
    }

    if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      const prev = pageList[current - 1];
      if (prev) prev.scrollIntoView({ behavior: 'smooth' });
    }
  });

  console.log('✦ Biosensor Proposal loaded. Use ↑↓ keys to navigate sections.');

})();
