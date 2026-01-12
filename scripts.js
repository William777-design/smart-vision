// Basic interactivity: mobile nav toggle, smooth scroll polyfill for links, contact form stub
document.addEventListener('DOMContentLoaded', function(){
  // year
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // mobile nav
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  if(navToggle && nav){
    navToggle.addEventListener('click', function(){
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
  }

  // smooth scroll for nav links (extra support)
  document.querySelectorAll('a.nav-link, .back-top a, .btn.primary[href^="#"]').forEach(function(link){
    link.addEventListener('click', function(e){
      const href = link.getAttribute('href');
      if(href && href.startsWith('#')){
        e.preventDefault();
        const target = document.querySelector(href);
        if(target){
          target.scrollIntoView({behavior:'smooth', block:'start'});
          // close mobile nav if open
          if(nav && nav.classList.contains('open')){
            nav.classList.remove('open');
            if(navToggle) navToggle.setAttribute('aria-expanded','false');
          }
        }
      }
    });
  });

  // contact form demo
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const note = document.getElementById('form-note');
      if(note){
        note.textContent = 'Thanks — we received your message and will reach out to schedule an appointment.';
      }
      form.reset();
    });
  }
});