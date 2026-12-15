const landingViews = {
  home: ['.hero', '.ticker', '.welcome-row'],
  roadmap: ['.roadmap'],
  games: ['.discovery'],
  idea: ['.workshop'],
  project: ['.workshop'],
  'premium-plan': ['.premium-plan']
};

function showLandingPage() {
  const requestedPage = location.hash.slice(1) || 'home';
  const page = Object.hasOwn(landingViews, requestedPage) ? requestedPage : 'home';
  const visibleSections = landingViews[page];
  document.querySelectorAll('.hero, .ticker, .welcome-row, .roadmap, .discovery, .workshop, .premium-plan').forEach(section => {
    section.hidden = !visibleSections.some(selector => section.matches(selector));
  });
  document.getElementById('idea').hidden = page !== 'idea';
  document.getElementById('project').hidden = page !== 'project';
  document.querySelector('.workshop .section-heading').hidden = page === 'project';
  document.querySelector('.workshop .build-banner').hidden = page !== 'idea';
  document.querySelector('.idea-extras').hidden = page !== 'idea';
  document.querySelector('.project-extras').hidden = page !== 'project';
  document.querySelectorAll('.main-nav a').forEach(link => {
    if (link.getAttribute('href') === `#${page}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
}

window.addEventListener('hashchange', showLandingPage);
showLandingPage();
