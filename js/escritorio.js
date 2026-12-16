undefined

/* Mantiene un enlace directo a cada vista y permite navegar con Atrás y Adelante. */
const viewLinks = [...document.querySelectorAll('.view-nav a')];

function showView() {
  const active = viewLinks.find(link => link.hash === location.hash) ?? viewLinks[0];

  for (const link of viewLinks) {
    const isActive = link === active;
    $(link.hash.slice(1)).hidden = !isActive;
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

window.addEventListener('hashchange', showView);
showView();
