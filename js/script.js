// smooth scroll & spy for hero navigation
const links = document.querySelectorAll('.hero-nav a');
links.forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();
  const target = document.querySelector(a.getAttribute('href'));
  if(target) {
    target.scrollIntoView({behavior:'smooth',block:'start'});
  }
}));
const sections = [...document.querySelectorAll('header.section, section.section, footer.section')];
const spy = new IntersectionObserver(entries=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      document.querySelectorAll('.hero-nav a').forEach(a=>a.classList.toggle('active', a.getAttribute('href') === `#${en.target.id}`));
    }
  });
},{rootMargin:'-40% 0px -50% 0px', threshold:0.01});
sections.forEach(s=>s.id && spy.observe(s));

// reveal on scroll
const reveals = [];
document.querySelectorAll('.section h2, .section p, .card, .pill').forEach(el=>{
  el.classList.add('reveal'); reveals.push(el);
});
const revObs = new IntersectionObserver(es=>{
  es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); revObs.unobserve(e.target);} });
},{threshold:0.1});
reveals.forEach(el=>revObs.observe(el));
